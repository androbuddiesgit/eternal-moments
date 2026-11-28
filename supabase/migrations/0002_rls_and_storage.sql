-- =============================================================================
-- Eternal Moments — Migration 0002: Row Level Security (RLS), RPCs & Storage
-- =============================================================================

-- Enable RLS across ALL tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitation_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.couple_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.love_stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_wishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_gifts ENABLE ROW LEVEL SECURITY;

-- Helper: Check if current auth user owns an invitation
CREATE OR REPLACE FUNCTION public.is_invitation_owner(p_invitation_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.invitations
    WHERE id = p_invitation_id AND owner_id = auth.uid()
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public;

-- Helper: Check if an invitation is publicly visible
CREATE OR REPLACE FUNCTION public.is_invitation_public(p_invitation_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.invitations
    WHERE id = p_invitation_id
      AND is_active = TRUE
      AND status = 'published'
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public;

-- =============================================================================
-- 1. PROFILES POLICIES
-- =============================================================================
CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- =============================================================================
-- 2. INVITATION TEMPLATES POLICIES
-- =============================================================================
CREATE POLICY "Anyone can view active templates"
  ON public.invitation_templates FOR SELECT
  USING (is_active = TRUE);

-- =============================================================================
-- 3. INVITATIONS POLICIES
-- =============================================================================
CREATE POLICY "Owners have full access to own invitations"
  ON public.invitations FOR ALL
  USING (owner_id = auth.uid())
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Public can view active published invitations"
  ON public.invitations FOR SELECT
  USING (is_active = TRUE AND status = 'published');

-- =============================================================================
-- 4. COUPLE PROFILES POLICIES
-- =============================================================================
CREATE POLICY "Owners manage own couple profiles"
  ON public.couple_profiles FOR ALL
  USING (public.is_invitation_owner(invitation_id))
  WITH CHECK (public.is_invitation_owner(invitation_id));

CREATE POLICY "Public reads couple profiles of active published invitations"
  ON public.couple_profiles FOR SELECT
  USING (public.is_invitation_public(invitation_id));

-- =============================================================================
-- 5. WEDDING EVENTS POLICIES
-- =============================================================================
CREATE POLICY "Owners manage own wedding events"
  ON public.wedding_events FOR ALL
  USING (public.is_invitation_owner(invitation_id))
  WITH CHECK (public.is_invitation_owner(invitation_id));

CREATE POLICY "Public reads wedding events of active published invitations"
  ON public.wedding_events FOR SELECT
  USING (public.is_invitation_public(invitation_id));

-- =============================================================================
-- 6. LOVE STORIES POLICIES
-- =============================================================================
CREATE POLICY "Owners manage own love stories"
  ON public.love_stories FOR ALL
  USING (public.is_invitation_owner(invitation_id))
  WITH CHECK (public.is_invitation_owner(invitation_id));

CREATE POLICY "Public reads love stories of active published invitations"
  ON public.love_stories FOR SELECT
  USING (public.is_invitation_public(invitation_id));

-- =============================================================================
-- 7. GALLERY IMAGES POLICIES
-- =============================================================================
CREATE POLICY "Owners manage own gallery images"
  ON public.gallery_images FOR ALL
  USING (public.is_invitation_owner(invitation_id))
  WITH CHECK (public.is_invitation_owner(invitation_id));

CREATE POLICY "Public reads gallery of active published invitations"
  ON public.gallery_images FOR SELECT
  USING (public.is_invitation_public(invitation_id));

-- =============================================================================
-- 8. GUESTS POLICIES (STRICT: NO PUBLIC SELECT)
-- =============================================================================
CREATE POLICY "Owners manage own guests"
  ON public.guests FOR ALL
  USING (public.is_invitation_owner(invitation_id))
  WITH CHECK (public.is_invitation_owner(invitation_id));

-- =============================================================================
-- 9. RSVPS POLICIES (STRICT: NO PUBLIC SELECT; inserts via server API)
-- =============================================================================
CREATE POLICY "Owners manage own rsvps"
  ON public.rsvps FOR ALL
  USING (public.is_invitation_owner(invitation_id))
  WITH CHECK (public.is_invitation_owner(invitation_id));

-- =============================================================================
-- 10. WEDDING WISHES POLICIES
-- =============================================================================
CREATE POLICY "Owners manage own wedding wishes"
  ON public.wedding_wishes FOR ALL
  USING (public.is_invitation_owner(invitation_id))
  WITH CHECK (public.is_invitation_owner(invitation_id));

CREATE POLICY "Public reads approved wishes of active published invitations"
  ON public.wedding_wishes FOR SELECT
  USING (is_approved = TRUE AND public.is_invitation_public(invitation_id));

-- =============================================================================
-- 11. WEDDING GIFTS POLICIES
-- =============================================================================
CREATE POLICY "Owners manage own wedding gifts"
  ON public.wedding_gifts FOR ALL
  USING (public.is_invitation_owner(invitation_id))
  WITH CHECK (public.is_invitation_owner(invitation_id));

CREATE POLICY "Public reads public gifts of active published invitations"
  ON public.wedding_gifts FOR SELECT
  USING (
    is_public = TRUE
    AND EXISTS (
      SELECT 1 FROM public.invitations i
      WHERE i.id = invitation_id
        AND i.is_active = TRUE
        AND i.status = 'published'
        AND i.show_gift_section = TRUE
    )
  );

-- =============================================================================
-- SECURE PUBLIC RPCs (Prevents guest enumeration while supporting personalized URLs)
-- =============================================================================

CREATE OR REPLACE FUNCTION public.get_public_guest_by_token(
  p_slug TEXT,
  p_token TEXT
)
RETURNS TABLE (
  guest_id UUID,
  display_name TEXT,
  max_guests INTEGER,
  has_rsvped BOOLEAN
) AS $$
DECLARE
  v_invitation_id UUID;
BEGIN
  SELECT id INTO v_invitation_id
  FROM public.invitations
  WHERE slug = p_slug AND is_active = TRUE AND status = 'published'
  LIMIT 1;

  IF v_invitation_id IS NULL THEN
    RETURN;
  END IF;

  UPDATE public.guests
  SET opened_at = COALESCE(opened_at, NOW())
  WHERE invitation_id = v_invitation_id AND guest_token = p_token;

  RETURN QUERY
  SELECT
    g.id AS guest_id,
    g.name AS display_name,
    g.max_guests,
    EXISTS (
      SELECT 1 FROM public.rsvps r
      WHERE r.invitation_id = v_invitation_id AND r.guest_id = g.id
    ) AS has_rsvped
  FROM public.guests g
  WHERE g.invitation_id = v_invitation_id
    AND g.guest_token = p_token
  LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

GRANT EXECUTE ON FUNCTION public.get_public_guest_by_token(TEXT, TEXT) TO anon, authenticated;

-- Increment public invitation views safely
CREATE OR REPLACE FUNCTION public.increment_invitation_view(p_slug TEXT)
RETURNS VOID AS $$
BEGIN
  UPDATE public.invitations
  SET view_count = view_count + 1
  WHERE slug = p_slug AND is_active = TRUE AND status = 'published';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

GRANT EXECUTE ON FUNCTION public.increment_invitation_view(TEXT) TO anon, authenticated;

-- =============================================================================
-- SUPABASE STORAGE BUCKET FOR WEDDING MEDIA
-- =============================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'wedding-media',
  'wedding-media',
  TRUE,
  10485760, -- 10 MB
  ARRAY[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'audio/mpeg',
    'audio/mp3',
    'audio/wav',
    'audio/ogg'
  ]
)
ON CONFLICT (id) DO NOTHING;

-- Public read access for invitation media
CREATE POLICY "Public can view wedding media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'wedding-media');

-- Authenticated users can upload/update/delete ONLY inside their own user folder: {auth.uid()}/...
CREATE POLICY "Users can upload own wedding media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'wedding-media'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can update own wedding media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'wedding-media'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can delete own wedding media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'wedding-media'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
