import {
  getAuthenticatedDashboardContext,
  getOwnerGuests,
} from "@/lib/data/dashboard";
import { GuestsManager } from "@/components/dashboard/GuestsManager";

export const dynamic = "force-dynamic";

export default async function GuestsPage() {
  const ctx = await getAuthenticatedDashboardContext();
  const guests = await getOwnerGuests(ctx.invitations.map((i) => i.id));

  return (
    <GuestsManager
      invitations={ctx.invitations}
      initialGuests={guests}
    />
  );
}
