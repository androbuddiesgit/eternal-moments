import type { PlanType, Profile } from "@/types/database";
import { TEMPLATE_REGISTRY } from "@/lib/templates";

export const ADMIN_WHATSAPP_DISPLAY = "0898-7678-564";
export const ADMIN_WHATSAPP_RAW = "628987678564";

export interface CommercialPackage {
  id: string;
  planType: PlanType;
  badge: string;
  name: string;
  tagline: string;
  priceLabel: string;
  billingNote: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaMode: "whatsapp" | "register";
  waMessage: string;
  features: string[];
}

/**
 * Harga yang telah disesuaikan dengan riset pasaran Indonesia & daya beli daerah/kampung:
 * - Paket Mempelai Mandiri (DIY): Rp 49.000 (1 undangan)
 * - Paket VIP Terima Beres (Dibuatkan Admin): Rp 99.000 (paling laris untuk daerah!)
 * - Paket Partner Jasa (Sewa Aplikasi Bulanan): Rp 79.000/bulan (unlimited + White-Label)
 */
export const COMMERCIAL_PACKAGES: CommercialPackage[] = [
  {
    id: "paket-mempelai",
    planType: "personal",
    badge: "Paket 1 · Buat Sendiri",
    name: "Mempelai Mandiri",
    tagline:
      "Cocok untuk calon pengantin yang hemat & ingin mengatur sendiri isi undangannya.",
    priceLabel: "Rp 49.000",
    billingNote: "Sekali bayar · Aktif 6 bulan · Maks 1 undangan",
    ctaLabel: "Daftar & Buat Sendiri",
    ctaMode: "register",
    waMessage:
      "Halo Admin Eternal Moments, saya tertarik aktivasi *Paket Mempelai Mandiri (Rp 49.000)* untuk buat 1 undangan digital sendiri.",
    features: [
      "Akses dashboard mandiri (maksimal 1 undangan)",
      `Bebas pilih ${TEMPLATE_REGISTRY.length} tema eksklusif`,
      "Tamu personal tanpa batas + QR Code & Kirim WA",
      "Galeri foto, Love Story, Musik latar & Amplop Digital",
      "Kelola RSVP real-time & moderasi ucapan doa",
    ],
  },
  {
    id: "paket-vip",
    planType: "vip",
    badge: "Paket 2 · Paling Laris",
    name: "VIP Terima Beres",
    tagline:
      "Tidak mau ribet edit? Cukup kirim foto & data acara via WhatsApp, kami kerjakan sampai siap sebar!",
    priceLabel: "Rp 99.000",
    billingNote: "Sekali bayar · Aktif 12 bulan · Dibuatkan Admin",
    highlighted: true,
    ctaLabel: "Pesan via WhatsApp",
    ctaMode: "whatsapp",
    waMessage:
      "Halo Admin Eternal Moments, saya mau pesan *Paket VIP Terima Beres (Rp 99.000)* — tolong dibuatkan undangan pernikahan digitalnya ya.",
    features: [
      "Dibuatkan penuh oleh Admin dari awal sampai jadi",
      "Gratis bantu input foto, lokasi Maps & musik latar",
      "Gratis revisi data/foto hingga 3x sebelum hari-H",
      "Link undangan siap sebar + akses pantau RSVP & tamu",
      "Prioritas bantuan langsung via WhatsApp",
    ],
  },
  {
    id: "paket-partner",
    planType: "agency",
    badge: "Paket 3 · Sewa Aplikasi",
    name: "Partner Jasa / WO",
    tagline:
      "Serasa punya aplikasi undangan sendiri! Buat undangan klien sepuasnya dengan perpanjangan bulanan.",
    priceLabel: "Rp 79.000",
    billingNote: "Per bulan · Unlimited undangan · White-Label",
    ctaLabel: "Daftar Partner via WA",
    ctaMode: "whatsapp",
    waMessage:
      "Halo Admin Eternal Moments, saya tertarik sewa *Paket Partner Jasa / WO (Rp 79.000/bulan)* untuk buka jasa undangan digital sendiri.",
    features: [
      "Akses dashboard bisnis seperti punya aplikasi sendiri",
      "Buat undangan klien tanpa batas selama langganan aktif",
      "White-Label: ganti footer undangan dengan nama usaha Anda",
      "Jual 1 undangan ke klien sudah langsung balik modal",
      "Perpanjangan fleksibel bulanan & support admin",
    ],
  },
];

export function buildAdminWhatsAppUrl(message: string): string {
  return `https://wa.me/${ADMIN_WHATSAPP_RAW}?text=${encodeURIComponent(message)}`;
}

export function getPlanLabel(profile: Profile | null): string {
  if (!profile) return "Setup Lokal";
  if (profile.role === "super_admin") return "Super Admin";
  switch (profile.plan_type) {
    case "agency":
      return "Paket Partner Jasa";
    case "vip":
      return "Paket VIP Terima Beres";
    case "free":
      return "Trial / Draft";
    case "personal":
    default:
      return "Paket Mempelai Mandiri";
  }
}

export function getRemainingDays(isoDate: string | null | undefined): number | null {
  if (!isoDate) return null;
  const diffMs = new Date(isoDate).getTime() - Date.now();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

/**
 * TRUE when the profile has a set expiry date that is in the past.
 * NULL subscription_ends_at means NO expiry is enforced — this is the
 * grandfathering rule: users activated before the expiry fix (whose expiry
 * is NULL) keep working with no time limit. super_admin is exempt.
 */
export function isPackageExpired(profile: Profile | null): boolean {
  if (!profile || profile.role === "super_admin") return false;
  if (!profile.subscription_ends_at) return false;
  const remaining = getRemainingDays(profile.subscription_ends_at);
  return remaining !== null && remaining < 0;
}

export function evaluateCreationEligibility(
  profile: Profile | null,
  currentInvitationCount: number
): { allowed: boolean; reason?: string; limit: number } {
  if (!profile) {
    return { allowed: true, limit: 1 };
  }

  if (profile.role === "super_admin") {
    return { allowed: true, limit: 999 };
  }

  const plan = profile.plan_type || "personal";
  const limit =
    typeof profile.invitation_limit === "number"
      ? profile.invitation_limit
      : plan === "agency"
      ? 999
      : 1;

  // Expiry is enforced for EVERY plan with a set expiry date (Mempelai,
  // VIP, Partner alike). NULL expiry = no expiry enforced (grandfathered).
  // NOTE: 'free' (Trial) users are NOT blocked here — they may create 1
  // draft; publishing is gated separately (DB trigger + dashboard UI).
  if (isPackageExpired(profile)) {
    return {
      allowed: false,
      limit,
      reason: `Masa aktif ${getPlanLabel(profile)} Anda telah berakhir. Silakan perpanjang via WhatsApp Admin untuk membuat undangan baru.`,
    };
  }

  if (currentInvitationCount >= limit) {
    return {
      allowed: false,
      limit,
      reason: `Kuota akun Anda saat ini maksimal ${limit} undangan (${getPlanLabel(
        profile
      )}). Hubungi Admin via WhatsApp untuk upgrade ke Paket Partner Jasa (unlimited undangan).`,
    };
  }

  return { allowed: true, limit };
}
