import React, { Suspense } from "react";
import { getAuthenticatedDashboardContext } from "@/lib/data/dashboard";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctx = await getAuthenticatedDashboardContext();

  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <DashboardShell
        profile={ctx.profile}
        invitations={ctx.invitations}
        configured={ctx.configured}
      >
        {children}
      </DashboardShell>
    </Suspense>
  );
}
