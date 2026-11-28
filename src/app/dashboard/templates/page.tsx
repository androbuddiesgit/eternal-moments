import {
  getActiveTemplates,
  getAuthenticatedDashboardContext,
} from "@/lib/data/dashboard";
import { TemplatesManager } from "@/components/dashboard/TemplatesManager";

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
  const [ctx, templates] = await Promise.all([
    getAuthenticatedDashboardContext(),
    getActiveTemplates(),
  ]);

  return (
    <TemplatesManager
      invitations={ctx.invitations}
      templates={templates}
    />
  );
}
