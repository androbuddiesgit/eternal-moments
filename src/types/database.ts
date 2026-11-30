export type TemplateSlug =
  | "eternal-classic"
  | "romantic-blossom"
  | "modern-minimalist"
  | "royal-javanese"
  | "islamic-emerald"
  | "botanical-garden"
  | "sundanese"
  | "beach-tropical"
  | "dark-luxury"
  | "boho-rustic"
  | "batak-adat";

export type InvitationStatus = "draft" | "published" | "archived";
export type EventType = "akad" | "resepsi" | "other";
export type AttendanceStatus = "attending" | "not_attending";
export type GiftType = "bank" | "ewallet" | "qris" | "address";

export type PlanType = "free" | "personal" | "vip" | "agency";
export type UserRole = "user" | "admin" | "super_admin";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  role: UserRole | string;
  plan_type?: PlanType;
  invitation_limit?: number;
  subscription_ends_at?: string | null;
  custom_brand_name?: string | null;
  created_at: string;
  updated_at: string;
}

export interface InvitationTemplate {
  id: string;
  slug: TemplateSlug;
  name: string;
  subtitle: string | null;
  description: string | null;
  preview_image_url: string | null;
  accent_color: string | null;
  is_active: boolean;
  config: Record<string, unknown> | null;
  sort_order: number;
  created_at: string;
}

export interface Invitation {
  id: string;
  owner_id: string;
  template_id: string | null;
  slug: string;
  title: string;
  status: InvitationStatus;
  is_active: boolean;
  wedding_date: string | null;
  opening_quote: string | null;
  opening_quote_source: string | null;
  closing_message: string | null;
  hero_image_url: string | null;
  cover_image_url: string | null;
  closing_image_url: string | null;
  music_url: string | null;
  music_title: string | null;
  music_artist: string | null;
  show_gift_section: boolean;
  show_rsvp_section: boolean;
  show_wishes_section: boolean;
  show_gallery_section: boolean;
  show_story_section: boolean;
  meta_title: string | null;
  meta_description: string | null;
  og_image_url: string | null;
  custom_settings: Record<string, unknown> | null;
  view_count: number;
  created_at: string;
  updated_at: string;
  template?: InvitationTemplate | null;
}

export interface CoupleProfile {
  id: string;
  invitation_id: string;
  groom_name: string;
  groom_full_name: string;
  groom_parents: string | null;
  groom_bio: string | null;
  groom_photo_url: string | null;
  groom_instagram: string | null;
  bride_name: string;
  bride_full_name: string;
  bride_parents: string | null;
  bride_bio: string | null;
  bride_photo_url: string | null;
  bride_instagram: string | null;
  created_at: string;
  updated_at: string;
}

export interface WeddingEvent {
  id: string;
  invitation_id: string;
  event_type: EventType;
  title: string;
  event_date: string;
  start_time: string;
  end_time: string | null;
  timezone: string;
  venue_name: string;
  venue_address: string;
  maps_url: string | null;
  dress_code: string | null;
  notes: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface LoveStory {
  id: string;
  invitation_id: string;
  stage_label: string;
  title: string;
  story_date: string | null;
  description: string;
  photo_url: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface GalleryImage {
  id: string;
  invitation_id: string;
  image_url: string;
  caption: string | null;
  alt_text: string | null;
  aspect_ratio: string | null;
  sort_order: number;
  created_at: string;
}

export interface Guest {
  id: string;
  invitation_id: string;
  name: string;
  phone: string | null;
  email: string | null;
  group_name: string | null;
  max_guests: number;
  guest_token: string;
  notes: string | null;
  invitation_sent: boolean;
  opened_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PublicGuestContext {
  guest_id: string | null;
  display_name: string;
  max_guests: number;
  has_rsvped: boolean;
  guest_token?: string | null;
}

export interface Rsvp {
  id: string;
  invitation_id: string;
  guest_id: string | null;
  guest_name: string;
  attendance: AttendanceStatus;
  guest_count: number;
  message: string | null;
  created_at: string;
  updated_at: string;
}

export interface WeddingWish {
  id: string;
  invitation_id: string;
  guest_id: string | null;
  sender_name: string;
  message: string;
  is_approved: boolean;
  is_featured: boolean;
  created_at: string;
}

export interface WeddingGift {
  id: string;
  invitation_id: string;
  gift_type: GiftType;
  provider_name: string;
  account_number: string | null;
  account_holder: string | null;
  qris_image_url: string | null;
  shipping_address: string | null;
  notes: string | null;
  is_public: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface PublicInvitationData {
  invitation: Invitation;
  templateSlug: TemplateSlug;
  couple: CoupleProfile;
  events: WeddingEvent[];
  stories: LoveStory[];
  gallery: GalleryImage[];
  wishes: WeddingWish[];
  gifts: WeddingGift[];
  guestContext: PublicGuestContext;
  brandName?: string;
  isDemo?: boolean;
}

export interface DashboardStats {
  totalInvitations: number;
  activeInvitations: number;
  totalGuests: number;
  totalRsvps: number;
  totalAttending: number;
  totalNotAttending: number;
  totalAttendingHeadcount: number;
  totalWishes: number;
}

export type NotificationType = "rsvp" | "wish" | "order";

export interface Notification {
  id: string;
  owner_id: string;
  invitation_id: string | null;
  type: NotificationType;
  title: string;
  body: string;
  link: string | null;
  is_read: boolean;
  created_at: string;
}
