-- =============================================================================
-- Eternal Moments — Migration 0010: Orders (sistem pesanan manual via WA)
-- =============================================================================
-- Pesanan paket dibuat pengguna dari tombol "Pesan" di homepage/pricing.
-- Pembayaran TETAP manual (transfer / e-wallet / Lynk.id, konfirmasi via
-- WhatsApp admin) — TIDAK ada payment gateway dan TIDAK ada slot QRIS di
-- sini (keputusan user, 28 Nov 2026). Admin (super_admin) menandai pesanan
-- "paid" lewat dashboard admin, dan aktivasi paket dilakukan dari API
-- (bukan dari trigger) supaya aturan masa aktif terpusat di satu tempat.
--
-- Cara pakai: jalankan file ini di Supabase SQL Editor (seperti
-- 0007/0008/0009). Kode aplikasi aman di-deploy SEBELUM migrasi ini
-- dijalankan: API orders mengembalikan pesan error yang jelas
-- ("Tabel pesanan belum dibuat — jalankan migrasi 0010 di Supabase.")
-- saat tabel belum ada, dan halaman dashboard pesanan menampilkan
-- pemberitahuan yang sama.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  package_id TEXT NOT NULL,
  package_name TEXT NOT NULL,
  -- plan_type mengikuti kolom profiles.plan_type (TEXT + CHECK, bukan enum;
  -- lihat migrasi 0004): hanya paket komersial yang bisa dipesan.
  plan_type TEXT NOT NULL CHECK (plan_type IN ('personal', 'vip', 'agency')),
  price_label TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'paid', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  paid_at TIMESTAMPTZ,
  admin_note TEXT
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Pengguna hanya boleh melihat pesanan miliknya sendiri.
DROP POLICY IF EXISTS "Users can view their own orders" ON public.orders;
CREATE POLICY "Users can view their own orders"
  ON public.orders FOR SELECT
  USING (user_id = auth.uid());

-- Pengguna hanya boleh membuat pesanan atas nama dirinya sendiri.
DROP POLICY IF EXISTS "Users can create their own orders" ON public.orders;
CREATE POLICY "Users can create their own orders"
  ON public.orders FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- TIDAK ada policy UPDATE/DELETE untuk pengguna biasa: perubahan status
-- (mark_paid / cancel) hanya dilakukan super_admin lewat service role,
-- yang melewati RLS.

CREATE INDEX IF NOT EXISTS orders_user_id_idx ON public.orders (user_id);
CREATE INDEX IF NOT EXISTS orders_status_idx ON public.orders (status);
CREATE INDEX IF NOT EXISTS orders_created_at_idx ON public.orders (created_at DESC);
