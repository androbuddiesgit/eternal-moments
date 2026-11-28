# Changelog

Seluruh perubahan penting pada platform **Eternal Moments** dicatat di dokumen ini.

Format mengacu pada [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/) dan penomoran versi mengikuti [Semantic Versioning](https://semver.org/).

---

## [1.4.0] — 2026-11-28

### Added
- **3 Template Undangan Baru (Total 9 Tema Eksklusif)**:
  - **Sundanese Adat** (`sundanese`): Adat Sunda bernuansa merah marun-emas dengan mahkota Siger, motif Mega Mendung khas Cirebon, dan sapaan Panganten Sunda.
  - **Beach Tropical** (`beach-tropical`): Pantai tropis biru laut & pasir dengan daun palem, pembatas ombak, dan aksen koral — cocok untuk pernikahan tepi pantai dan Bali.
  - **Dark Luxury** (`dark-luxury`): Black-tie elegan hitam pekat & emas sampanye dengan monogram berlian art-deco, garis emas tipis, dan tipografi serif ringan.
- **Ornamen SVG Baru**: `SigerOrnament`, `MegaMendungOrnament`, `PalmLeafOrnament`, `WaveDivider`, dan `LuxeDiamondOrnament` di `src/components/shared/FloralOrnaments.tsx`.
- **Migrasi Database**: `supabase/migrations/0006_seed_templates_batch2.sql` untuk seed 3 template baru ke PostgreSQL.
- **Demo & Sitemap**: Rute live preview `/demo/sundanese`, `/demo/beach-tropical`, `/demo/dark-luxury` serta pembaruan `sitemap.ts` dan landing page.

### Changed
- Memperluas dukungan varian tema (`sundanese`, `beach`, `luxury`) pada seluruh komponen interaktif: `CountdownTimer`, `FloatingMusicPlayer`, `GalleryLightbox`, `RsvpForm`, `WishesSection`, dan `GiftSection`.
- Demo invitation ID kini memakai peta suffix per template (1–9) agar tiap demo punya ID unik, menggantikan ternary lama yang menyamakan semua template baru ke "3".

---

## [1.3.0] — 2026-11-28 (`dcd10a8`)

### Added
- **3 Template Undangan Baru (Total 6 Tema Eksklusif)**:
  - **Royal Javanese** (`royal-javanese`): Adat Jawa Keraton bernuansa gelap-emas dengan ornamen SVG Gunungan Wayang dan ukiran sudut batik Kawung.
  - **Islamic Emerald** (`islamic-emerald`): Islami Modern dengan lengkung Mihrab, kaligrafi Bismillah, bintang geometris Rub el Hizb, dan palet zamrud-emas.
  - **Botanical Sage** (`botanical-garden`): Outdoor Rustic bertekstur linen hangat dengan ilustrasi cabang daun zaitun, bingkai Polaroid, dan aksen terracotta.
- **Ornamen SVG Baru**: `GununganOrnament`, `BatikCornerOrnament`, `IslamicStarOrnament`, dan `OliveBranchOrnament` di `src/components/shared/FloralOrnaments.tsx`.
- **Migrasi Database**: `supabase/migrations/0005_seed_more_templates.sql` untuk seed 3 template baru ke PostgreSQL.
- **Demo & Sitemap**: Rute live preview `/demo/royal-javanese`, `/demo/islamic-emerald`, `/demo/botanical-garden` serta pembaruan `sitemap.ts` dan landing page.

### Changed
- Memperluas dukungan varian tema (`javanese`, `emerald`, `botanical`) pada seluruh komponen interaktif: `CountdownTimer`, `FloatingMusicPlayer`, `GalleryLightbox`, `RsvpForm`, `WishesSection`, dan `GiftSection`.

---

## [1.2.0] — 2026-11-28 (`ae838d0`)

### Added
- **Sistem Komersial 3 Paket (Harga Pasaran Daerah)**:
  - **Paket Mempelai Mandiri** (Rp 49.000 — sekali bayar, aktif 6 bulan, batas 1 undangan).
  - **Paket VIP Terima Beres** (Rp 99.000 — sekali bayar, aktif 12 bulan, dibuatkan admin via WhatsApp).
  - **Paket Partner Jasa / WO** (Rp 79.000/bulan — sewa aplikasi bulanan, unlimited undangan + White-Label).
- **Super Admin Panel (`/dashboard/admin`)** & API `/api/dashboard/admin/users`:
  - Manajemen seluruh akun terdaftar, aktivasi paket 1-klik (*Mempelai (1)*, *VIP*, *Partner +30hr*), dan perpanjangan masa aktif bulanan.
- **White-Label Branding**:
  - Kolom `custom_brand_name` di Account Settings (khusus Partner Jasa & Super Admin) yang menggantikan teks footer undangan melalui RPC aman `get_public_invitation_brand`.
- **Pembatasan Kuota & Masa Aktif**:
  - Kartu info paket & kuota di sidebar dashboard + proteksi pembuatan undangan saat kuota/langganan habis dengan tombol order/perpanjang ke WhatsApp Admin (`0898-7678-564`).
- **Section Harga Paket (`#pricing`)** pada Landing Page.
- **Migrasi Database**: `supabase/migrations/0004_plans_and_whitelabel.sql`.

---

## [1.1.0] — 2026-11-28 (`ff7f68e`)

### Performance & Security
- **Deduplikasi Query Publik (~50% Lebih Cepat)**: Membungkus loader undangan publik dengan React `cache()` serta memparalelkan seluruh query section + RPC `get_public_guest_by_token` dalam satu `Promise.all`.
- **Rate Limiting Persisten (PostgreSQL)**: Menambahkan sliding-window rate limit berbasis database pada `/api/public/rsvp` dan `/api/public/wishes` agar tetap aktif melewati cold-start Vercel Serverless.
- **Sanitasi URL Eksternal**: Menambahkan helper `safeExternalUrl()` untuk memvalidasi protokol tautan Google Maps sebelum dirender.
- **Optimasi Viewport Mobile (`100dvh`)**: Mencegah tombol *"Buka Undangan"* terpotong pada WhatsApp Browser dan iOS Safari.

### Added & Fixed
- **Edit Tamu & Kirim Undangan via WhatsApp 1-Klik** di `GuestsManager.tsx`.
- **Edit Inline Love Story** dan **Toggle Visibilitas Publik Wedding Gift** di `InvitationWorkspaceEditor.tsx`.
- **Fix Switch Undangan Aktif**: Menambahkan React `key` pada editor undangan agar state langsung reset bersih saat berganti undangan di sidebar.

---

## [1.0.1] — 2026-11-28 (`57f9879`)

### Fixed
- **Auto-Upsert Owner Profile**: Menambahkan mekanisme *self-healing* upsert ke `public.profiles` pada `CreateInvitationWizard.tsx` dan `src/lib/data/dashboard.ts` + query backfill di `0001_initial_schema.sql` untuk mencegah error `invitations_owner_id_fkey`.

---

## [1.0.0] — 2026-11-28 (`c1945d0`)

### Added
- **Arsitektur Inti Eternal Moments**: Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion, Supabase PostgreSQL/Auth/Storage, siap deploy ke Vercel.
- **3 Template Awal**: *Eternal Classic* (Ivory & Gold), *Romantic Blossom* (Dusty Rose & Floral), dan *Modern Minimalist* (Clean White Editorial).
- **12 Section Public Invitation**: Opening Envelope, Hero & Countdown, Opening Greeting, Couple Profile, Love Story, Wedding Events (Akad & Resepsi + Google Maps + Add to Calendar), Photo Gallery Lightbox, RSVP, Wedding Wishes, Wedding Gift (Bank/E-Wallet/QRIS/Alamat), Closing, dan Floating Music Player (tanpa autoplay sebelum klik).
- **Admin Dashboard Lengkap (14 Menu)**: Overview + RSVP Analytics Chart, My Invitations, Create Invitation Wizard, 6-Tab Studio Editor, Guest Management (CSV Import/Export + Personal URL + QR Code PNG), RSVP Management (Filter & Export CSV), Wedding Wishes Moderation, Template Settings, dan Account Settings.
- **Keamanan & SEO**: Row Level Security pada seluruh 11 tabel (`0001`–`0003`), token tamu CSPRNG, dynamic `generateMetadata`, Edge Open Graph image generator (`/api/og`), `sitemap.xml`, dan `robots.txt`.
