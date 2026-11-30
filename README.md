# Eternal Moments — Premium Digital Wedding Invitation Platform

Platform undangan pernikahan digital **multi-tenant** bergaya **Luxury Editorial Wedding – Romantic Minimalism** yang dibangun menggunakan Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, dan Supabase (PostgreSQL, Auth, Storage). Siap digunakan secara komersial dan siap deploy ke Vercel.

## Fitur Utama

### 1. Public Wedding Invitation
- **11 Template Eksklusif Berkarakter Berbeda** (bukan sekadar ganti warna):
  - **Eternal Classic** (`/demo/eternal-classic`) — Ivory & Soft Gold, wax-seal envelope opening, arch portrait hero, alternating love timeline.
  - **Romantic Blossom** (`/demo/romantic-blossom`) — Dusty Rose & Botanical Floral, petal veil opening, organic editorial cards.
  - **Modern Minimalist** (`/demo/modern-minimalist`) — Clean White & High-Fashion Typography, split-curtain lookbook cover, Swiss gallery grid.
  - **Royal Javanese** (`/demo/royal-javanese`) — Adat Jawa Keraton Gold & Dark Teak dengan ornamen Gunungan Wayang & sudut batik Kawung.
  - **Islamic Emerald** (`/demo/islamic-emerald`) — Islami Modern dengan lengkung Mihrab, kaligrafi Bismillah, dan bintang geometris.
  - **Botanical Sage** (`/demo/botanical-garden`) — Outdoor Rustic linen hangat, ilustrasi daun zaitun, dan bingkai Polaroid.
  - **Sundanese Adat** (`/demo/sundanese`) — Adat Sunda mahkota Siger emas & Mega Mendung dengan nuansa merah marun berwibawa.
  - **Beach Tropical** (`/demo/beach-tropical`) — Pantai Bali biru laut & pasir dengan daun palem dan aksen koral.
  - **Dark Luxury** (`/demo/dark-luxury`) — Black-tie hitam pekat & emas sampanye dengan garis emas tipis dan monogram berlian.
- **12 Section Lengkap**: Opening Invitation (nama tamu personal + amplop interaktif), Hero + Real-Time Countdown, Opening Greeting, Couple Profile, Love Story Timeline, Wedding Events (Akad & Resepsi + Google Maps & Add to Calendar), Photo Gallery Lightbox, RSVP Form, Wedding Wishes, Wedding Gift (Rekening, QRIS, Alamat Kado + Salin Instan), Closing Section, dan Floating Music Player (tidak autoplay sebelum interaksi pengguna).
- **SEO & WhatsApp Preview**: Dynamic server-side `generateMetadata`, Open Graph image generator (`/api/og`), dynamic `sitemap.xml`, dan `robots.txt`.

### 2. Admin Dashboard & Sistem Komersial 3 Paket
- **Overview**: Statistik real-time (Total Undangan, Tamu, RSVP, Hadir, Tidak Hadir, Ucapan), grafik analitik RSVP, dan aktivitas terbaru.
- **Invitation Management**: Buat undangan baru, edit slug, publish/draft/archive, toggle aktif, salin URL, dan pratinjau.
- **Studio Editor 6-Tab**: Wedding Details, Couple Profile, Love Story CRUD (tambah/edit/hapus), Gallery Upload (Supabase Storage), Events CRUD, dan Wedding Gift CRUD (termasuk toggle visibilitas publik).
- **Guest Management**: Tambah/edit/hapus tamu, **Import CSV**, **Export CSV**, **Kirim WhatsApp 1-klik**, generate personal URL (`domain.com/slug/guest-token`), dan **QR Code PNG downloadable**.
- **RSVP Management**: Filter, pencarian, dan **Export CSV**.
- **Wedding Wishes Moderation**: Tampilkan/sembunyikan ucapan, tandai favorit, dan hapus.
- **Template Settings**: Pratinjau dan terapkan 11 tema secara instan.
- **Account Settings & White-Label**: Pembaruan profil, kata sandi, dan custom brand footer khusus Partner Jasa.
- **Super Admin Panel (`/dashboard/admin`)**: Aktivasi 1-klik untuk Paket Mempelai (limit 1), Paket VIP Terima Beres, dan perpanjangan bulanan (+30 hari) untuk Paket Partner Jasa.

