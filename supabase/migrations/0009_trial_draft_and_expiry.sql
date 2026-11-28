-- =============================================================================
-- Eternal Moments — Migration 0009: Trial draft-only + enforce package expiry
-- Fixes the billing loophole found 28 Nov 2026 (from code review):
--   * New registrants defaulted to plan 'personal' (Paket Mempelai, 1 undangan)
--     because handle_new_user() never set plan_type and the column default
--     was 'personal' — so anyone could register and publish a live
--     invitation without paying Rp 49.000.
--   * "Aktif 6 bulan" was only a billing-note string; subscription_ends_at
--     was NULL for fresh users and expiry was only enforced for the agency
--     plan, so a Mempelai/VIP link stayed live forever.
--   * Admin activation for Mempelai/VIP used clearExpiry: true, so even
--     paying customers never got an expiry date.
-- What this migration does:
--   1. New profiles default to plan 'free' (Trial/Draft). handle_new_user()
--      sets it explicitly. EXISTING ROWS ARE UNTOUCHED — current users keep
--      their plan (personal/vip/agency) and their NULL expiry, which means
--      "no expiry enforced" (grandfathering, see below).
--   2. enforce_invitation_quota() is replaced: expiry is now enforced for
--      EVERY plan (not just agency) when subscription_ends_at is set and in
--      the past. NULL expiry = no expiry enforced. Free users' inserts with
--      status='published' are coerced to draft (they may create 1 draft).
--   3. New trigger invitations_enforce_publish: publishing (draft ->
--      published) is rejected for 'free' users and for expired packages.
--      super_admin is exempt from all of the above.
--   4. New RPC is_invitation_expired() (SECURITY DEFINER) so the public
--      invitation page can hide expired invitations without widening RLS.
-- Run in Supabase SQL Editor (like 0007/0008). Safe to re-run:
-- CREATE OR REPLACE FUNCTION + DROP TRIGGER IF EXISTS before CREATE TRIGGER.
-- After running, the admin must activate packages with the new buttons
-- (Mempelai +180 hari, VIP +365 hari, Partner +30 hari) for expiry dates
-- to exist. Users activated before this fix keep NULL expiry = no expiry.
-- =============================================================================

-- 1. New profiles default to Trial/Draft (existing rows untouched)
ALTER TABLE public.profiles
  ALTER COLUMN plan_type SET DEFAULT 'free';

-- 2. Signup trigger: explicit plan 'free' (was: no plan_type, relied on default)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, plan_type)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    'free'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- 3. Quota trigger, extended: expiry enforced for ALL plans with a set
--    subscription_ends_at; free users' published inserts become drafts.
CREATE OR REPLACE FUNCTION public.enforce_invitation_quota()
RETURNS TRIGGER AS $$
DECLARE
  v_profile public.profiles%ROWTYPE;
  v_limit INTEGER;
  v_count INTEGER;
BEGIN
  SELECT * INTO v_profile
  FROM public.profiles
  WHERE id = NEW.owner_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Owner profile not found.';
  END IF;

  IF v_profile.role = 'super_admin' THEN
    RETURN NEW;
  END IF;

  v_limit := COALESCE(
    v_profile.invitation_limit,
    CASE WHEN v_profile.plan_type = 'agency' THEN 999 ELSE 1 END
  );

  -- Expiry: enforced for every plan, but ONLY when an expiry date exists.
  -- NULL subscription_ends_at (incl. all users activated before this fix)
  -- means no expiry is enforced — grandfathered, links keep working.
  IF v_profile.subscription_ends_at IS NOT NULL
     AND v_profile.subscription_ends_at < NOW() THEN
    RAISE EXCEPTION 'Masa aktif paket Anda telah berakhir. Silakan perpanjang via WhatsApp Admin untuk membuat undangan baru.';
  END IF;

  -- Trial/Draft accounts may create 1 draft, but never a published invitation.
  IF v_profile.plan_type = 'free' AND NEW.status = 'published' THEN
    NEW.status := 'draft';
    NEW.is_active := false;
  END IF;

  SELECT COUNT(*) INTO v_count
  FROM public.invitations
  WHERE owner_id = NEW.owner_id;

  IF v_count >= v_limit THEN
    RAISE EXCEPTION 'Kuota undangan tercapai (maksimal % undangan).', v_limit;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS invitations_enforce_quota ON public.invitations;

CREATE TRIGGER invitations_enforce_quota
  BEFORE INSERT ON public.invitations
  FOR EACH ROW EXECUTE FUNCTION public.enforce_invitation_quota();

-- 4. Publish gate: a draft may only become published with an active package.
CREATE OR REPLACE FUNCTION public.enforce_publish_gate()
RETURNS TRIGGER AS $$
DECLARE
  v_profile public.profiles%ROWTYPE;
BEGIN
  -- Only gate the transition INTO published; edits to already-published
  -- invitations and unpublishing are unaffected.
  IF NEW.status = 'published'
     AND OLD.status IS DISTINCT FROM 'published' THEN
    SELECT * INTO v_profile
    FROM public.profiles
    WHERE id = NEW.owner_id;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Owner profile not found.';
    END IF;

    IF v_profile.role <> 'super_admin' THEN
      IF v_profile.plan_type = 'free' THEN
        RAISE EXCEPTION 'Akun Trial hanya bisa menyimpan draft. Aktifkan paket via Admin untuk mempublikasikan undangan.';
      END IF;

      IF v_profile.subscription_ends_at IS NOT NULL
         AND v_profile.subscription_ends_at < NOW() THEN
        RAISE EXCEPTION 'Masa aktif paket Anda telah berakhir. Silakan perpanjang via WhatsApp Admin untuk mempublikasikan undangan.';
      END IF;
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS invitations_enforce_publish ON public.invitations;

CREATE TRIGGER invitations_enforce_publish
  BEFORE UPDATE ON public.invitations
  FOR EACH ROW EXECUTE FUNCTION public.enforce_publish_gate();

-- 5. RPC for the public invitation page: is this invitation expired?
--    SECURITY DEFINER because anon users cannot read profiles (RLS).
--    Returns FALSE when the owner has no expiry date (grandfathered) or is
--    super_admin. Follows the same rule as get_public_invitation_brand.
CREATE OR REPLACE FUNCTION public.is_invitation_expired(p_invitation_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
  v_expired BOOLEAN;
BEGIN
  SELECT
    CASE
      WHEN p.role = 'super_admin' THEN FALSE
      WHEN p.subscription_ends_at IS NULL THEN FALSE
      WHEN p.subscription_ends_at < NOW() THEN TRUE
      ELSE FALSE
    END
  INTO v_expired
  FROM public.invitations i
  JOIN public.profiles p ON p.id = i.owner_id
  WHERE i.id = p_invitation_id
    AND i.is_active = TRUE
    AND i.status = 'published'
  LIMIT 1;

  RETURN COALESCE(v_expired, FALSE);
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public;

GRANT EXECUTE ON FUNCTION public.is_invitation_expired(UUID) TO anon, authenticated;
