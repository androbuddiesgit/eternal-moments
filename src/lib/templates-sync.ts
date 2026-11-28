/**
 * Server-only template auto-seed.
 *
 * syncTemplates() upserts every entry of TEMPLATE_REGISTRY into
 * `public.invitation_templates` (ON CONFLICT (slug) DO UPDATE — the same
 * semantics as the old SQL seed migrations). Idempotent: safe to run on
 * every deploy, every dashboard visit, or by hand via the CLI.
 *
 * NEVER import this file into any Client Component — it uses the Supabase
 * Service Role key, which must never reach the browser. Entry points:
 * - src/app/dashboard/templates/page.tsx (auto-sync for admins)
 * - src/app/api/dashboard/admin/templates/sync/route.ts (manual button)
 * - scripts/sync-templates.ts (`npm run sync:templates`)
 */
import { createAdminClient } from "@/lib/supabase/admin";
import { isServiceRoleConfigured } from "@/lib/supabase/config";
import { TEMPLATE_REGISTRY } from "@/lib/templates";

export interface TemplateSyncResult {
  synced: number;
  slugs: string[];
}

export async function syncTemplates(): Promise<TemplateSyncResult> {
  if (!isServiceRoleConfigured()) {
    throw new Error(
      "Supabase Service Role belum dikonfigurasi (SUPABASE_SERVICE_ROLE_KEY)."
    );
  }

  const admin = createAdminClient();

  const payload = TEMPLATE_REGISTRY.map((tpl) => ({
    slug: tpl.slug,
    name: tpl.name,
    subtitle: tpl.subtitle,
    description: tpl.description,
    preview_image_url: tpl.preview_image_url,
    accent_color: tpl.accent_color,
    is_active: tpl.is_active,
    sort_order: tpl.sort_order,
    config: tpl.config,
  }));

  const { error } = await admin
    .from("invitation_templates")
    .upsert(payload, { onConflict: "slug" });

  if (error) {
    throw new Error(`Gagal sinkronisasi template: ${error.message}`);
  }

  return {
    synced: payload.length,
    slugs: payload.map((item) => item.slug),
  };
}
