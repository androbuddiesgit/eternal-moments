-- =============================================================================
-- Eternal Moments — Migration 0008: Enforce invitation quota server-side
-- Fixes audit finding H1 (security, 28 Nov 2026): the invitation quota was
-- only checked client-side (lib/plans.ts evaluateCreationEligibility), so a
-- direct insert via the anon key bypassed the package limits (Rp 49rb/79rb/
-- 99rb). This trigger enforces the SAME rules server-side, mirroring
-- evaluateCreationEligibility exactly:
--   * super_admin is exempt (dashboard shows ∞).
--   * Agency plan with an expired subscription_ends_at cannot create.
--   * Otherwise the owner may not exceed invitation_limit
--     (fallback: agency 999, others 1).
-- The owner's profile row is locked (FOR UPDATE) so two concurrent creates
-- cannot both pass the count check. Existing rows are untouched — the
-- trigger only blocks NEW inserts over the limit.
-- Run in Supabase SQL Editor (like 0007). Safe to re-run: CREATE OR REPLACE
-- FUNCTION + DROP TRIGGER IF EXISTS before CREATE TRIGGER.
-- =============================================================================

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

  IF v_profile.plan_type = 'agency'
     AND v_profile.subscription_ends_at IS NOT NULL
     AND v_profile.subscription_ends_at < NOW() THEN
    RAISE EXCEPTION 'Masa aktif langganan Partner Jasa telah berakhir. Silakan perpanjang untuk membuat undangan baru.';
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
