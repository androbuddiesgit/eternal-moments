import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  isServiceRoleConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import { syncTemplates } from "@/lib/templates-sync";

/**
 * POST /api/dashboard/admin/templates/sync
 *
 * Upserts TEMPLATE_REGISTRY into `public.invitation_templates`.
 * Super-admin-only: templates are shared storefront content for all
 * tenants, so the sync gate matches the admin/users route. The Service
 * Role key is used server-side only, never exposed to the browser.
 */
async function verifyAdmin() {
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

  if (profile?.role !== "super_admin") {
    return null;
  }
  return user;
}

export async function POST() {
  try {
    if (!isSupabaseConfigured() || !isServiceRoleConfigured()) {
      return NextResponse.json(
        { error: "Supabase Service Role belum dikonfigurasi." },
        { status: 503 }
      );
    }

    const adminUser = await verifyAdmin();
    if (!adminUser) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const result = await syncTemplates();
    return NextResponse.json({ ok: true, ...result });
  } catch {
    // Generic message on purpose: never leak DB/config error text to the client.
    return NextResponse.json(
      { error: "Gagal sinkronisasi template." },
      { status: 500 }
    );
  }
}
