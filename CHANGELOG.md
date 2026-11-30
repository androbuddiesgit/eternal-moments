# Changelog

Seluruh perubahan penting pada platform **Eternal Moments** dicatat di dokumen ini.

Format mengacu pada [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/) dan penomoran versi mengikuti [Semantic Versioning](https://semver.org/).

---

## [1.6.5] — 2026-11-30

Template undangan baru: **Batak Adat** (template ke-11).

### Added
- **Template Batak Adat** (`batak-adat`, aksen merah marun `#8B1E1E`): kemegahan adat Batak Toba — ornamen SVG baru `GorgaOrnament` + `UlosBandOrnament` di `FloralOrnaments.tsx`, palet krem + merah marun + hitam + emas, opening Gorga di latar marun gelap, sapaan "Horas!", label acara "Pemberkatan Nikah" (bukan "Akad Nikah"), 12 section lengkap (hero, salam, mempelai, kisah cinta, acara, galeri, RSVP, ucapan, hadiah, penutup) + pemutar musik mengambang. Varian tema `batak` ditambahkan ke seluruh komponen interaktif (CountdownTimer, FloatingMusicPlayer, GalleryLightbox, RsvpForm, WishesSection, GiftSection).
- **Wiring template baru**: entry `TEMPLATE_REGISTRY` (sort_order 11, auto-seed tanpa migrasi SQL) + katalog & data demo per-template (pasangan Josua & Marta, venue HKBP Sudirman & Santika Premiere Dyandra Medan) + `TemplateSlug` + validasi zod + `VALID_TEMPLATES` + sitemap demo `/demo/batak-adat` + `InvitationRenderer` (dynamic import).
- **Catatan foto**: foto preview/hero Unsplash template ini belum diverifikasi keaslian temanya secara visual (sama seperti catatan foto Royal Javanese & Boho sebelumnya) — ganti dengan foto adat Batak autentik bila tersedia.

---

## [1.6.4] — 2026-11-29

Template undangan baru: **Boho Rustic** (template ke-10).

### Added
- **Template Boho Rustic** (`boho-rustic`, aksen terracotta `#B4663A`): nuansa bohemian bebas dan hangat — ornamen SVG baru `DreamcatcherOrnament` + `PampasOrnament` di `FloralOrnaments.tsx`, palet krem linen + terracotta + sage, opening dreamcatcher, 12 section lengkap (hero, salam, mempelai, kisah cinta, acara, galeri, RSVP, ucapan, hadiah, penutup) + pemutar musik mengambang. Varian tema `boho` ditambahkan ke seluruh komponen interaktif (CountdownTimer, FloatingMusicPlayer, GalleryLightbox, RsvpForm, WishesSection, GiftSection).
- **Wiring template baru**: entry `TEMPLATE_REGISTRY` (sort_order 10, auto-seed tanpa migrasi SQL) + katalog & data demo per-template (pasangan Bima & Ayla, venue The Lodge Maribaya & Mason Pine Hotel) + `TemplateSlug` + validasi zod + `VALID_TEMPLATES` + sitemap demo `/demo/boho-rustic` + `InvitationRenderer` (dynamic import).
- **Catatan foto**: foto preview/hero Unsplash template ini belum diverifikasi keaslian temanya secara visual (sama seperti catatan foto Royal Javanese sebelumnya) — ganti dengan foto boho autentik bila tersedia.

---

## [1.6.3] — 2026-11-28

Navigasi dashboard terasa instan + popup toast untuk semua aksi simpan.

### Fixed
- **Navigasi antar menu dashboard kini tampil instan**: tambah `loading.tsx` (skeleton) di segmen dashboard — sebelumnya tiap pindah menu menunggu seluruh fetch server tanpa umpan balik visual sama sekali, sehingga terasa macet. Skeleton ini juga membuat prefetch Link bekerja (sebelumnya prefetch route dinamis tidak membawa apa-apa).
- **Popup toast untuk semua aksi simpan**: sistem toast global baru (`Toast.tsx`, provider di DashboardShell, fixed kanan-bawah, auto-hilang 4,5 detik, bisa ditutup manual) menggantikan semua banner inline di atas form yang mengharuskan scroll ke atas: editor undangan, Super Admin Panel (aktivasi paket / hapus user), Pesanan Masuk (tandai lunas / batal), Guest Management (tambah / impor / ubah), Template Settings (terapkan / sync), Account Settings (profil + kata sandi). Sukses hijau, gagal merah — teks pesannya sama seperti sebelumnya.
- Catatan diagnosis: query daftar user admin sudah paralel + kolom eksplisit sejak audit (tidak ada N+1) — bukan itu penyebab lambatnya; penyebabnya murni tidak ada loading state.

---

## [1.6.2] — 2026-11-28

Footer tema ringkas + jumlah tema dinamis (tidak lagi hardcode "9").

### Fixed
- **Footer tidak lagi mendaftar semua tema**: kolom "Koleksi Tema" di footer kini hanya menampilkan jumlah tema + satu tautan "Lihat Semua Tema" (→ bagian template di homepage). Sebelumnya footer me-render seluruh daftar tema — makin banyak template (cron harian), makin ramai footer.
- **Angka tema dinamis dari registry**: semua tulisan "9 tema" (hero, deskripsi fitur, heading koleksi, deskripsi OG, halaman register, fitur paket Mempelai) kini memakai `TEMPLATE_REGISTRY.length` / `TEMPLATE_CATALOG.length` — template ke-10 (Boho Rustic, 29 Nov) dan seterusnya terhitung otomatis tanpa edit manual. Heading "Sembilan Karakter..." menjadi "Karakter Desain..." (tanpa angka); daftar kategori di fitur paket dihapus karena akan basi saat tema Batak/Minang/dll masuk.

---

## [1.6.1] — 2026-11-28

Notifikasi email ke pemilik + bell di dashboard (RSVP baru, ucapan baru, pesanan baru).

### Added
- **Email pemilik via Resend** (`src/lib/email.ts`, `src/lib/notify-owner.ts`, dep `resend`): setiap RSVP baru, ucapan baru, dan pesanan baru memicu email Bahasa Indonesia ke pemilik (RSVP/ucapan → email pemilik undangan; pesanan → email semua super_admin, karena merekalah yang memverifikasi pembayaran di "Pesanan Masuk" `/dashboard/admin`). Subjek + isi jelas (nama tamu/pengirim, kehadiran/jumlah tamu, isi ucapan, paket + harga + ID pesanan + email pembeli) + tombol ke dashboard. Pengiriman **fire-and-forget**: helper tidak pernah throw — email gagal (tanpa API key, jaringan, penolakan Resend) hanya dicatat di log, response RSVP/ucapan/pesanan tidak pernah gagal karenanya.
- **Bell notifikasi di dashboard** (`src/components/dashboard/NotificationBell.tsx`, terpasang di DashboardShell — baris header sidebar desktop + top bar mobile): ikon lonceng + badge jumlah belum dibaca, dropdown daftar notifikasi (judul, isi singkat, waktu relatif Bahasa Indonesia, ikon per tipe), klik → tandai dibaca + buka halaman terkait, tombol "Tandai semua dibaca". Polling ringan tiap 60 detik + refetch saat dropdown dibuka.
- **Tabel `notifications` + API** (migrasi `0012_create_notifications.sql`, API `GET/POST /api/dashboard/notifications`): kolom owner_id, invitation_id (nullable), type (`rsvp`/`wish`/`order`), title, body, link, is_read, created_at; RLS aktif — pemilik hanya bisa SELECT/UPDATE miliknya sendiri; TIDAK ADA policy INSERT/DELETE (insert hanya dari service role). API auth via sesi login; GET mengembalikan daftar terbaru (maks 50) + `unread_count`; POST menandai satu dibaca atau semua dibaca.
- **Catatan Resend free tier (penting):** tanpa domain terverifikasi, Resend HANYA boleh kirim ke alamat email pemilik akun Resend — jadi **akun Resend HARUS didaftarkan dengan yogihermawan0721@gmail.com**. Sampai domain sendiri diverifikasi, email ke alamat lain akan ditolak Resend (403). Env: `RESEND_API_KEY` (wajib), `RESEND_FROM` (default `Eternal Moments <onboarding@resend.dev>`) — lihat `.env.example`.
- **Catatan migrasi 0012:** jalankan `supabase/migrations/0012_create_notifications.sql` di Supabase SQL Editor (seperti 0007–0011). Kode aman di-deploy SEBELUM migrasi dijalankan: insert notifikasi gagal dengan log saja dan email tetap terkirim; API GET mengembalikan 503 dengan pesan jelas; bell tetap tampil tanpa badge.

## [1.6.0] — 2026-11-28

Perbaikan menyeluruh dari audit situs 28 Nov 2026 (14 item: 6 P0 + 8 P1), diverifikasi lokal (tsc 0, lint 0, build lolos, render halaman kunci 200).

### Added
- **Sistem pesanan manual (tanpa payment gateway)**: tombol "Pesan" di pricing membuat order (ID, paket, harga, status `pending`) dan membuka halaman instruksi bayar (`/dashboard/orders/[id]`) dengan pesan WA yang sudah terisi ID order + paket; admin menandai lunas dari panel "Pesanan Masuk" dan paket langsung aktif otomatis (Mempelai +180 hari, VIP +365 hari, Partner +30 hari). Migrasi `0010_create_orders.sql` (tabel `orders` + RLS). Pembayaran tetap manual via transfer/e-wallet/Lynk.id + konfirmasi WA — **tidak ada QRIS** (keputusan user 28 Nov). Halaman "Pesanan Saya" (`/dashboard/orders`) untuk pengguna.
- **Lupa kata sandi**: halaman `/forgot-password` (reset via email Supabase) + `/update-password`, dan allow-list `next` di `/auth/callback` (`/dashboard`, `/dashboard/*`, `/update-password`).
- **Halaman Syarat & Ketentuan** (`/terms`, Bahasa Indonesia, struktur sama seperti Privacy Policy) + entri sitemap; tautan di footer + checkbox register.
- **FAQ** di homepage (5 Q&A: Trial gratis, cara aktivasi, masa aktif, ganti tema, keamanan data) + penjelasan Trial gratis yang jujur di dekat pricing (daftar → 1 undangan draft; publikasi setelah aktivasi paket).
- **Kontrol admin baru**: konfirmasi untuk perubahan paket; larangan ubah paket sendiri (API 403); tombol "Nonaktifkan" (kembali ke Trial + undangan yang sudah publish ikut jadi draft); kontrol tanggal kadaluarsa per pengguna (input tanggal, `setExpiry`); filter paket; baris detail pengguna (tanggal daftar, brand, daftar undangan); kolom "Pembayaran" (status order terakhir).
- **Template Settings**: banner penjelasan saat belum ada undangan ("Buat undangan dulu untuk menerapkan tema") + tooltip pada tombol "Terapkan" yang nonaktif.

### Fixed
- **Sidebar editor tidak lagi diam-diam**: saat belum ada undangan, tampil petunjuk "Buat undangan dulu untuk mengedit" dan link mengarah ke pembuatan undangan; drawer mobile kini selalu tertutup saat navigasi (dulu logo/switcher/WA/sign-out tidak menutupnya).
- **Hitungan admin tidak lagi bohong**: "Total 0 akun" saat loading diganti "Memuat…"; total diambil dari server; tombol Muat Ulang nonaktif saat ada aksi berjalan; API users memakai kolom eksplisit (bukan `select("*")`); `getAuthenticatedDashboardContext` di-cache per request (layout + halaman admin tidak lagi fetch dua kali).
- **"Pilih Tema" untuk pengguna login** kini ke `/dashboard/invitations/new?template=X` dengan tema langsung terpilih (wizard membaca `?template=`); pengguna logout tetap ke `/register?template=X`.
- **Header homepage sadar login**: menampilkan nama pengguna + tombol Dashboard saat sudah masuk (sebelumnya selalu "Masuk" / "Mulai Gratis").
- **Register**: field konfirmasi kata sandi + checkbox persetujuan Syarat & Ketentuan / Kebijakan Privasi (wajib dicentang). **Ganti kata sandi** di settings kini wajib kata sandi saat ini (re-autentikasi server-side) + konfirmasi kata sandi baru; pesan status profil dan kata sandi dipisah.
- **Wizard**: prefix slug `domain.com/` → host asli situs; preview tanggal Bahasa Indonesia di bawah field tanggal; tombol "Batal" kembali ke daftar undangan; harga di pesan WA diambil dari `COMMERCIAL_PACKAGES` (bukan hardcode).
- **Harga tampil berurutan**: badge paket diperbaiki jadi Paket 1/2/3 sesuai urutan tampil (sebelumnya 2, 3, 1); jargon developer dihapus dari homepage ("Multi-Tenant RLS Isolation", "Luxury Editorial Wedding SaaS", "< 1.2s", "100% RLS", `domain.com/andi-sarah`) dan ditulis ulang dengan bahasa calon mempelai.
- **Footer lengkap**: semua 9 tema, tautan /terms, FAQ, kontak (email + WA admin).
- **Foto tema diperbaiki**: Sundanese (pengantin Siger), Dark Luxury (pasangan senja), Islamic Emerald (tangan henna + kaligrafi) — foto terverifikasi via Unsplash; foto lama yang salah/duplikat (ballroom kosong, meja banquet, foto Barat) diganti di katalog + registry + hero. Foto sisi login/register diganti foto editorial mewah. **Royal Javanese belum diganti** — tidak ditemukan foto Jawa autentik terverifikasi di Unsplash.
- **Konten demo tiap tema kini berbeda**: tanggal, venue, kisah cinta, ucapan, dan orang tua/biografi berbeda per tema (sebelumnya semua sama; `groom_parents` Hendra Wijaya/Ratna Dewi yang salah di semua tema sudah diperbaiki).
- **Format jam acara**: "08:30 — 10:30 WIB" (spasi sebelum WIB) lewat helper `formatEventTimeRange` yang dipakai 9 template; label musik tidak lagi terpotong saat diputar (tooltip + judul penuh saat expanded).
- **Responsif ~950px**: nav homepage pindah ke `lg`, menu hamburger di bawah itu; tombol header tidak wrap.
- **White-label**: field hanya bisa diedit akun Partner — migrasi `0011_whitelabel_write_gate.sql` (menggantikan definisi fungsi 0007; file 0007 tidak diubah) memblokir penulisan `custom_brand_name` oleh non-Partner di level database.
- **Redundansi**: empty state undangan kini satu tombol buat (sebelumnya tiga); pesan error status profil/kata sandi tidak lagi tampil dengan ikon sukses.

### Notes
- **Migrasi 0010 dan 0011 harus dijalankan di Supabase SQL Editor** (seperti 0007/0008/0009) agar tabel orders dan write-gate white-label aktif. Kode aman di-deploy duluan: API orders mengembalikan pesan jelas bila tabel belum ada.
- **Redirect URL reset password harus ada di Supabase** → Authentication → URL Configuration → Redirect URLs: `https://www.eternalmoments.web.id/auth/callback` (dan varian apex) — URL yang sama sudah dipakai Google OAuth; verifikasi sebelum mengumumkan fitur lupa kata sandi.
- **Belum dikerjakan (di luar audit ini)**: payment gateway (ditunda sampai order ramai, 10–20/bulan); foto Royal Javanese autentik (butuh sumber selain Unsplash); isi editor dalam belum diaudit end-to-end (butuh draft undangan).

---

## [1.5.3] — 2026-11-28

### Fixed
- **Celah paket ditutup — pendaftar baru kini Trial/Draft**: sebelumnya pendaftar langsung otomatis dapat plan `personal` (Mempelai, 1 undangan) dan bisa publish tanpa bayar, karena `handle_new_user()` tidak set `plan_type` dan default kolomnya `personal`. Kini migrasi `0009_trial_draft_and_expiry.sql` mengubah default kolom jadi `free` dan trigger signup menulis `plan_type='free'` secara eksplisit. Akun Trial boleh membuat 1 draft, tapi publish diblokir (trigger `invitations_enforce_publish` + tombol publish nonaktif di dashboard + banner penjelasan). **Baris yang sudah ada tidak diubah** — pengguna lama tetap di paketnya masing-masing.
- **Masa aktif paket kini ditegakkan**: "Aktif 6 bulan" sebelumnya hanya teks di kartu harga. Kini `evaluateCreationEligibility` + trigger `enforce_invitation_quota` memblokir pembuatan undangan baru bila `subscription_ends_at` sudah lewat — untuk SEMUA paket (Mempelai, VIP, Partner), bukan cuma agency. Halaman undangan publik menyembunyikan undangan yang kedaluwarsa (RPC `is_invitation_expired`, fail-open bila migrasi belum dijalankan). `NULL subscription_ends_at` = tidak ada kadaluarsa (grandfathering: pengguna yang diaktifkan sebelum perbaikan ini, yang expiry-nya NULL, tetap jalan tanpa batas waktu).
- **Aktivasi admin kini memberi tanggal kadaluarsa nyata**: tombol Mempelai → +180 hari (dulu `clearExpiry`), VIP → +365 hari (dulu `clearExpiry`), Partner tetap +30 hari. Route PATCH admin sudah mendukung `extendDays` (basis = max(expiry lama yang masih berlaku, sekarang) + hari).
- **Sisa masa aktif tampil di sidebar dashboard** untuk semua paket yang punya tanggal kadaluarsa (sebelumnya hanya agency); akun Trial menampilkan catatan draft-only.

### Notes
- **Migrasi 0009 harus dijalankan di Supabase SQL Editor** (seperti 0007/0008) agar aturan server-side (default `free`, trigger kuota + publish, RPC `is_invitation_expired`) aktif. Kode aplikasi aman di-deploy duluan: halaman publik fail-open bila RPC belum ada, dan tombol admin baru memakai `extendDays` yang sudah didukung route PATCH lama.

---

## [1.5.2] — 2026-11-28

### Added
- **OG image**: route dinamis `/api/og` (1200×630, palette mengikuti `?template=`) kini dipakai sebagai gambar default Open Graph + Twitter (`summary_large_image`, dengan alt text). Render terverifikasi visual: kontras bagus, teks tidak sesak (default ivory/gold + varian dark-luxury).
- **Favicon**: `src/app/icon.svg` — monogram "EM" sesuai `BrandLogo` (lingkaran ivory, ring emas, huruf serif coklat gelap); dilayani otomatis sebagai `/icon.svg`.
- **JSON-LD**: `Organization` + `WebSite` (url `https://www.eternalmoments.web.id`) di root layout.
- **Canonical**: homepage kini mengirim `rel="canonical"` ke `getSiteUrl()`.

### Fixed
- **Jumlah tema dikoreksi ke 9 di semua tempat**: deskripsi OG (`layout.tsx`), langkah "Pilih Tema Editorial" + statistik hero (`page.tsx`), dan fitur paket Mempelai Mandiri (`lib/plans.ts`). `robots.ts` sudah ada sebelumnya (allow `/`, disallow `/dashboard/`, `/api/`, `/auth/`, sitemap) — tidak diubah.

---

## [1.5.1] — 2026-11-28

### Fixed
- **Kuota undangan ditegakkan server-side**: migrasi `0008_enforce_invitation_quota.sql` — trigger `BEFORE INSERT` pada `invitations` yang mencerminkan persis aturan `evaluateCreationEligibility` (`lib/plans.ts`): super_admin dikecualikan, paket agency dengan `subscription_ends_at` kedaluwarsa diblokir, dan insert dibatalkan bila jumlah undangan owner sudah mencapai `invitation_limit` (baris profile di-lock `FOR UPDATE` supaya dua create bersamaan tidak lolos). **Migrasi harus dijalankan di Supabase SQL Editor** (seperti 0007); insert langsung via anon key kini ditolak trigger.
- **Ucapan (wishes) tidak lagi auto-approved**: insert publik di `/api/public/wishes` kini `is_approved: false`; ucapan baru tidak tampil di undangan publik (query publik sudah memfilter `is_approved = true`) sampai pemilik menyetujuinya lewat `WishesManager` ("Tampilkan ke Publik"). Form pengirim kini menampilkan pesan "akan tampil setelah disetujui pemilik undangan" dan tidak lagi memunculkan ucapan yang belum disetujui di daftar.

### Known Issues (audit 28 Nov 2026 — belum diperbaiki, butuh migrasi DB / keputusan)
- **CRITICAL — self-promotion ke super_admin**: ✅ diperbaiki 28 Nov — trigger `prevent_privilege_escalation` (migrasi 0007) sudah dijalankan di Supabase live.
- **Kuota undangan hanya dicek di client**: ✅ diperbaiki di 1.5.1 — trigger `enforce_invitation_quota` (migrasi 0008, jalankan di Supabase SQL Editor).
- **Ucapan (wishes) auto-approved**: ✅ diperbaiki di 1.5.1 — insert kini `is_approved: false` + moderasi lewat dashboard.
- **User pertama auto-jadi super_admin** (migrasi 0004): siapa pun yang daftar pertama di deploy baru jadi super_admin.
- **Rate limiter tidak atomik/persisten** (Map per-proses + check-then-act); XFF kini memakai entri terakhir tapi wajib dicek di traffic live.
- **Gambar belum `next/image`** (57 tag `<img>`, tanpa dimensi/placeholder) dan 9 template masih ~4.700 baris dengan ~40% scaffolding duplikat (rencana refactor `TemplateShell`).

---

## [1.5.0] — 2026-11-28

### Added
- **Template Auto-Seed**: `src/lib/templates.ts` (`TEMPLATE_REGISTRY`, 9 template) sebagai single source of truth metadata; `syncTemplates()` (`src/lib/templates-sync.ts`) menulis registry ke `invitation_templates` — migrasi SQL per template tidak lagi diperlukan (0006 adalah migrasi seed terakhir, dipertahankan sebagai riwayat). Sync otomatis (insert-only) saat super_admin membuka `/dashboard/templates`, tombol **Sync Template**, dan CLI `npm run sync:templates`.
- **OG image sadar template**: `/api/og?template=<slug>` memakai palet template sendiri, bukan selalu ivory/gold Eternal Classic.

### Fixed
- **Template-apply gagal dengan error DB mentah saat tabel kosong**: `TemplatesManager` tidak lagi memakai id palsu `tpl-*` sebagai `template_id`; gagal dengan pesan jelas "belum tersinkron — klik Sync Template".
- **Fallback katalog diam-diam**: `getActiveTemplates()` dan `getInvitationWorkspaceData()` tidak lagi mengembalikan `TEMPLATE_CATALOG` saat DB kosong/error — mengembalikan list kosong + banner, supaya sync yang belum jalan tidak tersembunyi.
- **Auto-sync menimpa edit DB**: sync otomatis di dashboard kini insert-only; full upsert hanya dari tombol/CLI.
- **Metadata drift**: 3 string katalog (`modern-minimalist` subtitle/deskripsi, `romantic-blossom` deskripsi) diselaraskan dengan registry/SQL; `highlights` kini ikut tersinkron.
- **Link "Pilih Tema" mati**: `?template=` di homepage kini diteruskan lewat register ke wizard (via `sessionStorage`, tervalidasi).
- **OG metadata**: dimensi 1200×630 hanya dideklarasikan untuk gambar OG hasil generate; foto Unsplash tidak lagi diklaim 1200×630.
- **RSVP melebihi kuota tamu**: `guestCount` kini dicek terhadap `max_guests` tamu.
- **Performa**: `InvitationRenderer` memuat template secara dinamis (`next/dynamic`) — halaman undangan/demo tidak lagi mengangkut 9 template + Framer Motion sekaligus.

### Security
- **Sync template kini super_admin-only** (sebelumnya admin juga boleh).
- **Guest token 40 → 128 bit** (`randomBytes(16)`).
- **Rate limiting**: `extractClientIp` memakai entri XFF terakhir (nilai dari proxy tepercaya sendiri), bukan entri pertama yang bisa dipalsukan client.
- **`RATE_LIMIT_SALT` wajib di production**: `hashIp()` melempar error bila variabel tidak diset saat `NODE_ENV=production` (fallback default publik hanya untuk dev).
- **Kebocoran pesan error DB** ke client dihapus di route guests, admin/users PATCH, dan sync.
- **`server-only` guard** di `src/lib/supabase/admin.ts` dan `src/lib/templates-sync.ts` — import dari Client Component kini gagal saat build.
- **Hapus `isValidHttpUrl` (dead code)**; hapus 9 non-null assertion `!` pada link Google Maps template (satu pemanggilan `safeExternalUrl` per kartu).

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
