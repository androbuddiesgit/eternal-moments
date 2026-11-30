/**
 * Eternal Moments — Template Registry (AUTO-SEED source of truth)
 *
 * Single source of truth for wedding-invitation template metadata.
 *
 * HOW AUTO-SEED WORKS
 * -------------------
 * Previously every new template needed a SQL migration file (see
 * supabase/migrations/0003_seed_templates.sql and 0005_seed_more_templates.sql)
 * that had to be applied manually in Supabase. That is no longer needed:
 *
 * 1. Add the new template's React component (src/components/invitation/templates/).
 * 2. Add ONE entry to TEMPLATE_REGISTRY below (slug, name, subtitle,
 *    description, preview_image_url, accent_color, sort_order, config).
 * 3. Done. The row is written to `public.invitation_templates` automatically:
 *    - `syncTemplates()` (see src/lib/templates-sync.ts) upserts the whole
 *      registry — ON CONFLICT (slug) DO UPDATE, so re-running is safe.
 *    - It runs server-side when an admin opens /dashboard/templates, and
 *      can also be triggered from the "Sync Template" button there, from the
 *      admin API route POST /api/dashboard/admin/templates/sync, or from the
 *      CLI with `npm run sync:templates`.
 *
 * NOTES
 * -----
 * - This file is pure data (type-only import): it is safe to import from
 *   server code, API routes, and the CLI script. Never put secrets here.
 * - A template with a component but no registry entry renders fine
 *   (InvitationRenderer switches on slug) but will NOT appear in the
 *   dashboard template picker until its registry entry exists and a sync runs.
 * - Sync never deletes rows: removing an entry from the registry does not
 *   remove the row from Supabase (deactivate it in the dashboard instead).
 * - Metadata below is copied verbatim from the seed migrations (0003, 0005),
 *   which remain in the repo as the historical record.
 */

import type { TemplateSlug } from "@/types/database";

export interface TemplateDefinition {
  slug: TemplateSlug;
  name: string;
  subtitle: string;
  description: string;
  preview_image_url: string;
  accent_color: string;
  is_active: boolean;
  sort_order: number;
  config: {
    palette: string[];
    style: string;
    highlights?: string[];
  };
}

