import {
  getAuthenticatedDashboardContext,
  getOwnerWishes,
} from "@/lib/data/dashboard";
import { WishesManager } from "@/components/dashboard/WishesManager";

export const dynamic = "force-dynamic";

export default async function WishesPage() {
  const ctx = await getAuthenticatedDashboardContext();
  const wishes = await getOwnerWishes(ctx.invitations.map((i) => i.id));

  return (
    <WishesManager
      invitations={ctx.invitations}
      initialWishes={wishes}
    />
  );
}
