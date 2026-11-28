import {
  getActiveTemplates,
  getAuthenticatedDashboardContext,
} from "@/lib/data/dashboard";
import { TemplatesManager } from "@/components/dashboard/TemplatesManager";
import { syncTemplates } from "@/lib/templates-sync";

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
  const ctx = await getAuthenticatedDashboardContext();

  // Auto-seed: when a super_admin opens this page, insert any registry
  // template that is missing from `public.invitation_templates`, so a
  // template deployed with code only (no SQL migration) shows up in the
  // picker immediately.
  // Insert-only on purpose: a page visit must never overwrite DB-side
  // edits or re-activate a deactivated template — full upsert is reserved
  // for the explicit "Sync Template" button and `npm run sync:templates`.
  // Sync is super_admin-only (same gate as the sync API route): templates
  // are shared storefront content for all tenants.
  // Best-effort: a sync failure must never block the dashboard.
  const isAdmin = ctx.profile?.role === "super_admin";
  if (isAdmin) {
    try {
      await syncTemplates("insert-only");
    } catch (error) {
      console.error("[templates] auto-sync failed:", error);
    }
  }

  const templates = await getActiveTemplates();

  return (
    <TemplatesManager
      invitations={ctx.invitations}
      templates={templates}
      isAdmin={isAdmin}
    />
  );
}
