import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  Eye,
  Gift,
  Lock,
  MessageSquareHeart,
  Music2,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/Logo";
import { FloralDivider } from "@/components/shared/FloralOrnaments";
import { MobileNav } from "@/components/shared/MobileNav";
import { OrderButton } from "@/components/shared/OrderButton";
import { TEMPLATE_CATALOG } from "@/lib/demo-data";
import { getSiteUrl } from "@/lib/utils";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import {
  ADMIN_WHATSAPP_DISPLAY,
  buildAdminWhatsAppUrl,
  COMMERCIAL_PACKAGES,
} from "@/lib/plans";

export const metadata: Metadata = {
  alternates: {
    canonical: getSiteUrl(),
  },
};

const FEATURES = [
  {
    icon: Users,
    title: "Personalized Guest Links & QR",
    description:
      "Setiap tamu menerima URL personal terenkripsi token unik dan QR Code yang menampilkan nama mereka di amplop pembuka.",
  },
  {
    icon: CalendarHeart,
    title: "Real-Time RSVP & Analytics",
    description:
      "Pantau konfirmasi hadir, jumlah tamu, dan grafik kehadiran langsung dari dashboard dengan perlindungan anti-duplikasi.",
  },
  {
    icon: MessageSquareHeart,
    title: "Moderated Wedding Wishes",
    description:
      "Kumpulkan doa restu dari orang terkasih lengkap dengan moderasi ucapan, filter spam, dan rate limiting sisi server.",
  },
  {
    icon: Gift,
    title: "Digital Gift & QRIS",
    description:
      "Tampilkan nomor rekening bank, e-wallet, gambar QRIS, hingga alamat kado fisik dengan tombol salin instan satu klik.",
  },
  {
    icon: Music2,
    title: "Gentle Background Audio",
    description:
      "Pemutar musik elegan yang hanya aktif setelah interaksi pengguna, ringan dibuka di WhatsApp Browser dan jaringan seluler.",
  },
  {
    icon: ShieldCheck,
    title: "Data Setiap Pasangan Terpisah & Aman",
    description:
      "Undangan, daftar tamu, RSVP, dan ucapan setiap pasangan tersimpan terpisah — akun Anda hanya bisa melihat data Anda sendiri, tidak bisa mengintip data pasangan lain.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Pilih Tema Editorial",
    desc: `Pilih dari ${TEMPLATE_CATALOG.length} tema berkarakter unik — dari Luxury Editorial hingga Adat Sunda — dan pratinjau seketika.`,
  },
  {
    step: "02",
    title: "Lengkapi Cerita & Galeri",
    desc: "Atur profil mempelai, kisah cinta, jadwal Akad & Resepsi, galeri prewedding, amplop digital, hingga musik latar.",
  },
  {
    step: "03",
    title: "Bagikan Link Personal",
    desc: "Impor daftar tamu CSV, hasilkan tautan unik & QR Code otomatis, lalu bagikan via WhatsApp dengan preview Open Graph menawan.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Apakah bisa coba gratis?",
    a: "Bisa. Daftar akun, lalu buat 1 undangan sebagai draft untuk mencoba semua fitur dan tema. Publikasi dan link undangan baru aktif setelah Anda mengaktifkan paket.",
  },
  {
    q: "Bagaimana cara aktivasi paket?",
    a: "Pesan paket lewat tombol order di halaman ini, bayar via transfer, lalu konfirmasi ke admin lewat WhatsApp. Admin akan mengaktifkan paket di akun Anda.",
  },
  {
    q: "Berapa lama masa aktif paket?",
    a: "Paket Mempelai aktif 6 bulan, paket VIP aktif 12 bulan, dan paket Partner diperpanjang per bulan selama langganan aktif.",
  },
  {
    q: "Apakah bisa ganti tema setelah undangan dibuat?",
    a: "Bisa. Ganti tema kapan saja dari Template Settings di dashboard, tanpa perlu membuat undangan baru.",
  },
  {
    q: "Apakah data tamu saya aman?",
    a: "Ya. Setiap akun hanya bisa melihat datanya sendiri — daftar tamu, RSVP, dan ucapan Anda tidak bisa diakses oleh akun lain.",
  },
];

const ORDER_LABELS: Record<string, string> = {
  "paket-mempelai": "Daftar & Buat Sendiri",
  "paket-vip": "Pesan Paket VIP",
  "paket-partner": "Pesan Paket Partner",
};

