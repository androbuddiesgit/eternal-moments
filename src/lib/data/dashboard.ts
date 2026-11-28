import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { TEMPLATE_CATALOG } from "@/lib/demo-data";
import type {
  CoupleProfile,
  DashboardStats,
  GalleryImage,
  Guest,
  Invitation,
  InvitationTemplate,
  LoveStory,
  Profile,
  Rsvp,
  WeddingEvent,
  WeddingGift,
  WeddingWish,
} from "@/types/database";

// Dibungkus cache(): layout.tsx dan admin/page.tsx memanggil fungsi ini
// dalam satu request yang sama — panggilan kedua memakai hasil pertama.
export const getAuthenticatedDashboardContext = cache(async function getAuthenticatedDashboardContext() {
  if (!isSupabaseConfigured()) {
    return {
      configured: false as const,
      user: null,
      profile: null as Profile | null,
      invitations: [] as Invitation[],
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [{ data: profileData }, { data: invData }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase
      .from("invitations")
      .select(
        `
        *,
        template:invitation_templates (id, slug, name, subtitle, accent_color)
      `
      )
      .eq("owner_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  let resolvedProfile = profileData as Profile | null;
  if (!resolvedProfile) {
    const fallbackName =
      (user.user_metadata?.full_name as string | undefined) ||
      user.email?.split("@")[0] ||
      "Admin";
    const { data: upsertedProfile } = await supabase
      .from("profiles")
      .upsert(
        {
          id: user.id,
          email: user.email || "",
          full_name: fallbackName,
        },
        { onConflict: "id" }
      )
      .select("*")
      .maybeSingle();

    resolvedProfile = (upsertedProfile as Profile | null) ?? {
      id: user.id,
      email: user.email || "",
      full_name: fallbackName,
      avatar_url: null,
      phone: null,
      role: "user",
      created_at: user.created_at,
      updated_at: user.created_at,
    };
  }

  return {
    configured: true as const,
    user,
    profile: resolvedProfile,
    invitations: (invData as unknown as Invitation[]) ?? [],
  };
});

export async function getDashboardOverviewData(invitationIds: string[]) {
  const emptyStats: DashboardStats = {
    totalInvitations: invitationIds.length,
    activeInvitations: 0,
    totalGuests: 0,
    totalRsvps: 0,
    totalAttending: 0,
    totalNotAttending: 0,
    totalAttendingHeadcount: 0,
    totalWishes: 0,
  };

  if (!isSupabaseConfigured() || invitationIds.length === 0) {
    return {
      stats: emptyStats,
      recentRsvps: [] as Rsvp[],
      recentWishes: [] as WeddingWish[],
    };
  }

  const supabase = await createClient();

  const [invRes, guestsRes, rsvpsRes, wishesRes] = await Promise.all([
    supabase
      .from("invitations")
      .select("id, is_active, status")
      .in("id", invitationIds),
    supabase
      .from("guests")
      .select("id", { count: "exact", head: true })
      .in("invitation_id", invitationIds),
    supabase
      .from("rsvps")
      .select("*")
      .in("invitation_id", invitationIds)
      .order("created_at", { ascending: false }),
    supabase
      .from("wedding_wishes")
      .select("*")
      .in("invitation_id", invitationIds)
      .order("created_at", { ascending: false }),
  ]);

  const invList = invRes.data ?? [];
  const rsvpList = (rsvpsRes.data as Rsvp[]) ?? [];
  const wishList = (wishesRes.data as WeddingWish[]) ?? [];

  const attending = rsvpList.filter((r) => r.attendance === "attending");
  const notAttending = rsvpList.filter((r) => r.attendance === "not_attending");

  const stats: DashboardStats = {
    totalInvitations: invList.length,
    activeInvitations: invList.filter(
      (i) => i.is_active && i.status === "published"
    ).length,
    totalGuests: guestsRes.count ?? 0,
    totalRsvps: rsvpList.length,
    totalAttending: attending.length,
    totalNotAttending: notAttending.length,
    totalAttendingHeadcount: attending.reduce(
      (acc, cur) => acc + (cur.guest_count || 1),
      0
    ),
    totalWishes: wishList.length,
  };

  return {
    stats,
    recentRsvps: rsvpList.slice(0, 6),
    recentWishes: wishList.slice(0, 6),
  };
}

export async function getInvitationWorkspaceData(
  invitationId: string,
  ownerId: string
) {
  const supabase = await createClient();

  const { data: invitationRow } = await supabase
    .from("invitations")
    .select(
      `
      *,
      template:invitation_templates (*)
    `
    )
    .eq("id", invitationId)
    .eq("owner_id", ownerId)
    .maybeSingle();

  if (!invitationRow) return null;

  const [
    coupleRes,
    eventsRes,
    storiesRes,
    galleryRes,
    giftsRes,
    templatesRes,
  ] = await Promise.all([
    supabase
      .from("couple_profiles")
      .select("*")
      .eq("invitation_id", invitationId)
      .maybeSingle(),
    supabase
      .from("wedding_events")
      .select("*")
      .eq("invitation_id", invitationId)
      .order("sort_order", { ascending: true }),
    supabase
      .from("love_stories")
      .select("*")
      .eq("invitation_id", invitationId)
      .order("sort_order", { ascending: true }),
    supabase
      .from("gallery_images")
      .select("*")
      .eq("invitation_id", invitationId)
      .order("sort_order", { ascending: true }),
    supabase
      .from("wedding_gifts")
      .select("*")
      .eq("invitation_id", invitationId)
      .order("sort_order", { ascending: true }),
    supabase
      .from("invitation_templates")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true }),
  ]);

  // A templates query error must surface, not silently degrade: the
  // workspace editor would otherwise offer fake "tpl-*" template ids.
  if (templatesRes.error) {
    throw new Error("Gagal memuat daftar template.");
  }

  return {
    invitation: invitationRow as unknown as Invitation,
    couple: coupleRes.data as CoupleProfile | null,
    events: (eventsRes.data as WeddingEvent[]) ?? [],
    stories: (storiesRes.data as LoveStory[]) ?? [],
    gallery: (galleryRes.data as GalleryImage[]) ?? [],
    gifts: (giftsRes.data as WeddingGift[]) ?? [],
    // Empty DB list stays empty — never the hardcoded catalog (see
    // getActiveTemplates below for why the fallback is dangerous).
    templates: (templatesRes.data as InvitationTemplate[]) ?? [],
  };
}

export async function getOwnerGuests(invitationIds: string[]): Promise<Guest[]> {
  if (!isSupabaseConfigured() || invitationIds.length === 0) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("guests")
    .select("*")
    .in("invitation_id", invitationIds)
    .order("created_at", { ascending: false });
  return (data as Guest[]) ?? [];
}

export async function getOwnerRsvps(invitationIds: string[]): Promise<Rsvp[]> {
  if (!isSupabaseConfigured() || invitationIds.length === 0) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("rsvps")
    .select("*")
    .in("invitation_id", invitationIds)
    .order("created_at", { ascending: false });
  return (data as Rsvp[]) ?? [];
}

export async function getOwnerWishes(
  invitationIds: string[]
): Promise<WeddingWish[]> {
  if (!isSupabaseConfigured() || invitationIds.length === 0) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("wedding_wishes")
    .select("*")
    .in("invitation_id", invitationIds)
    .order("created_at", { ascending: false });
  return (data as WeddingWish[]) ?? [];
}

export async function getActiveTemplates(): Promise<InvitationTemplate[]> {
  if (!isSupabaseConfigured()) return TEMPLATE_CATALOG;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("invitation_templates")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (error) {
    throw new Error("Gagal memuat daftar template.");
  }
  // An empty table returns [] — never the hardcoded catalog. The catalog
  // rows carry fake "tpl-*" ids, and showing them as if they were live
  // hides a sync that never ran (and breaks template-apply downstream).
  return (data as InvitationTemplate[]) ?? [];
}
