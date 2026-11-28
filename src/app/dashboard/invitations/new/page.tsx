import { getActiveTemplates } from "@/lib/data/dashboard";
import { CreateInvitationWizard } from "@/components/dashboard/CreateInvitationWizard";

export const dynamic = "force-dynamic";

export default async function CreateInvitationPage() {
  const templates = await getActiveTemplates();
  return <CreateInvitationWizard templates={templates} />;
}
