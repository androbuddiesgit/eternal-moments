import { getAuthenticatedDashboardContext } from "@/lib/data/dashboard";
import { InvitationsManager } from "@/components/dashboard/InvitationsManager";

export const dynamic = "force-dynamic";

export default async function MyInvitationsPage() {
  const ctx = await getAuthenticatedDashboardContext();
  return (
    <InvitationsManager
      initialInvitations={ctx.invitations}
      planType={ctx.profile?.plan_type ?? "free"}
    />
  );
}
