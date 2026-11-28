import { getAuthenticatedDashboardContext } from "@/lib/data/dashboard";
import { AccountSettingsForm } from "@/components/dashboard/AccountSettingsForm";

export const dynamic = "force-dynamic";

export default async function AccountSettingsPage() {
  const ctx = await getAuthenticatedDashboardContext();
  return <AccountSettingsForm profile={ctx.profile} />;
}
