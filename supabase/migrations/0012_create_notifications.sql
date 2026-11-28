-- =============================================================================
-- Eternal Moments — Migration 0012: Notifications (bell dashboard + email)
-- =============================================================================
-- Tabel ini dipakai dua jalur sekaligus:
--   1. Bell notifikasi di dashboard (DashboardShell) — pemilik melihat
--      RSVP baru, ucapan baru, dan (untuk super_admin) pesanan baru.
--   2. Email pemilik/admin — dikirim bersamaan lewat src/lib/notify-owner.ts
--      (Resend) setiap kali ada RSVP, ucapan, atau pesanan baru.
--
-- Cara pakai: jalankan file ini di Supabase SQL Editor (seperti
-- 0010/0011). Kode aplikasi aman di-deploy SEBELUM migrasi ini
-- dijalankan:
--   - insert notifikasi dari service role gagal dengan log saja
--     (notifyOwnerEvent menangkap error 42P01) dan email tetap dikirim;
--   - API GET /api/dashboard/notifications mengembalikan 503 dengan
--     pesan "Tabel notifikasi belum dibuat — jalankan migrasi 0012 di
--     Supabase." dan unread_count 0;
--   - bell dashboard tetap tampil, hanya tanpa badge angka.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  invitation_id UUID NULL REFERENCES public.invitations(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('rsvp', 'wish', 'order')),
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  link TEXT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Pemilik hanya boleh melihat notifikasi miliknya sendiri.
DROP POLICY IF EXISTS "Users can view their own notifications" ON public.notifications;
CREATE POLICY "Users can view their own notifications"
  ON public.notifications FOR SELECT
  USING (owner_id = auth.uid());

-- Pemilik hanya boleh menandai notifikasi miliknya sendiri sebagai dibaca.
DROP POLICY IF EXISTS "Users can update their own notifications" ON public.notifications;
CREATE POLICY "Users can update their own notifications"
  ON public.notifications FOR UPDATE
  USING (owner_id = auth.uid())
  WITH CHECK (owner_id = auth.uid());

-- TIDAK ADA policy INSERT/DELETE untuk pengguna biasa: insert hanya
-- dilakukan service role (src/lib/notify-owner.ts), yang melewati RLS.
-- Hapus notifikasi belum didukung — tidak ada policy DELETE.

CREATE INDEX IF NOT EXISTS notifications_owner_created_idx
  ON public.notifications (owner_id, created_at DESC);
CREATE INDEX IF NOT EXISTS notifications_owner_read_idx
  ON public.notifications (owner_id, is_read);
