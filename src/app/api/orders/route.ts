import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  isServiceRoleConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import { COMMERCIAL_PACKAGES } from "@/lib/plans";
import { buildOrderEmail } from "@/lib/email";
import { notifyOwnerEvent } from "@/lib/notify-owner";

const MISSING_TABLE_MESSAGE =
  "Tabel pesanan belum dibuat — jalankan migrasi 0010 di Supabase.";

function isMissingTableError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { code?: string; message?: string };
  return (
    err.code === "42P01" ||
    (typeof err.message === "string" &&
      err.message.toLowerCase().includes("relation") &&
      err.message.toLowerCase().includes("does not exist"))
  );
}

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Supabase belum dikonfigurasi." },
        { status: 503 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Silakan masuk terlebih dahulu." },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => null);
    const packageId = body?.packageId as string | undefined;
    const pkg = COMMERCIAL_PACKAGES.find((p) => p.id === packageId);

    if (!pkg) {
      return NextResponse.json(
        { error: "Paket tidak ditemukan." },
        { status: 400 }
      );
    }

    // Insert lewat server client (sesi pengguna) supaya RLS menegakkan
    // kepemilikan: policy hanya mengizinkan user_id = auth.uid().
    const { data: order, error } = await supabase
      .from("orders")
      .insert({
        user_id: user.id,
        package_id: pkg.id,
        package_name: pkg.name,
        plan_type: pkg.planType,
        price_label: pkg.priceLabel,
        status: "pending",
      })
      .select("*")
      .single();

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json(
          { error: MISSING_TABLE_MESSAGE },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { error: "Gagal membuat pesanan. Silakan coba lagi." },
        { status: 500 }
      );
    }

    // Beritahu SETIAP super_admin (bell + email) — merekalah yang
    // memverifikasi pembayaran dan menandai pesanan lunas di
    // /dashboard/admin ("Pesanan Masuk"). Blok ini tidak pernah
    // menggagalkan response: notifyOwnerEvent tidak pernah throw,
    // dan createAdminClient dibungkus try/catch.
    if (isServiceRoleConfigured()) {
      try {
        const admin = createAdminClient();
        const { data: superAdmins } = await admin
          .from("profiles")
          .select("id, email")
          .eq("role", "super_admin");
        const email = buildOrderEmail({
          packageName: pkg.name,
          priceLabel: pkg.priceLabel,
          orderId: order.id,
          buyerEmail: user.email ?? "-",
        });
        for (const superAdmin of superAdmins ?? []) {
          await notifyOwnerEvent(admin, {
            kind: "order",
            ownerId: superAdmin.id,
            title: `Pesanan baru: ${pkg.name} (${pkg.priceLabel})`,
            body: `Pembeli ${user.email ?? "-"} — ID pesanan ${order.id}.`,
            link: "/dashboard/admin",
            emailSubject: email.subject,
            emailHtml: email.html,
            emailText: email.text,
            emailTo: superAdmin.email ?? undefined,
          });
        }
      } catch (notifyError) {
        console.error(
          "[orders] Gagal memberitahu super_admin:",
          notifyError
        );
      }
    }

    return NextResponse.json({ ok: true, order }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal membuat pesanan. Silakan coba lagi." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Supabase belum dikonfigurasi." },
        { status: 503 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Silakan masuk terlebih dahulu." },
        { status: 401 }
      );
    }

    const { data: orders, error } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json(
          { error: MISSING_TABLE_MESSAGE },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { error: "Gagal mengambil daftar pesanan." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, orders: orders ?? [] });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengambil daftar pesanan." },
      { status: 500 }
    );
  }
}
