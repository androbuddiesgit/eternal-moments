import {
  getActiveTemplates,
  getAuthenticatedDashboardContext,
} from "@/lib/data/dashboard";
import { evaluateCreationEligibility } from "@/lib/plans";
import { TEMPLATE_SLUGS } from "@/lib/templates";
import type { TemplateSlug } from "@/types/database";
import { CreateInvitationWizard } from "@/components/dashboard/CreateInvitationWizard";

export const dynamic = "force-dynamic";

export default async function CreateInvitationPage({
  searchParams,
}: {
  searchParams?: Promise<{ template?: string }>;
}) {
  const [ctx, templates] = await Promise.all([
    getAuthenticatedDashboardContext(),
    getActiveTemplates(),
  ]);

  const eligibility = evaluateCreationEligibility(
    ctx.profile,
    ctx.invitations.length
  );

  // Preselect a template from ?template=<slug> (e.g. "Pilih Tema" links);
  // invalid slugs are ignored and the wizard falls back to its default.
  const params = await searchParams;
  const requested = params?.template;
  const initialTemplate: TemplateSlug | undefined =
    requested && (TEMPLATE_SLUGS as string[]).includes(requested)
      ? (requested as TemplateSlug)
      : undefined;

  return (
    <CreateInvitationWizard
      templates={templates}
      eligibility={eligibility}
      planType={ctx.profile?.plan_type ?? "free"}
      userEmail={ctx.profile?.email || ""}
      initialTemplate={initialTemplate}
    />
  );
}