### 3. Keamanan & Isolasi Multi-Tenant
- **Row Level Security (RLS)** aktif pada seluruh 11 tabel PostgreSQL.
- Pengguna hanya dapat mengakses dan mengubah undangan miliknya sendiri (`owner_id = auth.uid()`).
- Tabel `guests` dan `rsvps` **tidak pernah terbuka untuk public SELECT**; URL tamu personal menggunakan token acak CSPRNG yang di-resolve melalui `SECURITY DEFINER` RPC `get_public_guest_by_token`.
- Public RSVP (`/api/public/rsvp`) & Wedding Wishes (`/api/public/wishes`) dilengkapi validasi Zod, sanitasi XSS, honeypot anti-spam, sliding-window rate limiting, dan pencegahan duplikasi RSVP.
- `SUPABASE_SERVICE_ROLE_KEY` hanya dipakai di server-side API route dan tidak pernah diekspos ke browser.

---

## Setup Lokal

### 1. Instalasi Dependencies
```bash
npm install
```

### 2. Konfigurasi Environment Variables
Salin `.env.example` menjadi `.env.local` dan isi kredensial proyek Supabase Anda:

```bash
cp .env.example .env.local
```

| Variable | Wajib | Keterangan |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Ya | URL domain produksi atau `http://localhost:3000` |
| `NEXT_PUBLIC_SUPABASE_URL` | Ya | Project URL dari Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Ya | `anon public` key dari Supabase Dashboard |
| `SUPABASE_SERVICE_ROLE_KEY` | Ya (Server Only) | `service_role` key untuk validasi public RSVP & Wishes |
| `RATE_LIMIT_SALT` | Ya | String acak 32+ karakter untuk hashing IP rate-limiter |

### 3. Jalankan Migrasi Database Supabase
Buka **Supabase Dashboard → SQL Editor** (atau gunakan Supabase CLI `supabase db push`) lalu jalankan berurutan:
1. `supabase/migrations/0001_initial_schema.sql`
2. `supabase/migrations/0002_rls_and_storage.sql`
3. `supabase/migrations/0003_seed_templates.sql`
4. `supabase/migrations/0004_plans_and_whitelabel.sql`
5. `supabase/migrations/0005_seed_more_templates.sql`
6. `supabase/migrations/0006_seed_templates_batch2.sql`

### Menambah Template Baru — Auto-Seed (tanpa SQL)

Sejak v1.5.0, template baru **tidak lagi butuh migrasi SQL**. Migrasi `0006` adalah migrasi seed terakhir dan dipertahankan hanya sebagai catatan riwayat.

1. Buat komponen template di `src/components/invitation/templates/` (+ wiring ke `InvitationRenderer`, `demo-data`, `validation`, `sitemap`, dsb. — lihat template yang sudah ada).
2. Tambah SATU entry ke `TEMPLATE_REGISTRY` di `src/lib/templates.ts` (slug, name, subtitle, description, `preview_image_url`, `accent_color`, `sort_order`, `config` `{palette, style, highlights}`).
3. Deploy. Baris `invitation_templates` terisi otomatis lewat `syncTemplates()` (`src/lib/templates-sync.ts`):
   - Otomatis (insert-only) saat super_admin membuka `/dashboard/templates` — kunjungan halaman tidak pernah menimpa edit/nonaktif di DB.
   - Tombol **Sync Template** di halaman template (full upsert, super_admin only).
   - CLI: `npm run sync:templates` (butuh `.env.local`; jalankan `npm install` sekali untuk `tsx`).

Verifikasi pertama kali: jalankan CLI, pastikan 10 baris di tabel Supabase, dan pastikan POST ke `/api/dashboard/admin/templates/sync` sebagai non-admin mengembalikan 403.

### 4. Jalankan Development Server
```bash
npm run dev
```
Buka `http://localhost:3000` untuk melihat landing page, atau:
- `/demo/eternal-classic`
- `/demo/romantic-blossom`
- `/demo/modern-minimalist`
- `/demo/royal-javanese`
- `/demo/islamic-emerald`
- `/demo/botanical-garden`
- `/demo/sundanese`
- `/demo/beach-tropical`
- `/demo/dark-luxury`
- `/register` & `/login` untuk masuk ke Admin Dashboard.

Lihat riwayat perubahan lengkap di [CHANGELOG.md](./CHANGELOG.md).

---

## Deployment ke Vercel

1. Push repository ke GitHub/GitLab/Bitbucket.
2. Import project di **Vercel Dashboard**.
3. Masukkan seluruh environment variables pada tab **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (contoh: `https://eternalmoments.id`)
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RATE_LIMIT_SALT`
4. Di Supabase Dashboard → **Authentication → URL Configuration**, tambahkan:
   - Site URL: `https://domain-anda.com`
   - Redirect URL: `https://domain-anda.com/auth/callback`
5. Klik **Deploy**. Vercel otomatis menjalankan `next build` dan mengoptimalkan seluruh asset & Edge OG generator.
