import {
  getActiveTemplates,
  getAuthenticatedDashboardContext,
} from "@/lib/data/dashboard";
import { TemplatesManager } from "@/components/dashboard/TemplatesManager";
import { syncTemplates } from "@/lib/templates-sync";

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
  const ctx = await getAuthenticatedDashboardContext();

  // Auto-seed: when an admin opens this page, upsert TEMPLATE_REGISTRY into
  // `public.invitation_templates` first, so a template deployed with code
  // only (no SQL migration) shows up in the picker immediately.
  // Best-effort: a sync failure must never block the dashboard — the manual
  // "Sync Template" button and `npm run sync:templates` remain as fallback.
  const isAdmin =
    ctx.profile?.role === "admin" || ctx.profile?.role === "super_admin";
  if (isAdmin) {
    try {
      await syncTemplates();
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
