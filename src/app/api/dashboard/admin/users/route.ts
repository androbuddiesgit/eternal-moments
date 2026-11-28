import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  isServiceRoleConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase/config";

const updateUserPlanSchema = z.object({
  userId: z.string().uuid(),
  planType: z.enum(["free", "personal", "vip", "agency"]),
  invitationLimit: z.coerce.number().int().min(0).max(9999),
  extendDays: z.coerce.number().int().min(0).max(3650).optional(),
  clearExpiry: z.boolean().optional(),
  // Nonaktifkan akun: set semua undangan milik user jadi draft + tidak
  // aktif, supaya pencabutan benar-benar berlaku (undangan yang sudah
  // terbit tidak boleh tetap live hanya karena paketnya dicabut).
  revokeInvitations: z.boolean().optional().default(false),
  // Tanggal kedaluwarsa kustom (format "YYYY-MM-DD"); disimpan sebagai
  // akhir hari WIB (23:59:59+07:00). clearExpiry menang bila keduanya dikirim.
  setExpiry: z.string().optional(),
});

const deleteUserSchema = z.object({
  userId: z.string().uuid(),
});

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
    const [
      { data: profiles },
      { data: invitations },
      { data: orders },
    ] = await Promise.all([
      admin
        .from("profiles")
        .select(
          "id, email, full_name, role, plan_type, invitation_limit, subscription_ends_at, custom_brand_name, created_at"
        )
        .order("created_at", { ascending: false }),
      admin.from("invitations").select("id, owner_id, title, slug, status"),
      // Tabel orders dibuat migrasi 0010; bila belum dijalankan di Supabase,
      // query ini gagal — jangan sampai itu meruntuhkan seluruh daftar user.
      admin
        .from("orders")
        .select("id, user_id, package_name, status, created_at")
        .order("created_at", { ascending: false }),
    ]);

    const invCountByOwner = new Map<string, number>();
    const invsByOwner = new Map<string, NonNullable<typeof invitations>>();
    for (const inv of invitations ?? []) {
      invCountByOwner.set(
        inv.owner_id,
        (invCountByOwner.get(inv.owner_id) ?? 0) + 1
      );
      const list = invsByOwner.get(inv.owner_id) ?? [];
      list.push(inv);
      invsByOwner.set(inv.owner_id, list);
    }

    // Pesanan terbaru per user (orders sudah diurutkan created_at desc,
    // jadi entri pertama per user_id adalah yang terbaru).
    const latestOrderByUser = new Map<
      string,
      { package_name: string; status: string }
    >();
    for (const o of orders ?? []) {
      if (!latestOrderByUser.has(o.user_id)) {
        latestOrderByUser.set(o.user_id, {
          package_name: o.package_name,
          status: o.status,
        });
      }
    }

    const users = (profiles ?? []).map((p) => ({
      ...p,
      invitation_count: invCountByOwner.get(p.id) ?? 0,
      invitations: invsByOwner.get(p.id) ?? [],
      latest_order: latestOrderByUser.get(p.id) ?? null,
    }));

    return NextResponse.json({
      ok: true,
      users,
      total: users.length,
      currentUserId: adminUser.id,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengambil data pengguna." },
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
    const parsed = updateUserPlanSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Input tidak valid." },
        { status: 400 }
      );
    }

    const {
      userId,
      planType,
      invitationLimit,
      extendDays,
      clearExpiry,
      revokeInvitations,
      setExpiry,
    } = parsed.data;

    // Admin tidak boleh mengubah paketnya sendiri (cerminan guard DELETE).
    if (userId === adminUser.id) {
      return NextResponse.json(
        { error: "Tidak dapat mengubah paket sendiri." },
        { status: 403 }
      );
    }

    const admin = createAdminClient();
    const { data: targetProfile } = await admin
      .from("profiles")
      .select("subscription_ends_at")
      .eq("id", userId)
      .maybeSingle();

    let nextSubscriptionEndsAt: string | null | undefined = undefined;
    if (clearExpiry) {
      // clearExpiry menang atas setExpiry bila keduanya dikirim.
      nextSubscriptionEndsAt = null;
    } else if (setExpiry) {
      // Tanggal kustom = akhir hari WIB pada tanggal tersebut.
      nextSubscriptionEndsAt = new Date(
        `${setExpiry}T23:59:59+07:00`
      ).toISOString();
    } else if (extendDays && extendDays > 0) {
      const baseTime =
        targetProfile?.subscription_ends_at &&
        new Date(targetProfile.subscription_ends_at).getTime() > Date.now()
          ? new Date(targetProfile.subscription_ends_at).getTime()
          : Date.now();
      nextSubscriptionEndsAt = new Date(
        baseTime + extendDays * 24 * 60 * 60 * 1000
      ).toISOString();
    }

    const updatePayload: Record<string, unknown> = {
      plan_type: planType,
      invitation_limit: invitationLimit,
    };

    if (nextSubscriptionEndsAt !== undefined) {
      updatePayload.subscription_ends_at = nextSubscriptionEndsAt;
    }

    const { data: updated, error } = await admin
      .from("profiles")
      .update(updatePayload)
      .eq("id", userId)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Gagal memperbarui paket pengguna." },
        { status: 500 }
      );
    }

    // Pencabutan nyata: bila paket dicabut ke free dengan revokeInvitations,
    // semua undangan milik user ditarik ke draft + nonaktif supaya tidak
    // ada undangan terbit yang tetap live setelah paketnya dicabut.
    if (planType === "free" && revokeInvitations) {
      const { error: revokeError } = await admin
        .from("invitations")
        .update({ status: "draft", is_active: false })
        .eq("owner_id", userId);
      if (revokeError) {
        return NextResponse.json(
          {
            error:
              "Paket diperbarui, tetapi gagal mencabut undangan pengguna.",
          },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ ok: true, profile: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui paket pengguna." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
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
    const parsed = deleteUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Input tidak valid." },
        { status: 400 }
      );
    }

    const { userId } = parsed.data;

    // Admin tidak boleh menghapus akunnya sendiri.
    if (userId === adminUser.id) {
      return NextResponse.json(
        { error: "Tidak dapat menghapus akun sendiri." },
        { status: 403 }
      );
    }

    const admin = createAdminClient();
    const { data: targetProfile } = await admin
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();

    if (!targetProfile) {
      return NextResponse.json(
        { error: "Pengguna tidak ditemukan." },
        { status: 404 }
      );
    }

    // Akun Super Admin lain tidak boleh dihapus.
    if (targetProfile.role === "super_admin") {
      return NextResponse.json(
        { error: "Akun Super Admin tidak dapat dihapus." },
        { status: 403 }
      );
    }

    // Menghapus auth user akan menghapus profil, undangan, dan semua data
    // turunannya secara otomatis lewat ON DELETE CASCADE.
    const { error } = await admin.auth.admin.deleteUser(userId);
    if (error) {
      return NextResponse.json(
        { error: "Gagal menghapus pengguna." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghapus pengguna." },
      { status: 400 }
    );
  }
}
