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
    const [{ data: profiles }, { data: invitations }] = await Promise.all([
      admin
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false }),
      admin.from("invitations").select("id, owner_id, title, slug, status"),
    ]);

    const invCountByOwner = new Map<string, number>();
    for (const inv of invitations ?? []) {
      invCountByOwner.set(
        inv.owner_id,
        (invCountByOwner.get(inv.owner_id) ?? 0) + 1
      );
    }

    const users = (profiles ?? []).map((p) => ({
      ...p,
      invitation_count: invCountByOwner.get(p.id) ?? 0,
    }));

    return NextResponse.json({
      ok: true,
      users,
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

    const { userId, planType, invitationLimit, extendDays, clearExpiry } =
      parsed.data;

    const admin = createAdminClient();
    const { data: targetProfile } = await admin
      .from("profiles")
      .select("subscription_ends_at")
      .eq("id", userId)
      .maybeSingle();

    let nextSubscriptionEndsAt: string | null | undefined = undefined;
    if (clearExpiry) {
      nextSubscriptionEndsAt = null;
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