export default async function LandingPage() {
  let isLoggedIn = false;
  let userName: string | undefined;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        isLoggedIn = true;
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name")
          .eq("id", user.id)
          .maybeSingle();
        const fullName =
          (profile as { full_name?: string | null } | null)?.full_name ||
          (user.user_metadata?.full_name as string | undefined);
        userName = fullName || user.email?.split("@")[0];
      }
    } catch {
      // Supabase tidak dapat dijangkau — tampilkan halaman sebagai tamu.
      isLoggedIn = false;
      userName = undefined;
    }
  }

  return (
    <div className="min-h-screen bg-ivory text-dark-brown">
      {/* Top Editorial Navigation */}
      <header className="sticky top-0 z-40 border-b border-champagne/70 bg-ivory/85 backdrop-blur-md">
        <div className="editorial-container flex h-20 items-center justify-between gap-3">
          <div className="shrink-0">
            <BrandLogo href="/" />
          </div>

          <nav className="hidden items-center gap-8 text-sm whitespace-nowrap text-dark-brown-light lg:flex">
            <a href="#templates" className="transition-colors hover:text-dark-brown">
              Koleksi Tema
            </a>
            <a href="#features" className="transition-colors hover:text-dark-brown">
              Fitur Platform
            </a>
            <a href="#workflow" className="transition-colors hover:text-dark-brown">
              Cara Kerja
            </a>
            <a href="#pricing" className="transition-colors hover:text-dark-brown">
              Harga Paket
            </a>
            <a href="#faq" className="transition-colors hover:text-dark-brown">
              FAQ
            </a>
            <Link
              href="/demo/eternal-classic"
              className="transition-colors hover:text-dark-brown"
            >
              Live Demo
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            {isLoggedIn ? (
              <>
                {userName ? (
                  <span className="hidden max-w-40 truncate text-sm font-medium whitespace-nowrap text-dark-brown sm:inline-block">
                    {userName}
                  </span>
                ) : null}
                <Link
                  href="/dashboard"
                  className="btn-luxury px-5 py-2.5 text-xs whitespace-nowrap sm:text-sm"
                >
                  Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap text-dark-brown-light transition-colors hover:text-dark-brown sm:inline-flex"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="btn-luxury px-5 py-2.5 text-xs whitespace-nowrap sm:text-sm"
                >
                  Mulai Gratis
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
            <MobileNav isLoggedIn={isLoggedIn} userName={userName} />
          </div>
        </div>
      </header>

      {/* Hero Editorial Section */}
      <section className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-champagne/35 via-ivory to-transparent" />
        <div className="editorial-container relative">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-soft-gold/40 bg-white/80 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-soft-gold-dark shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Undangan Digital Premium
              </div>

              <h1 className="mt-6 font-display text-4xl font-medium leading-[1.12] tracking-tight text-dark-brown sm:text-5xl lg:text-6xl">
                Abadikan Kisah Cinta dalam{" "}
                <span className="italic text-soft-gold-dark">Undangan Digital</span>{" "}
                Berkelas Editorial
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-dark-brown-light sm:text-lg">
                Platform undangan pernikahan digital dengan desain romantis
                minimalis, manajemen tamu personal, QR Code, RSVP real-time,
                dan data Anda yang terjaga keamanannya.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/register" className="btn-luxury px-7 py-3.5">
                  Buat Undangan Sekarang
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/demo/eternal-classic"
                  className="btn-outline-luxury px-7 py-3.5"
                >
                  <Eye className="h-4 w-4" />
                  Lihat Demo Undangan
                </Link>
              </div>

              <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-champagne pt-7">
                <div>
                  <p className="font-display text-2xl font-semibold text-dark-brown sm:text-3xl">
                    {TEMPLATE_CATALOG.length} Tema
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-dark-brown-muted">
                    Desain Eksklusif
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-dark-brown sm:text-3xl">
                    Ringan
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-dark-brown-muted">
                    Nyaman dibuka di WhatsApp
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-dark-brown sm:text-3xl">
                    Aman
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-dark-brown-muted">
                    Data Pribadi Terlindungi
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Framed Showcase Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="absolute -inset-4 rounded-[2.2rem] border border-soft-gold/30 bg-champagne/20" />
                <div className="relative overflow-hidden rounded-[1.8rem] border border-champagne bg-white p-3 shadow-editorial">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem]">
                    <img
                      src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85"
                      alt="Andi & Sarah Luxury Wedding Editorial"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B221C]/80 via-[#2B221C]/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-center text-ivory">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-champagne">
                        The Wedding Of
                      </p>
                      <p className="mt-1 font-display text-3xl italic">
                        Andi &amp; Sarah
                      </p>
                      <p className="mt-1 text-xs tracking-[0.18em] text-ivory/85">
                        eternalmoments.web.id/andi-sarah
                      </p>
                      <Link
                        href="/demo/eternal-classic"
                        className="mt-4 inline-flex items-center gap-2 rounded-full border border-ivory/40 bg-white/15 px-5 py-2 text-xs font-medium tracking-wider text-ivory backdrop-blur-md transition hover:bg-white/25"
                      >
                        Buka Pratinjau Interaktif
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Floating QR Badge */}
                <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-champagne bg-white/95 px-4 py-3 shadow-card backdrop-blur sm:flex">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-champagne/40 text-soft-gold-dark">
                    <QrCode className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-dark-brown">
                      Tamu Personal &amp; QR
                    </p>
                    <p className="text-[11px] text-dark-brown-muted">
                      Otomatis per nama tamu
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template Collection Showcase */}
      <section id="templates" className="border-y border-champagne/70 bg-white/60 py-20 sm:py-24">
        <div className="editorial-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-soft-gold-dark">
              Curated Editorial Themes
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-dark-brown sm:text-4xl">
              Karakter Desain yang Sepenuhnya Berbeda
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-dark-brown-light sm:text-base">
              Mulai dari Luxury Editorial, Adat Jawa Keraton, Islami Modern, hingga
              Botanical Garden — setiap tema punya komposisi, ornamen, dan atmosfer tersendiri.
            </p>
            <FloralDivider className="mt-6" />
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {TEMPLATE_CATALOG.map((tpl) => {
              const palette =
                (tpl.config?.palette as string[] | undefined) ?? [];
              const highlights =
                (tpl.config?.highlights as string[] | undefined) ?? [];

              return (
                <article
                  key={tpl.slug}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-champagne/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-champagne/30">
                    <img
                      src={tpl.preview_image_url || ""}
                      alt={tpl.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-brown-deep/65 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">
                          {tpl.subtitle}
                        </p>
                        <h3 className="font-display text-2xl font-medium text-white">
                          {tpl.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1.5 backdrop-blur-sm">
                        {palette.map((hex) => (
                          <span
                            key={hex}
                            className="h-3 w-3 rounded-full border border-black/10"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm leading-relaxed text-dark-brown-light">
                      {tpl.description}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-champagne/60 pt-4 text-xs text-dark-brown-light">
                      {highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-soft-gold-dark" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex items-center gap-3 pt-2">
                      <Link
                        href={`/demo/${tpl.slug}`}
                        className="btn-outline-luxury flex-1 py-2.5 text-xs"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Live Preview
                      </Link>
                      <Link
                        href={
                          isLoggedIn
                            ? `/dashboard/invitations/new?template=${tpl.slug}`
                            : `/register?template=${tpl.slug}`
                        }
                        className="btn-luxury flex-1 py-2.5 text-xs"
                      >
                        Pilih Tema
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section id="features" className="py-20 sm:py-24">
        <div className="editorial-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-soft-gold-dark">
              Fitur Lengkap untuk Hari Istimewa
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-dark-brown sm:text-4xl">
              Dirancang untuk Pasangan &amp; Wedding Organizer Profesional
            </h2>
            <FloralDivider className="mt-5" />
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-champagne/80 bg-white/80 p-7 shadow-card transition-colors hover:border-soft-gold/60"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-champagne/40 text-soft-gold-dark">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-medium text-dark-brown">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-dark-brown-light">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Step Editorial Workflow */}
      <section id="workflow" className="border-t border-champagne/70 bg-champagne/25 py-20 sm:py-24">
        <div className="editorial-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.26em] text-soft-gold-dark">
                Seamless Studio Dashboard
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium text-dark-brown sm:text-4xl">
                Dari Draft Menjadi Undangan Siap Sebar dalam Hitungan Menit
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-dark-brown-light sm:text-base">
                Kelola seluruh detail acara, galeri foto, daftar tamu, RSVP, hingga
                ucapan dalam satu dashboard editorial yang bersih dan intuitif.
              </p>
              <div className="mt-7 flex items-center gap-3 text-xs text-dark-brown-light">
                <Lock className="h-4 w-4 text-soft-gold-dark" />
                <span>
                  Data Anda terlindungi — setiap undangan hanya bisa diakses
                  dan diubah oleh pemiliknya.
                </span>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-5 rounded-2xl border border-champagne bg-white/90 p-6 shadow-card"
                >
                  <span className="font-display text-3xl font-light text-soft-gold">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-dark-brown">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-dark-brown-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Commercial 3-Tier Pricing Section */}
      <section id="pricing" className="py-20 sm:py-24">
        <div className="editorial-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-soft-gold-dark">
              Pilihan Paket Terjangkau
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-dark-brown sm:text-4xl">
              Harga Pas untuk Mempelai &amp; Partner Usaha
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-dark-brown-light sm:text-base">
              Pilih buat sendiri, terima beres dibuatkan admin, atau sewa aplikasi
              bulanan untuk buka jasa undangan digital Anda sendiri.
            </p>
            <p className="mx-auto mt-5 max-w-xl rounded-full border border-soft-gold/40 bg-white/80 px-5 py-2.5 text-xs leading-relaxed text-dark-brown-light shadow-sm sm:text-sm">
              Coba gratis: daftar akun, buat 1 undangan sebagai draft —
              publikasi &amp; link aktif setelah aktivasi paket.
            </p>
            <FloralDivider className="mt-6" />
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {COMMERCIAL_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-[2rem] border p-7 transition-all sm:p-8 ${
                  pkg.highlighted
                    ? "border-soft-gold bg-dark-brown text-ivory shadow-editorial lg:-translate-y-2"
                    : "border-champagne/90 bg-white/90 text-dark-brown shadow-card"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] ${
                      pkg.highlighted
                        ? "bg-soft-gold text-white"
                        : "bg-champagne/55 text-soft-gold-dark"
                    }`}
                  >
                    {pkg.badge}
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-medium">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      pkg.highlighted ? "text-ivory/80" : "text-dark-brown-light"
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  <div className="mt-6 border-y border-current/10 py-5">
                    <p className="font-display text-4xl font-semibold tracking-tight">
                      {pkg.priceLabel}
                    </p>
                    <p
                      className={`mt-1 text-xs ${
                        pkg.highlighted
                          ? "text-champagne"
                          : "text-dark-brown-muted"
                      }`}
                    >
                      {pkg.billingNote}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.highlighted
                              ? "text-soft-gold-light"
                              : "text-soft-gold-dark"
                          }`}
                        />
                        <span
                          className={
                            pkg.highlighted
                              ? "text-ivory/90"
                              : "text-dark-brown-light"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-2.5">
                  <OrderButton
                    packageId={
                      pkg.id as
                        | "paket-mempelai"
                        | "paket-vip"
                        | "paket-partner"
                    }
                    isLoggedIn={isLoggedIn}
                    label={ORDER_LABELS[pkg.id] ?? pkg.ctaLabel}
                    className={
                      pkg.highlighted
                        ? "inline-flex w-full items-center justify-center gap-2 rounded-full bg-soft-gold px-6 py-3.5 text-xs font-medium tracking-wide text-white transition hover:bg-soft-gold-dark"
                        : pkg.id === "paket-mempelai"
                          ? "btn-luxury w-full py-3 text-xs"
                          : "inline-flex w-full items-center justify-center gap-2 rounded-full bg-dark-brown px-6 py-3.5 text-xs font-medium tracking-wide text-ivory transition hover:bg-dark-brown-deep"
                    }
                  />
                  <a
                    href={buildAdminWhatsAppUrl(pkg.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-luxury w-full py-2.5 text-xs"
                  >
                    Tanya Admin via WA
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-xs text-dark-brown-muted">
            Pembayaran fleksibel melalui Transfer Bank, QRIS, E-Wallet, atau Lynk.id ·
            Konfirmasi &amp; Konsultasi Admin WhatsApp:{" "}
            <a
              href={buildAdminWhatsAppUrl(
                "Halo Admin Eternal Moments, saya ingin konsultasi paket undangan digital."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-soft-gold-dark hover:underline"
            >
              {ADMIN_WHATSAPP_DISPLAY}
            </a>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 border-t border-champagne/70 bg-white/60 py-20 sm:py-24">
        <div className="editorial-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-soft-gold-dark">
              Pertanyaan Umum
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-dark-brown sm:text-4xl">
              Sering Ditanyakan
            </h2>
            <FloralDivider className="mt-6" />
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-champagne/80 bg-white/90 p-6 shadow-card"
              >
                <h3 className="font-display text-lg font-medium text-dark-brown">
                  {item.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-dark-brown-light">
                  {item.a}
                </p>
              </div>
            ))}
            <div className="rounded-2xl border border-soft-gold/50 bg-champagne/25 p-6 shadow-card md:col-span-2">
              <h3 className="font-display text-lg font-medium text-dark-brown">
                Masih ada pertanyaan lain?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-dark-brown-light">
                Hubungi admin lewat WhatsApp{" "}
                <a
                  href={buildAdminWhatsAppUrl(
                    "Halo Admin Eternal Moments, saya ingin konsultasi paket undangan digital."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-soft-gold-dark hover:underline"
                >
                  {ADMIN_WHATSAPP_DISPLAY}
                </a>{" "}
                atau email{" "}
                <a
                  href="mailto:yogihermawan0721@gmail.com"
                  className="font-semibold text-soft-gold-dark hover:underline"
                >
                  yogihermawan0721@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="editorial-container">
          <div className="relative overflow-hidden rounded-[2rem] bg-dark-brown px-6 py-16 text-center text-ivory shadow-editorial sm:px-14">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(185,154,99,0.22),transparent_60%)]" />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs uppercase tracking-[0.28em] text-champagne">
                Begin Your Forever
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                Siap Menghadirkan Undangan Pernikahan yang Tak Terlupakan?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
                Daftar akun studio Anda, buat undangan multi-pasangan, dan publikasikan
                dengan domain unik yang siap dibagikan ke seluruh tamu undangan.
                Coba gratis dulu: buat 1 undangan sebagai draft — publikasi &amp;
                link aktif setelah aktivasi paket.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/register" className="btn-gold px-8 py-3.5">
                  Buat Akun Studio
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 text-sm font-medium text-ivory transition hover:bg-white/10"
                >
                  Buka Dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-champagne/80 bg-ivory py-12">
        <div className="editorial-container">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <BrandLogo href="/" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-dark-brown-light">
                Undangan pernikahan digital premium — desain elegan, mudah dibuat,
                dan siap dibagikan ke seluruh tamu undangan.
              </p>
              <p className="mt-4 text-sm text-dark-brown-light">
                Email:{" "}
                <a
                  href="mailto:yogihermawan0721@gmail.com"
                  className="font-semibold text-soft-gold-dark hover:underline"
                >
                  yogihermawan0721@gmail.com
                </a>
              </p>
              <p className="mt-1.5 text-sm text-dark-brown-light">
                WhatsApp:{" "}
                <a
                  href={buildAdminWhatsAppUrl(
                    "Halo Admin Eternal Moments, saya ingin konsultasi paket undangan digital."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-soft-gold-dark hover:underline"
                >
                  {ADMIN_WHATSAPP_DISPLAY}
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-dark-brown">
                Koleksi Tema
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-dark-brown-light">
                {TEMPLATE_CATALOG.length} tema eksklusif siap pakai — dan
                terus bertambah.
              </p>
              <Link
                href="/#templates"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-soft-gold-dark hover:underline"
              >
                Lihat Semua Tema
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-dark-brown">
                Bantuan &amp; Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-dark-brown-light">
                <li>
                  <a href="#faq" className="transition-colors hover:text-dark-brown">
                    FAQ
                  </a>
                </li>
                <li>
                  <Link href="/terms" className="transition-colors hover:text-dark-brown">
                    Syarat &amp; Ketentuan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="transition-colors hover:text-dark-brown"
                  >
                    Kebijakan Privasi
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="transition-colors hover:text-dark-brown">
                    Admin Login
                  </Link>
                </li>
                <li>
                  <a
                    href={buildAdminWhatsAppUrl(
                      "Halo Admin Eternal Moments, saya ingin konsultasi paket undangan digital."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-dark-brown"
                  >
                    Konsultasi via WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-champagne/70 pt-6 sm:flex-row">
            <p className="text-xs text-dark-brown-muted">
              © {new Date().getFullYear()} Eternal Moments. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-dark-brown-muted">
              <Link href="/terms" className="hover:text-dark-brown">
                Syarat &amp; Ketentuan
              </Link>
              <Link href="/privacy-policy" className="hover:text-dark-brown">
                Kebijakan Privasi
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
