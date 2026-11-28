# Eternal Moments — Premium Digital Wedding Invitation Platform

Platform undangan pernikahan digital **multi-tenant** bergaya **Luxury Editorial Wedding – Romantic Minimalism** yang dibangun menggunakan Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, dan Supabase (PostgreSQL, Auth, Storage). Siap digunakan secara komersial dan siap deploy ke Vercel.

## Fitur Utama

### 1. Public Wedding Invitation
- **3 Template Eksklusif Berkarakter Berbeda** (bukan sekadar ganti warna):
  - **Eternal Classic** (`/demo/eternal-classic`) — Ivory & Soft Gold, wax-seal envelope opening, arch portrait hero, alternating love timeline.
  - **Romantic Blossom** (`/demo/romantic-blossom`) — Dusty Rose & Botanical Floral, petal veil opening, organic editorial cards.
  - **Modern Minimalist** (`/demo/modern-minimalist`) — Clean White & High-Fashion Typography, split-curtain lookbook cover, Swiss gallery grid.
- **12 Section Lengkap**: Opening Invitation (nama tamu personal + amplop interaktif), Hero + Real-Time Countdown, Opening Greeting, Couple Profile, Love Story Timeline, Wedding Events (Akad & Resepsi + Google Maps & Add to Calendar), Photo Gallery Lightbox, RSVP Form, Wedding Wishes, Wedding Gift (Rekening, QRIS, Alamat Kado + Salin Instan), Closing Section, dan Floating Music Player (tidak autoplay sebelum interaksi pengguna).
- **SEO & WhatsApp Preview**: Dynamic server-side `generateMetadata`, Open Graph image generator (`/api/og`), dynamic `sitemap.xml`, dan `robots.txt`.

### 2. Admin Dashboard (Multi-Tenant Studio)
- **Overview**: Statistik real-time (Total Undangan, Tamu, RSVP, Hadir, Tidak Hadir, Ucapan), grafik analitik RSVP, dan aktivitas terbaru.
- **Invitation Management**: Buat undangan baru, edit slug, publish/draft/archive, toggle aktif, salin URL, dan pratinjau.
- **Studio Editor 6-Tab**: Wedding Details, Couple Profile, Love Story CRUD, Gallery Upload (Supabase Storage), Events CRUD, dan Wedding Gift CRUD.
- **Guest Management**: Tambah/hapus tamu, **Import CSV**, **Export CSV**, generate personal URL (`domain.com/slug/guest-token`), dan **QR Code PNG downloadable**.
- **RSVP Management**: Filter, pencarian, dan **Export CSV**.
- **Wedding Wishes Moderation**: Tampilkan/sembunyikan ucapan, tandai favorit, dan hapus.
- **Template Settings**: Pratinjau dan terapkan tema secara instan.
- **Account Settings**: Pembaruan profil & kata sandi.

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

### 4. Jalankan Development Server
```bash
npm run dev
```
Buka `http://localhost:3000` untuk melihat landing page, atau:
- `/demo/eternal-classic`
- `/demo/romantic-blossom`
- `/demo/modern-minimalist`
- `/register` & `/login` untuk masuk ke Admin Dashboard.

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
