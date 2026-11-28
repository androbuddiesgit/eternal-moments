import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  isServiceRoleConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import type { PlanType } from "@/types/database";

const patchOrderSchema = z.object({
  orderId: z.string().uuid(),
  action: z.enum(["mark_paid", "cancel"]),
});

// Masa aktif per paket (hari) — sama dengan aturan billing fix +
// SuperAdminPanel: personal +180, vip +365, agency +30.
const ACTIVATION_DAYS: Record<PlanType, number> = {
  free: 0,
  personal: 180,
  vip: 365,
  agency: 30,
};

async function verifySuperAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "super_admin") return null;
  return user;
}

export async function GET() {
  try {
    if (!isSupabaseConfigured() || !isServiceRoleConfigured()) {
      return NextResponse.json(
        { error: "Supabase Service Role belum dikonfigurasi." },
        { status: 503 }
      );
    }

    const adminUser = await verifySuperAdmin();
    if (!adminUser) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const admin = createAdminClient();
    const { data: orders, error } = await admin
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      // Tabel orders belum dibuat (migrasi 0010 belum dijalankan di
      // Supabase) — beri pesan yang jelas, bukan error generik.
      if (
        error.code === "42P01" ||
        error.message?.includes("does not exist")
      ) {
        return NextResponse.json(
          {
            error:
              "Tabel pesanan belum dibuat — jalankan migrasi 0010 di Supabase.",
          },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { error: "Gagal mengambil daftar pesanan." },
        { status: 500 }
      );
    }

    const userIds = [...new Set((orders ?? []).map((o) => o.user_id))];
    let emailByUserId = new Map<string, string>();
    if (userIds.length > 0) {
      const { data: profiles } = await admin
        .from("profiles")
        .select("id, email")
        .in("id", userIds);
      emailByUserId = new Map(
        (profiles ?? []).map((p) => [p.id as string, p.email as string])
      );
    }

    return NextResponse.json({
      ok: true,
      orders: (orders ?? []).map((o) => ({
        id: o.id,
        user_id: o.user_id,
        user_email: emailByUserId.get(o.user_id) ?? null,
        package_id: o.package_id,
        package_name: o.package_name,
        price_label: o.price_label,
        status: o.status,
        created_at: o.created_at,
        paid_at: o.paid_at,
      })),
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengambil daftar pesanan." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    if (!isSupabaseConfigured() || !isServiceRoleConfigured()) {
      return NextResponse.json(
        { error: "Supabase Service Role belum dikonfigurasi." },
        { status: 503 }
      );
    }

    const adminUser = await verifySuperAdmin();
    if (!adminUser) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = patchOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Input tidak valid." },
        { status: 400 }
      );
    }

    const { orderId, action } = parsed.data;
    const admin = createAdminClient();

    const { data: order, error: orderError } = await admin
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .maybeSingle();

    if (orderError || !order) {
      if (
        orderError?.code === "42P01" ||
        orderError?.message?.includes("does not exist")
      ) {
        return NextResponse.json(
          {
            error:
              "Tabel pesanan belum dibuat — jalankan migrasi 0010 di Supabase.",
          },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 }
      );
    }

    if (action === "cancel") {
      if (order.status !== "pending") {
        return NextResponse.json(
          {
            error:
              order.status === "paid"
                ? "Pesanan sudah lunas."
                : "Pesanan sudah dibatalkan.",
          },
          { status: 400 }
        );
      }

      const { data: updated, error } = await admin
        .from("orders")
        .update({ status: "cancelled" })
        .eq("id", orderId)
        .select("*")
        .single();

      if (error) {
        return NextResponse.json(
          { error: "Gagal membatalkan pesanan." },
          { status: 500 }
        );
      }
      return NextResponse.json({ ok: true, order: updated });
    }

    // action === "mark_paid"
    if (order.status === "paid") {
      return NextResponse.json(
        { error: "Pesanan sudah lunas." },
        { status: 400 }
      );
    }
    if (order.status === "cancelled") {
      return NextResponse.json(
        { error: "Pesanan sudah dibatalkan." },
        { status: 400 }
      );
    }

    const planType = order.plan_type as PlanType;
    const days = ACTIVATION_DAYS[planType] ?? 0;

    // Aktivasi paket di profil pengguna — aturan masa aktif sama seperti
    // handler users PATCH: base = subscription_ends_at lama kalau masih
    // di masa depan, kalau tidak = sekarang.
    const { data: targetProfile } = await admin
      .from("profiles")
      .select("subscription_ends_at")
      .eq("id", order.user_id)
      .maybeSingle();

    const baseTime =
      targetProfile?.subscription_ends_at &&
      new Date(targetProfile.subscription_ends_at).getTime() > Date.now()
        ? new Date(targetProfile.subscription_ends_at).getTime()
        : Date.now();
    const subscriptionEndsAt = new Date(
      baseTime + days * 24 * 60 * 60 * 1000
    ).toISOString();

    const { error: profileError } = await admin
      .from("profiles")
      .update({
        plan_type: planType,
        invitation_limit: planType === "agency" ? 999 : 1,
        subscription_ends_at: subscriptionEndsAt,
      })
      .eq("id", order.user_id);

    if (profileError) {
      return NextResponse.json(
        { error: "Gagal mengaktifkan paket pengguna." },
        { status: 500 }
      );
    }

    const { data: updated, error } = await admin
      .from("orders")
      .update({ status: "paid", paid_at: new Date().toISOString() })
      .eq("id", orderId)
      .select("*")
      .single();

    if (error) {
      // Profil sudah teraktivasi di atas, tapi status pesanan gagal
      // diperbarui — jangan sembunyikan itu: admin perlu tahu paketnya
      // sudah aktif supaya tidak mengulang aktivasi (yang akan
      // memperpanjang masa aktif dua kali).
      return NextResponse.json(
        {
          error:
            "Paket pengguna sudah diaktifkan, tetapi status pesanan gagal diperbarui. Periksa pesanan ini sebelum mengulang.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, order: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses pesanan." },
      { status: 400 }
    );
  }
}
