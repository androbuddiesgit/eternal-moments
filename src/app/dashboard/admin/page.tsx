import { redirect } from "next/navigation";
import { getAuthenticatedDashboardContext } from "@/lib/data/dashboard";
import { SuperAdminPanel } from "@/components/dashboard/SuperAdminPanel";

export const dynamic = "force-dynamic";

export default async function SuperAdminPage() {
  const ctx = await getAuthenticatedDashboardContext();

  if (ctx.configured && ctx.profile?.role !== "super_admin") {
    redirect("/dashboard");
  }

  return <SuperAdminPanel />;
}
