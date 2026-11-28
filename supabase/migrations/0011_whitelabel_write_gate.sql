-- =============================================================================
-- Eternal Moments — Migration 0011: White-label write gate
-- Supersedes the function definition in 0007 (which is already live in
-- Supabase — DO NOT edit 0007). 0007 blocks non-super-admins from changing
-- role, plan_type, invitation_limit and subscription_ends_at, but it does
-- NOT cover custom_brand_name, so any logged-in user could write that
-- column from the browser console. This migration re-creates the same
-- function with the exact 0007 logic PLUS a white-label rule: a
-- non-super-admin may change custom_brand_name ONLY when their current
-- plan_type is 'agency' (Partner). Service-role connections (auth.uid()
-- NULL, used by the admin API) still bypass by design.
-- =============================================================================

CREATE OR REPLACE FUNCTION public.prevent_privilege_escalation()
RETURNS TRIGGER AS $$
BEGIN
  IF (OLD.role IS DISTINCT FROM NEW.role
      OR OLD.plan_type IS DISTINCT FROM NEW.plan_type
      OR OLD.invitation_limit IS DISTINCT FROM NEW.invitation_limit
      OR OLD.subscription_ends_at IS DISTINCT FROM NEW.subscription_ends_at)
     AND auth.uid() IS NOT NULL
     AND NOT public.is_super_admin() THEN
    RAISE EXCEPTION 'Only super_admin can change role, plan, limits or subscription.';
  END IF;
  -- White-label gate: custom_brand_name may only be changed by a
  -- non-super-admin whose current plan is 'agency' (Partner). Anyone
  -- else (including free/personal/vip) is blocked; rendering is also
  -- gated by get_public_invitation_brand(), but the stored value must
  -- not be writable by non-Partner accounts.
  IF OLD.custom_brand_name IS DISTINCT FROM NEW.custom_brand_name
     AND OLD.plan_type IS DISTINCT FROM 'agency'
     AND auth.uid() IS NOT NULL
     AND NOT public.is_super_admin() THEN
    RAISE EXCEPTION 'Only Partner (agency) accounts can change the white-label brand.';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS profiles_prevent_privilege_escalation ON public.profiles;

CREATE TRIGGER profiles_prevent_privilege_escalation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_privilege_escalation();