export const TEMPLATE_REGISTRY: TemplateDefinition[] = [
  {
    slug: "eternal-classic",
    name: "Eternal Classic",
    subtitle: "Ivory & Soft Gold",
    description:
      "Keanggunan klasik bergaya stationery Eropa dengan bingkai lengkung emas halus, segel lilin interaktif, dan tipografi serif editorial.",
    preview_image_url:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#B99A63",
    is_active: true,
    sort_order: 1,
    config: {
      palette: ["#F8F5EF", "#E8D9C5", "#B99A63", "#44382F"],
      style: "classic-editorial",
      highlights: [
        "Wax-Seal Envelope Opening",
        "Arch Portrait Frame & Gold Hairlines",
        "Alternating Serif Love Timeline",
      ],
    },
  },
  {
    slug: "romantic-blossom",
    name: "Romantic Blossom",
    subtitle: "Dusty Rose & Botanical Floral",
    description:
      "Nuansa taman romantis dengan ornamen ilustrasi bunga lembut, sapuan warna dusty rose, dan komposisi editorial yang hangat.",
    preview_image_url:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#C99A9A",
    is_active: true,
    sort_order: 2,
    config: {
      palette: ["#FDF8F7", "#F7ECEC", "#C99A9A", "#44382F"],
      style: "botanical-romantic",
      highlights: [
        "Botanical Petal Veil Opening",
        "Hand-Drawn Floral Wreath Accents",
        "Romantic Storybook Cards & Organic Grid",
      ],
    },
  },
  {
    slug: "modern-minimalist",
    name: "Modern Minimalist",
    subtitle: "Clean White & High-Fashion Editorial",
    description:
      "Estetika majalah mode modern dengan ruang putih lega, garis arsitektural tipis, tipografi kontras tinggi, dan tata letak asimetris.",
    preview_image_url:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#2B221C",
    is_active: true,
    sort_order: 3,
    config: {
      palette: ["#FFFFFF", "#FAFAF8", "#8A8178", "#1A1817"],
      style: "vogue-minimalist",
      highlights: [
        "Split-Curtain Lookbook Opening",
        "High-Fashion Magazine Cover Hero",
        "Swiss Grid Gallery & Architectural Rules",
      ],
    },
  },
  {
    slug: "royal-javanese",
    name: "Royal Javanese",
    subtitle: "Keraton Gold & Adat Jawa",
    description:
      "Kemegahan adat Jawa klasik bernuansa keraton dengan ornamen Gunungan emas, ukiran batik halus, dan atmosfer hangat berwibawa.",
    preview_image_url:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#D4AF37",
    is_active: true,
    sort_order: 4,
    config: {
      palette: ["#1B140E", "#2A1F16", "#D4AF37", "#F5ECD7"],
      style: "keraton-heritage",
      highlights: [
        "Gunungan Wayang Gold Opening",
        "Ukiran Batik & Keraton Velvet Palette",
        "Nuansa Tradisional Berkelas & Sakral",
      ],
    },
  },
  {
    slug: "islamic-emerald",
    name: "Islamic Emerald",
    subtitle: "Islami Modern & Sage Mihrab",
    description:
      "Desain Islami kontemporer yang teduh dengan lengkung Mihrab elegan, pola bintang geometris, sentuhan zamrud lembut dan emas.",
    preview_image_url:
      "https://images.unsplash.com/photo-1634858216175-188c6b2f9ac8?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#1D473C",
    is_active: true,
    sort_order: 5,
    config: {
      palette: ["#14332B", "#F4F8F6", "#C7A562", "#1D473C"],
      style: "islamic-modern",
      highlights: [
        "Kaligrafi Bismillah & Mihrab Arch",
        "Ornamen Bintang Geometris Islami",
        "Palette Zamrud Teduh & Elegan",
      ],
    },
  },
  {
    slug: "botanical-garden",
    name: "Botanical Sage",
    subtitle: "Outdoor Rustic & Olive Linen",
    description:
      "Nuansa taman outdoor yang segar dan intim dengan tekstur linen hangat, ilustrasi daun zaitun, dan aksen terracotta organik.",
    preview_image_url:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#5A6E58",
    is_active: true,
    sort_order: 6,
    config: {
      palette: ["#F6F4EE", "#5A6E58", "#C47D61", "#2E352D"],
      style: "rustic-botanical",
      highlights: [
        "Kartu Linen & Ilustrasi Daun Zaitun",
        "Bingkai Polaroid Rustic Intimate",
        "Cocok untuk Garden & Outdoor Wedding",
      ],
    },
  },
  {
    slug: "sundanese",
    name: "Sundanese Adat",
    subtitle: "Siger Gold & Mega Mendung",
    description:
      "Kemegahan adat Sunda dengan mahkota Siger emas, motif Mega Mendung khas Cirebon, dan nuansa merah marun hangat yang berwibawa.",
    preview_image_url:
      "https://images.unsplash.com/photo-1629200108624-8abe3ef549e8?auto=format&fit=crop&w=1200&h=900&q=80",
    accent_color: "#C9A227",
    is_active: true,
    sort_order: 7,
    config: {
      palette: ["#2E0D0D", "#451515", "#C9A227", "#F7EFE3"],
      style: "sundanese-heritage",
      highlights: [
        "Mahkota Siger Emas",
        "Motif Mega Mendung Khas Cirebon",
        "Nuansa Adat Sunda yang Anggun",
      ],
    },
  },
  {
    slug: "beach-tropical",
    name: "Beach Tropical",
    subtitle: "Ocean Blue & Sandy Shores",
    description:
      "Suasana pantai yang segar dan lapang dengan daun palem, biru laut, dan aksen koral — cocok untuk pernikahan tepi pantai dan Bali.",
    preview_image_url:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#1F5F6B",
    is_active: true,
    sort_order: 8,
    config: {
      palette: ["#F7F1E5", "#FFFFFF", "#1F5F6B", "#23414A"],
      style: "beach-tropical",
      highlights: [
        "Daun Palem & Ombak Pantai",
        "Palet Biru Laut & Pasir Hangat",
        "Nuansa Liburan Tropis yang Ringan",
      ],
    },
  },
  {
    slug: "dark-luxury",
    name: "Dark Luxury",
    subtitle: "Black Tie & Champagne Gold",
    description:
      "Elegansi black-tie dengan latar hitam pekat, garis emas tipis, dan tipografi serif mewah untuk perayaan malam yang berkelas.",
    preview_image_url:
      "https://images.unsplash.com/photo-1696263077745-fe2fc15b94a7?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#C6A15B",
    is_active: true,
    sort_order: 9,
    config: {
      palette: ["#0D0D0F", "#17171B", "#C6A15B", "#F2EDE3"],
      style: "dark-luxury",
      highlights: [
        "Black-Tie Evening Elegance",
        "Garis Emas Tipis & Monogram Berlian",
        "Suasana Malam Mewah & Intim",
      ],
    },
  },
  {
    slug: "boho-rustic",
    name: "Boho Rustic",
    subtitle: "Terracotta & Pampas Grass",
    description:
      "Nuansa bohemian yang bebas dan hangat dengan dreamcatcher, rumput pampas, dan palet terracotta — cocok untuk pernikahan outdoor dan taman.",
    preview_image_url:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#B4663A",
    is_active: true,
    sort_order: 10,
    config: {
      palette: ["#FBF6EE", "#F1E6D6", "#B4663A", "#3E2F23"],
      style: "boho-rustic",
      highlights: [
        "Dreamcatcher & Pampas Grass Opening",
        "Palet Terracotta Hangat di Linen Krem",
        "Nuansa Rustic Bebas & Outdoor",
      ],
    },
  },
  {
    slug: "batak-adat",
    name: "Batak Adat",
    subtitle: "Ulos Merah & Gorga Emas",
    description:
      "Kemegahan adat Batak Toba dengan kain Ulos merah-hitam, ukiran Gorga emas, dan nuansa rumah adat Bolon yang hangat dan berwibawa.",
    preview_image_url:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#8B1E1E",
    is_active: true,
    sort_order: 11,
    config: {
      palette: ["#FBF5EC", "#F3E6D3", "#8B1E1E", "#1A1210"],
      style: "batak-heritage",
      highlights: [
        "Ukiran Gorga Emas & Pita Ulos",
        "Palet Merah Marun, Hitam & Emas",
        "Nuansa Adat Batak Toba yang Berwibawa",
      ],
    },
  },
];

export const TEMPLATE_SLUGS: TemplateSlug[] = TEMPLATE_REGISTRY.map(
  (tpl) => tpl.slug
);
