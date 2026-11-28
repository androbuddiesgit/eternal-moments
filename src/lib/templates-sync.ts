/**
 * Server-only template auto-seed.
 *
 * syncTemplates() writes every entry of TEMPLATE_REGISTRY into
 * `public.invitation_templates` (ON CONFLICT (slug) — the same semantics
 * as the old SQL seed migrations). Idempotent: safe to run on every
 * deploy, every dashboard visit, or by hand via the CLI.
 *
 * Two modes:
 * - "insert-only" (default for the dashboard auto-sync): inserts slugs
 *   that are missing and leaves existing rows untouched. This is what
 *   runs when an admin merely OPENS /dashboard/templates — a page visit
 *   must never revert a DB-side deactivation or copy edit.
 * - "upsert" (explicit "Sync Template" button + `npm run sync:templates`):
 *   full overwrite of every registry field, including `is_active` and
 *   `config`. Use it when the code registry is intentionally the source
 *   of truth for a field.
 *
 * NEVER import this file into any Client Component — it uses the Supabase
 * Service Role key, which must never reach the browser. Entry points:
 * - src/app/dashboard/templates/page.tsx (auto-sync for admins)
 * - src/app/api/dashboard/admin/templates/sync/route.ts (manual button)
 * - scripts/sync-templates.ts (`npm run sync:templates`)
 */
import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { isServiceRoleConfigured } from "@/lib/supabase/config";
import { TEMPLATE_REGISTRY } from "@/lib/templates";

export interface TemplateSyncResult {
  synced: number;
  slugs: string[];
}

export type TemplateSyncMode = "insert-only" | "upsert";

export async function syncTemplates(
  mode: TemplateSyncMode = "upsert"
): Promise<TemplateSyncResult> {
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

  const { data, error } = await admin
    .from("invitation_templates")
    .upsert(
      payload,
      mode === "insert-only"
        ? { onConflict: "slug", ignoreDuplicates: true }
        : { onConflict: "slug" }
    );

  if (error) {
    throw new Error(`Gagal sinkronisasi template: ${error.message}`);
  }

  // `synced` is the number of rows the DB actually wrote back, not the
  // registry size — with ignoreDuplicates only newly inserted rows come
  // back, so a no-op auto-sync honestly reports 0.
  const syncedRows = (data ?? []) as { slug: string }[];
  return {
    synced: syncedRows.length,
    slugs: syncedRows.map((row) => row.slug),
  };
}
