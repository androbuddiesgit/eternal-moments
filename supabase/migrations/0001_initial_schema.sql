-- =============================================================================
-- Eternal Moments — Migration 0001: Core Multi-Tenant Wedding Invitation Schema
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Helper function for automatic updated_at timestamps
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. PROFILES (1-to-1 with auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Auto-create profile row on new auth.users signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1))
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Backfill profiles for any auth.users created before this migration
INSERT INTO public.profiles (id, email, full_name)
SELECT
  id,
  COALESCE(email, ''),
  COALESCE(raw_user_meta_data->>'full_name', split_part(COALESCE(email, ''), '@', 1))
FROM auth.users
ON CONFLICT (id) DO NOTHING;

-- 2. INVITATION TEMPLATES
CREATE TABLE IF NOT EXISTS public.invitation_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  subtitle TEXT,
  description TEXT,
  preview_image_url TEXT,
  accent_color TEXT DEFAULT '#B99A63',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  config JSONB DEFAULT '{}'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. INVITATIONS (Multi-tenant core entity)
CREATE TABLE IF NOT EXISTS public.invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  template_id UUID REFERENCES public.invitation_templates(id) ON DELETE SET NULL,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  wedding_date TIMESTAMPTZ,
  opening_quote TEXT,
  opening_quote_source TEXT,
  closing_message TEXT,
  hero_image_url TEXT,
  cover_image_url TEXT,
  closing_image_url TEXT,
  music_url TEXT,
  music_title TEXT DEFAULT 'A Thousand Years (Instrumental)',
  music_artist TEXT DEFAULT 'Eternal Piano Ensemble',
  show_gift_section BOOLEAN NOT NULL DEFAULT TRUE,
  show_rsvp_section BOOLEAN NOT NULL DEFAULT TRUE,
  show_wishes_section BOOLEAN NOT NULL DEFAULT TRUE,
  show_gallery_section BOOLEAN NOT NULL DEFAULT TRUE,
  show_story_section BOOLEAN NOT NULL DEFAULT TRUE,
  meta_title TEXT,
  meta_description TEXT,
  og_image_url TEXT,
  custom_settings JSONB DEFAULT '{}'::jsonb,
  view_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT valid_slug_format CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

CREATE INDEX IF NOT EXISTS idx_invitations_owner_id ON public.invitations(owner_id);
CREATE INDEX IF NOT EXISTS idx_invitations_slug ON public.invitations(slug);
CREATE INDEX IF NOT EXISTS idx_invitations_active_published ON public.invitations(is_active, status);

CREATE TRIGGER set_invitations_updated_at
  BEFORE UPDATE ON public.invitations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 4. COUPLE PROFILES
CREATE TABLE IF NOT EXISTS public.couple_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL UNIQUE REFERENCES public.invitations(id) ON DELETE CASCADE,
  groom_name TEXT NOT NULL,
  groom_full_name TEXT NOT NULL,
  groom_parents TEXT,
  groom_bio TEXT,
  groom_photo_url TEXT,
  groom_instagram TEXT,
  bride_name TEXT NOT NULL,
  bride_full_name TEXT NOT NULL,
  bride_parents TEXT,
  bride_bio TEXT,
  bride_photo_url TEXT,
  bride_instagram TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_couple_profiles_updated_at
  BEFORE UPDATE ON public.couple_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 5. WEDDING EVENTS (Akad Nikah, Resepsi, etc.)
CREATE TABLE IF NOT EXISTS public.wedding_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL DEFAULT 'akad' CHECK (event_type IN ('akad', 'resepsi', 'other')),
  title TEXT NOT NULL,
  event_date DATE NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT,
  timezone TEXT NOT NULL DEFAULT 'WIB',
  venue_name TEXT NOT NULL,
  venue_address TEXT NOT NULL,
  maps_url TEXT,
  dress_code TEXT,
  notes TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_wedding_events_invitation ON public.wedding_events(invitation_id, sort_order);

CREATE TRIGGER set_wedding_events_updated_at
  BEFORE UPDATE ON public.wedding_events
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 6. LOVE STORIES
CREATE TABLE IF NOT EXISTS public.love_stories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  stage_label TEXT NOT NULL DEFAULT 'Chapter',
  title TEXT NOT NULL,
  story_date TEXT,
  description TEXT NOT NULL,
  photo_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_love_stories_invitation ON public.love_stories(invitation_id, sort_order);

CREATE TRIGGER set_love_stories_updated_at
  BEFORE UPDATE ON public.love_stories
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 7. GALLERY IMAGES
CREATE TABLE IF NOT EXISTS public.gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  alt_text TEXT,
  aspect_ratio TEXT DEFAULT 'portrait',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gallery_images_invitation ON public.gallery_images(invitation_id, sort_order);

-- 8. GUESTS (Private to owner; public reads only single guest via SECURITY DEFINER RPC)
CREATE TABLE IF NOT EXISTS public.guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  group_name TEXT,
  max_guests INTEGER NOT NULL DEFAULT 2 CHECK (max_guests BETWEEN 1 AND 20),
  guest_token TEXT NOT NULL,
  notes TEXT,
  invitation_sent BOOLEAN NOT NULL DEFAULT FALSE,
  opened_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT unique_guest_token_per_invitation UNIQUE (invitation_id, guest_token)
);

CREATE INDEX IF NOT EXISTS idx_guests_invitation ON public.guests(invitation_id);
CREATE INDEX IF NOT EXISTS idx_guests_token ON public.guests(guest_token);

CREATE TRIGGER set_guests_updated_at
  BEFORE UPDATE ON public.guests
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 9. RSVPS (Private to owner; submitted via validated server API route)
CREATE TABLE IF NOT EXISTS public.rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  guest_id UUID REFERENCES public.guests(id) ON DELETE SET NULL,
  guest_name TEXT NOT NULL,
  attendance TEXT NOT NULL CHECK (attendance IN ('attending', 'not_attending')),
  guest_count INTEGER NOT NULL DEFAULT 1 CHECK (guest_count BETWEEN 1 AND 20),
  message TEXT,
  ip_hash TEXT,
  submission_fingerprint TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_rsvps_invitation ON public.rsvps(invitation_id, created_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_rsvps_unique_guest ON public.rsvps(invitation_id, guest_id) WHERE guest_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_rsvps_unique_fingerprint ON public.rsvps(invitation_id, submission_fingerprint) WHERE submission_fingerprint IS NOT NULL;

CREATE TRIGGER set_rsvps_updated_at
  BEFORE UPDATE ON public.rsvps
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 10. WEDDING WISHES
CREATE TABLE IF NOT EXISTS public.wedding_wishes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  guest_id UUID REFERENCES public.guests(id) ON DELETE SET NULL,
  sender_name TEXT NOT NULL,
  message TEXT NOT NULL,
  is_approved BOOLEAN NOT NULL DEFAULT TRUE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_wedding_wishes_invitation ON public.wedding_wishes(invitation_id, is_approved, created_at DESC);

-- 11. WEDDING GIFTS
CREATE TABLE IF NOT EXISTS public.wedding_gifts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id UUID NOT NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  gift_type TEXT NOT NULL DEFAULT 'bank' CHECK (gift_type IN ('bank', 'ewallet', 'qris', 'address')),
  provider_name TEXT NOT NULL,
  account_number TEXT,
  account_holder TEXT,
  qris_image_url TEXT,
  shipping_address TEXT,
  notes TEXT,
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_wedding_gifts_invitation ON public.wedding_gifts(invitation_id, sort_order);

CREATE TRIGGER set_wedding_gifts_updated_at
  BEFORE UPDATE ON public.wedding_gifts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
