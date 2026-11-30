import { cache } from "react";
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
  "royal-javanese",
  "islamic-emerald",
  "botanical-garden",
  "sundanese",
  "beach-tropical",
  "dark-luxury",
  "boho-rustic",
  "batak-adat",
]);

function normalizeTemplateSlug(slug: string | null | undefined): TemplateSlug {
  if (slug && VALID_TEMPLATES.has(slug as TemplateSlug)) {
    return slug as TemplateSlug;
  }
  return "eternal-classic";
}

/**
 * Request-deduplicated public invitation loader using React cache().
 * Prevents double database round-trips when both generateMetadata() and Page() execute.
 */
const loadPublicInvitationCached = cache(
  async (
    cleanSlug: string,
    guestToken: string | null,
    queryGuestName: string | null
  ): Promise<PublicInvitationData | null> => {
    // If Supabase is not configured yet, expose showcase demo slugs cleanly
    if (!isSupabaseConfigured()) {
      const fallbackGuest = queryGuestName
        ? sanitizeText(queryGuestName, 80)
        : guestToken
        ? sanitizeText(
            guestToken.replace(/-[a-f0-9]{8,10}$/i, "").replace(/-/g, " "),
            80
          )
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

    // Package expiry: hide the invitation when the owner's package has
    // expired. NULL expiry = no expiry enforced (grandfathered users keep
    // working). The RPC is SECURITY DEFINER because anon users cannot read
    // profiles. If the RPC does not exist yet (migration 0009 not run),
    // fail open so the page keeps working.
    try {
      const { data: expired, error: expiredError } = await supabase.rpc(
        "is_invitation_expired",
        { p_invitation_id: invitation.id }
      );
      if (!expiredError && expired === true) {
        return null;
      }
    } catch {
      // RPC unavailable — proceed as before.
    }

    const templateSlug = normalizeTemplateSlug(invitation.template?.slug);

    // Run ALL section queries + guest token RPC in parallel to minimize TTFB
    const [
      coupleRes,
      eventsRes,
      storiesRes,
      galleryRes,
      wishesRes,
      giftsRes,
      guestRpcRes,
      brandRpcRes,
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
      invitation.show_story_section
        ? supabase
            .from("love_stories")
            .select("*")
            .eq("invitation_id", invitation.id)
            .order("sort_order", { ascending: true })
        : Promise.resolve({ data: [] as LoveStory[], error: null }),
      invitation.show_gallery_section
        ? supabase
            .from("gallery_images")
            .select("*")
            .eq("invitation_id", invitation.id)
            .order("sort_order", { ascending: true })
        : Promise.resolve({ data: [] as GalleryImage[], error: null }),
      invitation.show_wishes_section
        ? supabase
            .from("wedding_wishes")
            .select(
              "id, invitation_id, guest_id, sender_name, message, is_approved, is_featured, created_at"
            )
            .eq("invitation_id", invitation.id)
            .eq("is_approved", true)
            .order("created_at", { ascending: false })
            .limit(50)
        : Promise.resolve({ data: [] as WeddingWish[], error: null }),
      invitation.show_gift_section
        ? supabase
            .from("wedding_gifts")
            .select("*")
            .eq("invitation_id", invitation.id)
            .eq("is_public", true)
            .order("sort_order", { ascending: true })
        : Promise.resolve({ data: [] as WeddingGift[], error: null }),
      guestToken
        ? supabase.rpc("get_public_guest_by_token", {
            p_slug: cleanSlug,
            p_token: guestToken,
          })
        : Promise.resolve({ data: null, error: null }),
      supabase.rpc("get_public_invitation_brand", {
        p_invitation_id: invitation.id,
      }),
    ]);

    let guestContext: PublicGuestContext = {
      guest_id: null,
      display_name: queryGuestName
        ? sanitizeText(queryGuestName, 80)
        : "Bapak/Ibu/Saudara/i",
      max_guests: 2,
      has_rsvped: false,
      guest_token: null,
    };

    if (guestToken && guestRpcRes.data) {
      const matched = Array.isArray(guestRpcRes.data)
        ? guestRpcRes.data[0]
        : guestRpcRes.data;
      if (matched?.display_name) {
        guestContext = {
          guest_id: matched.guest_id ?? null,
          display_name: matched.display_name,
          max_guests: matched.max_guests ?? 2,
          has_rsvped: Boolean(matched.has_rsvped),
          guest_token: guestToken,
        };
      }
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
      brandName:
        typeof brandRpcRes.data === "string" && brandRpcRes.data.trim()
          ? brandRpcRes.data.trim()
          : "Eternal Moments",
      isDemo: false,
    };
  }
);

export async function fetchPublicInvitation(
  slug: string,
  options?: {
    guestToken?: string | null;
    queryGuestName?: string | null;
    incrementView?: boolean;
  }
): Promise<PublicInvitationData | null> {
  const cleanSlug = slug.trim().toLowerCase();
  const data = await loadPublicInvitationCached(
    cleanSlug,
    options?.guestToken ?? null,
    options?.queryGuestName ?? null
  );

  if (data && !data.isDemo && options?.incrementView && isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      void supabase.rpc("increment_invitation_view", { p_slug: cleanSlug });
    } catch {
      // Non-critical analytics increment
    }
  }

  return data;
}
