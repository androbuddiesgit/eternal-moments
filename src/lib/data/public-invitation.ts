import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getDemoInvitationData } from "@/lib/demo-data";
import { sanitizeText } from "@/lib/validation";
import type {
  CoupleProfile,
  GalleryImage,
  Invitation,
  LoveStory,
  PublicGuestContext,
  PublicInvitationData,
  TemplateSlug,
  WeddingEvent,
  WeddingGift,
  WeddingWish,
} from "@/types/database";

const VALID_TEMPLATES = new Set<TemplateSlug>([
  "eternal-classic",
  "romantic-blossom",
  "modern-minimalist",
]);

function normalizeTemplateSlug(slug: string | null | undefined): TemplateSlug {
  if (slug && VALID_TEMPLATES.has(slug as TemplateSlug)) {
    return slug as TemplateSlug;
  }
  return "eternal-classic";
}

export async function fetchPublicInvitation(
  slug: string,
  options?: {
    guestToken?: string | null;
    queryGuestName?: string | null;
    incrementView?: boolean;
  }
): Promise<PublicInvitationData | null> {
  const cleanSlug = slug.trim().toLowerCase();

  // If Supabase is not configured yet, expose showcase demo slugs cleanly
  if (!isSupabaseConfigured()) {
    const fallbackGuest = options?.queryGuestName
      ? sanitizeText(options.queryGuestName, 80)
      : options?.guestToken
      ? sanitizeText(options.guestToken.replace(/-[a-f0-9]{8,10}$/i, "").replace(/-/g, " "), 80)
      : "Bapak/Ibu/Saudara/i";

    if (cleanSlug === "andi-sarah") {
      return getDemoInvitationData("eternal-classic", fallbackGuest);
    }
    if (cleanSlug === "raka-nadia") {
      return getDemoInvitationData("romantic-blossom", fallbackGuest);
    }
    if (cleanSlug === "darma-elena") {
      return getDemoInvitationData("modern-minimalist", fallbackGuest);
    }
    return null;
  }

  const supabase = await createClient();

  const { data: invRow, error: invError } = await supabase
    .from("invitations")
    .select(
      `
      *,
      template:invitation_templates (
        id,
        slug,
        name,
        subtitle,
        accent_color
      )
    `
    )
    .eq("slug", cleanSlug)
    .eq("is_active", true)
    .eq("status", "published")
    .maybeSingle();

  if (invError || !invRow) {
    return null;
  }

  const invitation = invRow as unknown as Invitation;
  const templateSlug = normalizeTemplateSlug(invitation.template?.slug);

  const [
    coupleRes,
    eventsRes,
    storiesRes,
    galleryRes,
    wishesRes,
    giftsRes,
  ] = await Promise.all([
    supabase
      .from("couple_profiles")
      .select("*")
      .eq("invitation_id", invitation.id)
      .maybeSingle(),
    supabase
      .from("wedding_events")
      .select("*")
      .eq("invitation_id", invitation.id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("love_stories")
      .select("*")
      .eq("invitation_id", invitation.id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("gallery_images")
      .select("*")
      .eq("invitation_id", invitation.id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("wedding_wishes")
      .select("id, invitation_id, guest_id, sender_name, message, is_approved, is_featured, created_at")
      .eq("invitation_id", invitation.id)
      .eq("is_approved", true)
      .order("created_at", { ascending: false })
      .limit(50),
    invitation.show_gift_section
      ? supabase
          .from("wedding_gifts")
          .select("*")
          .eq("invitation_id", invitation.id)
          .eq("is_public", true)
          .order("sort_order", { ascending: true })
      : Promise.resolve({ data: [] as WeddingGift[], error: null }),
  ]);

  let guestContext: PublicGuestContext = {
    guest_id: null,
    display_name: options?.queryGuestName
      ? sanitizeText(options.queryGuestName, 80)
      : "Bapak/Ibu/Saudara/i",
    max_guests: 2,
    has_rsvped: false,
    guest_token: null,
  };

  if (options?.guestToken) {
    const { data: guestRows } = await supabase.rpc("get_public_guest_by_token", {
      p_slug: cleanSlug,
      p_token: options.guestToken,
    });
    const matched = Array.isArray(guestRows) ? guestRows[0] : guestRows;
    if (matched?.display_name) {
      guestContext = {
        guest_id: matched.guest_id ?? null,
        display_name: matched.display_name,
        max_guests: matched.max_guests ?? 2,
        has_rsvped: Boolean(matched.has_rsvped),
        guest_token: options.guestToken,
      };
    }
  }

  if (options?.incrementView) {
    void supabase.rpc("increment_invitation_view", { p_slug: cleanSlug });
  }

  const couple: CoupleProfile = (coupleRes.data as CoupleProfile | null) ?? {
    id: "fallback",
    invitation_id: invitation.id,
    groom_name: "Mempelai Pria",
    groom_full_name: "Mempelai Pria",
    groom_parents: null,
    groom_bio: null,
    groom_photo_url: null,
    groom_instagram: null,
    bride_name: "Mempelai Wanita",
    bride_full_name: "Mempelai Wanita",
    bride_parents: null,
    bride_bio: null,
    bride_photo_url: null,
    bride_instagram: null,
    created_at: invitation.created_at,
    updated_at: invitation.updated_at,
  };

  return {
    invitation,
    templateSlug,
    couple,
    events: (eventsRes.data as WeddingEvent[]) ?? [],
    stories: (storiesRes.data as LoveStory[]) ?? [],
    gallery: (galleryRes.data as GalleryImage[]) ?? [],
    wishes: (wishesRes.data as WeddingWish[]) ?? [],
    gifts: (giftsRes.data as WeddingGift[]) ?? [],
    guestContext,
    isDemo: false,
  };
}
