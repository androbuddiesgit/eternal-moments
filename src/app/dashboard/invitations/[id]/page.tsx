import { notFound } from "next/navigation";
import {
  getAuthenticatedDashboardContext,
  getInvitationWorkspaceData,
} from "@/lib/data/dashboard";
import { InvitationWorkspaceEditor } from "@/components/dashboard/InvitationWorkspaceEditor";

export const dynamic = "force-dynamic";

export default async function InvitationEditorPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { id } = await params;
  const { tab } = await searchParams;
  const ctx = await getAuthenticatedDashboardContext();

  if (!ctx.configured || !ctx.user) {
    return (
      <div className="editorial-card p-8 text-center">
        <h2 className="font-display text-2xl text-dark-brown">
          Supabase Belum Dikonfigurasi
        </h2>
        <p className="mt-2 text-sm text-dark-brown-light">
          Lengkapi kredensial Supabase di <code>.env.local</code> untuk mengakses editor undangan.
        </p>
      </div>
    );
  }

  const workspace = await getInvitationWorkspaceData(id, ctx.user.id);
  if (!workspace) {
    notFound();
  }

  return (
    <InvitationWorkspaceEditor
      key={workspace.invitation.id}
      initialTab={tab || "details"}
      workspace={workspace}
    />
  );
}
