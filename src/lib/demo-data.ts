import type {
  InvitationTemplate,
  PublicInvitationData,
  TemplateSlug,
} from "@/types/database";

export const TEMPLATE_CATALOG: InvitationTemplate[] = [
  {
    id: "tpl-eternal-classic",
    slug: "eternal-classic",
    name: "Eternal Classic",
    subtitle: "Ivory & Soft Gold",
    description:
      "Keanggunan klasik bergaya stationery Eropa dengan bingkai lengkung emas halus, segel lilin interaktif, dan tipografi serif editorial.",
    preview_image_url:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#B99A63",
    is_active: true,
    config: {
      palette: ["#F8F5EF", "#E8D9C5", "#B99A63", "#44382F"],
      highlights: [
        "Wax-Seal Envelope Opening",
        "Arch Portrait Frame & Gold Hairlines",
        "Alternating Serif Love Timeline",
      ],
    },
    sort_order: 1,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "tpl-romantic-blossom",
    slug: "romantic-blossom",
    name: "Romantic Blossom",
    subtitle: "Dusty Rose & Botanical Floral",
    description:
      "Nuansa taman romantis dengan ornamen ilustrasi bunga lembut, sapuan warna dusty rose, dan komposisi editorial yang hangat.",
    preview_image_url:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#C99A9A",
    is_active: true,
    config: {
      palette: ["#FDF8F7", "#F7ECEC", "#C99A9A", "#44382F"],
      highlights: [
        "Botanical Petal Veil Opening",
        "Hand-Drawn Floral Wreath Accents",
        "Romantic Storybook Cards & Organic Grid",
      ],
    },
    sort_order: 2,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "tpl-modern-minimalist",
    slug: "modern-minimalist",
    name: "Modern Minimalist",
    subtitle: "Clean White & High-Fashion Editorial",
    description:
      "Estetika majalah mode modern dengan ruang putih lega, garis arsitektural tipis, tipografi kontras tinggi, dan tata letak asimetris.",
    preview_image_url:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#2B221C",
    is_active: true,
    config: {
      palette: ["#FFFFFF", "#FAFAF8", "#8A8178", "#1A1817"],
      highlights: [
        "Split-Curtain Lookbook Opening",
        "High-Fashion Magazine Cover Hero",
        "Swiss Grid Gallery & Architectural Rules",
      ],
    },
    sort_order: 3,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "tpl-royal-javanese",
    slug: "royal-javanese",
    name: "Royal Javanese",
    subtitle: "Keraton Gold & Adat Jawa",
    description:
      "Kemegahan adat Jawa klasik bernuansa keraton dengan ornamen Gunungan emas, ukiran batik halus, dan atmosfer hangat berwibawa.",
    preview_image_url:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#D4AF37",
    is_active: true,
    config: {
      palette: ["#1B140E", "#2A1F16", "#D4AF37", "#F5ECD7"],
      highlights: [
        "Gunungan Wayang Gold Opening",
        "Ukiran Batik & Keraton Velvet Palette",
        "Nuansa Tradisional Berkelas & Sakral",
      ],
    },
    sort_order: 4,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "tpl-islamic-emerald",
    slug: "islamic-emerald",
    name: "Islamic Emerald",
    subtitle: "Islami Modern & Sage Mihrab",
    description:
      "Desain Islami kontemporer yang teduh dengan lengkung Mihrab elegan, pola bintang geometris, sentuhan zamrud lembut dan emas.",
    preview_image_url:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#1D473C",
    is_active: true,
    config: {
      palette: ["#14332B", "#F4F8F6", "#C7A562", "#1D473C"],
      highlights: [
        "Kaligrafi Bismillah & Mihrab Arch",
        "Ornamen Bintang Geometris Islami",
        "Palette Zamrud Teduh & Elegan",
      ],
    },
    sort_order: 5,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "tpl-botanical-garden",
    slug: "botanical-garden",
    name: "Botanical Sage",
    subtitle: "Outdoor Rustic & Olive Linen",
    description:
      "Nuansa taman outdoor yang segar dan intim dengan tekstur linen hangat, ilustrasi daun zaitun, dan aksen terracotta organik.",
    preview_image_url:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#5A6E58",
    is_active: true,
    config: {
      palette: ["#F6F4EE", "#5A6E58", "#C47D61", "#2E352D"],
      highlights: [
        "Kartu Linen & Ilustrasi Daun Zaitun",
        "Bingkai Polaroid Rustic Intimate",
        "Cocok untuk Garden & Outdoor Wedding",
      ],
    },
    sort_order: 6,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "tpl-sundanese",
    slug: "sundanese",
    name: "Sundanese Adat",
    subtitle: "Siger Gold & Mega Mendung",
    description:
      "Kemegahan adat Sunda dengan mahkota Siger emas, motif Mega Mendung khas Cirebon, dan nuansa merah marun hangat yang berwibawa.",
    preview_image_url:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#C9A227",
    is_active: true,
    config: {
      palette: ["#2E0D0D", "#451515", "#C9A227", "#F7EFE3"],
      highlights: [
        "Mahkota Siger Emas",
        "Motif Mega Mendung Khas Cirebon",
        "Nuansa Adat Sunda yang Anggun",
      ],
    },
    sort_order: 7,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "tpl-beach-tropical",
    slug: "beach-tropical",
    name: "Beach Tropical",
    subtitle: "Ocean Blue & Sandy Shores",
    description:
      "Suasana pantai yang segar dan lapang dengan daun palem, biru laut, dan aksen koral — cocok untuk pernikahan tepi pantai dan Bali.",
    preview_image_url:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#1F5F6B",
    is_active: true,
    config: {
      palette: ["#F7F1E5", "#FFFFFF", "#1F5F6B", "#23414A"],
      highlights: [
        "Daun Palem & Ombak Pantai",
        "Palet Biru Laut & Pasir Hangat",
        "Nuansa Liburan Tropis yang Ringan",
      ],
    },
    sort_order: 8,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "tpl-dark-luxury",
    slug: "dark-luxury",
    name: "Dark Luxury",
    subtitle: "Black Tie & Champagne Gold",
    description:
      "Elegansi black-tie dengan latar hitam pekat, garis emas tipis, dan tipografi serif mewah untuk perayaan malam yang berkelas.",
    preview_image_url:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#C6A15B",
    is_active: true,
    config: {
      palette: ["#0D0D0F", "#17171B", "#C6A15B", "#F2EDE3"],
      highlights: [
        "Black-Tie Evening Elegance",
        "Garis Emas Tipis & Monogram Berlian",
        "Suasana Malam Mewah & Intim",
      ],
    },
    sort_order: 9,
    created_at: "2026-01-01T00:00:00Z",
  },
];

