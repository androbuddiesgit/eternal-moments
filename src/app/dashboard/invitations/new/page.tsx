import {
  getActiveTemplates,
  getAuthenticatedDashboardContext,
} from "@/lib/data/dashboard";
import { evaluateCreationEligibility } from "@/lib/plans";
import { CreateInvitationWizard } from "@/components/dashboard/CreateInvitationWizard";

export const dynamic = "force-dynamic";

export default async function CreateInvitationPage() {
  const [ctx, templates] = await Promise.all([
    getAuthenticatedDashboardContext(),
    getActiveTemplates(),
  ]);

  const eligibility = evaluateCreationEligibility(
    ctx.profile,
    ctx.invitations.length
  );

  return (
    <CreateInvitationWizard
      templates={templates}
      eligibility={eligibility}
      planType={ctx.profile?.plan_type ?? "free"}
      userEmail={ctx.profile?.email || ""}
    />
  );
}
