import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAuthenticatedDashboardContext } from "@/lib/data/dashboard";
import { SuperAdminPanel } from "@/components/dashboard/SuperAdminPanel";
import { OrdersManager } from "@/components/dashboard/OrdersManager";

export const dynamic = "force-dynamic";

export default async function SuperAdminPage() {
  const ctx = await getAuthenticatedDashboardContext();

  if (ctx.configured && ctx.profile?.role !== "super_admin") {
    redirect("/dashboard");
  }

  return (
    <div className="space-y-8">
      <Suspense
        fallback={
          <div className="editorial-card animate-pulse p-6">
            <div className="h-8 w-64 rounded bg-champagne/60" />
            <div className="mt-3 h-4 w-96 max-w-full rounded bg-champagne/40" />
            <div className="mt-6 h-48 rounded bg-champagne/30" />
          </div>
        }
      >
        <SuperAdminPanel />
      </Suspense>
      <OrdersManager />
    </div>
  );
}