export function getDemoInvitationData(
  templateSlug: TemplateSlug = "eternal-classic",
  guestName = "Bapak/Ibu/Saudara/i"
): PublicInvitationData {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 42);
  const weddingIso = futureDate.toISOString();
  const weddingDateOnly = weddingIso.split("T")[0];

  const coupleMap: Record<
    TemplateSlug,
    {
      groom: string;
      groomFull: string;
      bride: string;
      brideFull: string;
      hero: string;
      cover: string;
      closing: string;
    }
  > = {
    "eternal-classic": {
      groom: "Andi",
      groomFull: "Andi Pratama Wijaya, S.T.",
      bride: "Sarah",
      brideFull: "Sarah Ayuningtyas Putri, S.Ars.",
      hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
    },
    "romantic-blossom": {
      groom: "Raka",
      groomFull: "Raka Mahendra Kusuma, M.B.A.",
      bride: "Nadia",
      brideFull: "Nadia Larasati Kinanti, S.Psi.",
      hero: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1400&q=85",
    },
    "modern-minimalist": {
      groom: "Darma",
      groomFull: "Darmawan Setiadi, S.Kom.",
      bride: "Elena",
      brideFull: "Elena Clarissa Santoso, M.Des.",
      hero: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=85",
    },
    "royal-javanese": {
      groom: "Bagas",
      groomFull: "R. Bagas Prawira Kusuma, S.H.",
      bride: "Sekar",
      brideFull: "R.A. Sekar Arum Ningrum, S.Pd.",
      hero: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
    },
    "islamic-emerald": {
      groom: "Fajar",
      groomFull: "Muhammad Fajar Ramadhan, S.T.",
      bride: "Aisyah",
      brideFull: "Aisyah Humaira Azzahra, S.Ked.",
      hero: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
    },
    "botanical-garden": {
      groom: "Dimas",
      groomFull: "Dimas Aditya Pratama, S.E.",
      bride: "Klara",
      brideFull: "Klara Melati Putri, S.Sn.",
      hero: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=85",
    },
    sundanese: {
      groom: "Rangga",
      groomFull: "Rangga Gumilang Purnama, S.T.",
      bride: "Kirana",
      brideFull: "Kirana Dewi Lestari, S.E.",
      hero: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=85",
    },
    "beach-tropical": {
      groom: "Bayu",
      groomFull: "Bayu Samudra Wijaya, S.Kel.",
      bride: "Maya",
      brideFull: "Maya Kirana Sari, S.Pi.",
      hero: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=1400&q=85",
    },
    "dark-luxury": {
      groom: "Arka",
      groomFull: "Arka Pradana Mahesa, M.B.A.",
      bride: "Sofia",
      brideFull: "Sofia Amelia Rahmawati, S.E.",
      hero: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=85",
    },
  };

  const c = coupleMap[templateSlug];
  if (!c) {
    throw new Error(`Unknown template slug: ${templateSlug}`);
  }

  const demoIdSuffix: Record<TemplateSlug, string> = {
    "eternal-classic": "1",
    "romantic-blossom": "2",
    "modern-minimalist": "3",
    "royal-javanese": "4",
    "islamic-emerald": "5",
    "botanical-garden": "6",
    sundanese: "7",
    "beach-tropical": "8",
    "dark-luxury": "9",
  };

  return {
    isDemo: true,
    templateSlug,
    invitation: {
      id: `00000000-0000-0000-0000-00000000000${demoIdSuffix[templateSlug]}`,
      owner_id: "demo-owner",
      template_id: `tpl-${templateSlug}`,
      slug: `${c.groom.toLowerCase()}-${c.bride.toLowerCase()}`,
      title: `The Wedding of ${c.groom} & ${c.bride}`,
      status: "published",
      is_active: true,
      wedding_date: weddingIso,
      opening_quote:
        "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
      opening_quote_source: "QS. Ar-Rum : 21",
      closing_message:
        "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.",
      hero_image_url: c.hero,
      cover_image_url: c.cover,
      closing_image_url: c.closing,
      music_url: null,
      music_title: "Clair de Lune — Wedding Piano",
      music_artist: "Eternal Moments Ensemble",
      show_gift_section: true,
      show_rsvp_section: true,
      show_wishes_section: true,
      show_gallery_section: true,
      show_story_section: true,
      meta_title: `The Wedding of ${c.groom} & ${c.bride}`,
      meta_description: `Dengan penuh sukacita kami mengundang Anda merayakan hari bahagia ${c.groomFull} & ${c.brideFull}.`,
      og_image_url: c.hero,
      custom_settings: {},
      view_count: 1284,
      created_at: "2026-01-01T00:00:00Z",
      updated_at: "2026-01-01T00:00:00Z",
    },
    couple: {
      id: "demo-couple",
      invitation_id: "demo",
      groom_name: c.groom,
      groom_full_name: c.groomFull,
      groom_parents: "Putra Pertama dari Bapak Ir. Hendra Wijaya & Ibu Ratna Dewi",
      groom_bio:
        "Seorang arsitek yang percaya bahwa rumah terbaik bukan tentang dinding dan atap, melainkan tentang seseorang yang membuat hati selalu ingin pulang.",
      groom_photo_url:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
      groom_instagram: `@${c.groom.toLowerCase()}pratama`,
      bride_name: c.bride,
      bride_full_name: c.brideFull,
      bride_parents: "Putri Kedua dari Bapak Drs. Bambang Santoso & Ibu Sri Wahyuni",
      bride_bio:
        "Pecinta seni, kopi pagi, dan percakapan panjang yang kini menemukan pasangan terbaik untuk menulis bab-bab kehidupan selanjutnya.",
      bride_photo_url:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
      bride_instagram: `@${c.bride.toLowerCase()}ayuningtyas`,
      created_at: "2026-01-01T00:00:00Z",
      updated_at: "2026-01-01T00:00:00Z",
    },
    events: [
      {
        id: "demo-evt-1",
        invitation_id: "demo",
        event_type: "akad",
        title: "Akad Nikah",
        event_date: weddingDateOnly,
        start_time: "08:30",
        end_time: "10:30",
        timezone: "WIB",
        venue_name: "Glass Pavilion, The Hermitage Menteng",
        venue_address: "Jl. Cilacap No. 1, Menteng, Jakarta Pusat, DKI Jakarta 10310",
        maps_url: "https://maps.google.com/?q=The+Hermitage+Menteng+Jakarta",
        dress_code: "Ivory, Champagne & Earth Tones",
        notes: "Mohon hadir 15 menit sebelum prosesi akad dimulai.",
        sort_order: 1,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "demo-evt-2",
        invitation_id: "demo",
        event_type: "resepsi",
        title: "Resepsi Pernikahan",
        event_date: weddingDateOnly,
        start_time: "18:30",
        end_time: "21:30",
        timezone: "WIB",
        venue_name: "Grand Ballroom, Hotel Dharmawangsa",
        venue_address: "Jl. Brawijaya Raya No. 26, Kebayoran Baru, Jakarta Selatan 12160",
        maps_url: "https://maps.google.com/?q=The+Dharmawangsa+Jakarta",
        dress_code: "Formal Attire / Batik Eksklusif",
        notes: "Tersedia layanan valet gratis di lobi utama.",
        sort_order: 2,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
    ],
    stories: [
      {
        id: "story-1",
        invitation_id: "demo",
        stage_label: "First Meeting",
        title: "Pertemuan di Pameran Arsitektur",
        story_date: "Oktober 2021",
        description:
          "Berawal dari diskusi singkat di depan sebuah instalasi ruang klasik di Jakarta, percakapan lima menit berubah menjadi berjam-jam yang terasa terlalu singkat.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
        sort_order: 1,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "story-2",
        invitation_id: "demo",
        stage_label: "First Date",
        title: "Hujan Sore & Secangkir Kopi",
        story_date: "Desember 2021",
        description:
          "Sore itu hujan turun deras di Kemang. Di balik jendela kafe kecil yang hangat, kami menyadari bahwa kesederhanaan bersama orang yang tepat adalah kemewahan sejati.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
        sort_order: 2,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "story-3",
        invitation_id: "demo",
        stage_label: "Relationship",
        title: "Tumbuh Bersama Dalam Doa",
        story_date: "2022 — 2024",
        description:
          "Melewati berbagai musim kehidupan, proyek impian, dan perjalanan jauh, kami belajar untuk saling mendengar, menguatkan, dan menjadi rumah bagi satu sama lain.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
        sort_order: 3,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "story-4",
        invitation_id: "demo",
        stage_label: "Engagement",
        title: "Satu Janji Di Tepi Senja",
        story_date: "Agustus 2025",
        description:
          "Dikelilingi keluarga tercinta, sebuah cincin sederhana dan niat yang tulus menjadi langkah awal menuju ikatan suci yang selalu kami doakan.",
        photo_url:
          "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80",
        sort_order: 4,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "story-5",
        invitation_id: "demo",
        stage_label: "Wedding Day",
        title: "Selamanya Dimulai Hari Ini",
        story_date: "Hari Bahagia Kami",
        description:
          "Dengan restu orang tua dan kehadiran sahabat terkasih, kami melangkah memasuki babak baru sebagai sepasang suami istri.",
        photo_url: c.hero,
        sort_order: 5,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
    ],
    gallery: [
      {
        id: "gal-1",
        invitation_id: "demo",
        image_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
        caption: "Cahaya pagi yang tenang sebelum janji diucapkan",
        alt_text: "Prewedding editorial portrait",
        aspect_ratio: "portrait",
        sort_order: 1,
        created_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "gal-2",
        invitation_id: "demo",
        image_url:
          "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80",
        caption: "Langkah bersama di taman klasik",
        alt_text: "Garden prewedding walk",
        aspect_ratio: "landscape",
        sort_order: 2,
        created_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "gal-3",
        invitation_id: "demo",
        image_url:
          "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=80",
        caption: "Detail cincin & buket bunga putih",
        alt_text: "Wedding bouquet and rings",
        aspect_ratio: "portrait",
        sort_order: 3,
        created_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "gal-4",
        invitation_id: "demo",
        image_url:
          "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=80",
        caption: "Senyum hangat di penghujung senja",
        alt_text: "Golden hour couple portrait",
        aspect_ratio: "square",
        sort_order: 4,
        created_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "gal-5",
        invitation_id: "demo",
        image_url:
          "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80",
        caption: "Momen sakral yang akan selalu dikenang",
        alt_text: "Ceremony table editorial",
        aspect_ratio: "landscape",
        sort_order: 5,
        created_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "gal-6",
        invitation_id: "demo",
        image_url:
          "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=80",
        caption: "Elegansi dalam kesederhanaan",
        alt_text: "Romantic veil portrait",
        aspect_ratio: "portrait",
        sort_order: 6,
        created_at: "2026-01-01T00:00:00Z",
      },
    ],
    wishes: [
      {
        id: "wish-1",
        invitation_id: "demo",
        guest_id: null,
        sender_name: "Dr. Aditya Nugroho & Keluarga",
        message:
          "Selamat menempuh hidup baru! Semoga pernikahan kalian senantiasa dipenuhi keberkahan, ketenangan, dan cinta yang bertumbuh setiap hari.",
        is_approved: true,
        is_featured: true,
        created_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      },
      {
        id: "wish-2",
        invitation_id: "demo",
        guest_id: null,
        sender_name: "Clarissa Wijaya",
        message:
          "MasyaAllah, indahnya perjalanan kalian berdua! Tidak sabar menyaksikan hari bahagia kalian dan ikut mendoakan yang terbaik.",
        is_approved: true,
        is_featured: false,
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      },
      {
        id: "wish-3",
        invitation_id: "demo",
        guest_id: null,
        sender_name: "Reza & Amanda",
        message:
          "Happy wedding lovebirds! Wishing you a lifetime of gentle mornings, shared laughter, and endless adventures together.",
        is_approved: true,
        is_featured: false,
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      },
    ],
    gifts: [
      {
        id: "gift-1",
        invitation_id: "demo",
        gift_type: "bank",
        provider_name: "Bank Central Asia (BCA)",
        account_number: "8820 4519 3021",
        account_holder: c.groomFull,
        qris_image_url: null,
        shipping_address: null,
        notes: "Cabang Jakarta Menteng",
        is_public: true,
        sort_order: 1,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "gift-2",
        invitation_id: "demo",
        gift_type: "bank",
        provider_name: "Bank Mandiri",
        account_number: "1240 0098 7621 4",
        account_holder: c.brideFull,
        qris_image_url: null,
        shipping_address: null,
        notes: "Cabang Kebayoran Baru",
        is_public: true,
        sort_order: 2,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      {
        id: "gift-3",
        invitation_id: "demo",
        gift_type: "address",
        provider_name: "Pengiriman Kado Fisik",
        account_number: null,
        account_holder: `${c.groom} & ${c.bride}`,
        qris_image_url: null,
        shipping_address:
          "Jl. Kemang Timur Raya No. 18B, Bangka, Mampang Prapatan, Jakarta Selatan 12730",
        notes: "Penerima: Keluarga Besar Mempelai (0812-8890-1234)",
        is_public: true,
        sort_order: 3,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
    ],
    guestContext: {
      guest_id: null,
      display_name: guestName,
      max_guests: 2,
      has_rsvped: false,
      guest_token: null,
    },
  };
}
