-- =============================================================================
-- Eternal Moments — Migration 0004: Commercial Plans, Quotas & White-Label
-- =============================================================================

-- 1. Expand profiles table with subscription, quota, and white-label columns
ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_role_check;

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_role_check
  CHECK (role IN ('user', 'admin', 'super_admin'));

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS plan_type TEXT NOT NULL DEFAULT 'personal'
    CHECK (plan_type IN ('free', 'personal', 'vip', 'agency')),
  ADD COLUMN IF NOT EXISTS invitation_limit INTEGER NOT NULL DEFAULT 1
    CHECK (invitation_limit >= 0),
  ADD COLUMN IF NOT EXISTS subscription_ends_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS custom_brand_name TEXT;

-- 2. Helper function (SECURITY DEFINER avoids RLS recursion)
CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'super_admin'
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public;

-- 3. Super Admin RLS Policies for managing users & invitations
DROP POLICY IF EXISTS "Super admins can view all profiles" ON public.profiles;
CREATE POLICY "Super admins can view all profiles"
  ON public.profiles FOR SELECT
  USING (public.is_super_admin());

DROP POLICY IF EXISTS "Super admins can update all profiles" ON public.profiles;
CREATE POLICY "Super admins can update all profiles"
  ON public.profiles FOR UPDATE
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- 4. Public RPC to resolve white-label footer brand name safely without exposing owner profile
CREATE OR REPLACE FUNCTION public.get_public_invitation_brand(p_invitation_id UUID)
RETURNS TEXT AS $$
DECLARE
  v_brand TEXT;
BEGIN
  SELECT
    CASE
      WHEN p.plan_type = 'agency' OR p.role = 'super_admin'
        THEN NULLIF(TRIM(p.custom_brand_name), '')
      ELSE NULL
    END
  INTO v_brand
  FROM public.invitations i
  JOIN public.profiles p ON p.id = i.owner_id
  WHERE i.id = p_invitation_id
    AND i.is_active = TRUE
    AND i.status = 'published'
  LIMIT 1;

  RETURN COALESCE(v_brand, 'Eternal Moments');
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public;

GRANT EXECUTE ON FUNCTION public.get_public_invitation_brand(UUID) TO anon, authenticated;

-- 5. Promote the very first registered account to super_admin automatically (if none exists yet)
UPDATE public.profiles
SET
  role = 'super_admin',
  plan_type = 'agency',
  invitation_limit = 999
WHERE id = (
  SELECT id FROM public.profiles ORDER BY created_at ASC LIMIT 1
)
AND NOT EXISTS (
  SELECT 1 FROM public.profiles WHERE role = 'super_admin'
);
