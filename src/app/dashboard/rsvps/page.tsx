import {
  getAuthenticatedDashboardContext,
  getOwnerRsvps,
} from "@/lib/data/dashboard";
import { RsvpsManager } from "@/components/dashboard/RsvpsManager";

export const dynamic = "force-dynamic";

export default async function RsvpsPage() {
  const ctx = await getAuthenticatedDashboardContext();
  const rsvps = await getOwnerRsvps(ctx.invitations.map((i) => i.id));

  return (
    <RsvpsManager
      invitations={ctx.invitations}
      initialRsvps={rsvps}
    />
  );
}
