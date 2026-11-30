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
      "https://images.unsplash.com/photo-1634858216175-188c6b2f9ac8?auto=format&fit=crop&w=1200&q=80",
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
      "https://images.unsplash.com/photo-1629200108624-8abe3ef549e8?auto=format&fit=crop&w=1200&h=900&q=80",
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
      "https://images.unsplash.com/photo-1696263077745-fe2fc15b94a7?auto=format&fit=crop&w=1200&q=80",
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
  {
    id: "tpl-boho-rustic",
    slug: "boho-rustic",
    name: "Boho Rustic",
    subtitle: "Terracotta & Pampas Grass",
    description:
      "Nuansa bohemian yang bebas dan hangat dengan dreamcatcher, rumput pampas, dan palet terracotta — cocok untuk pernikahan outdoor dan taman.",
    preview_image_url:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#B4663A",
    is_active: true,
    config: {
      palette: ["#FBF6EE", "#F1E6D6", "#B4663A", "#3E2F23"],
      highlights: [
        "Dreamcatcher & Pampas Grass Opening",
        "Palet Terracotta Hangat di Linen Krem",
        "Nuansa Rustic Bebas & Outdoor",
      ],
    },
    sort_order: 10,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "tpl-batak-adat",
    slug: "batak-adat",
    name: "Batak Adat",
    subtitle: "Ulos Merah & Gorga Emas",
    description:
      "Kemegahan adat Batak Toba dengan kain Ulos merah-hitam, ukiran Gorga emas, dan nuansa rumah adat Bolon yang hangat dan berwibawa.",
    preview_image_url:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    accent_color: "#8B1E1E",
    is_active: true,
    config: {
      palette: ["#FBF5EC", "#F3E6D3", "#8B1E1E", "#1A1210"],
      highlights: [
        "Ukiran Gorga Emas & Pita Ulos",
        "Palet Merah Marun, Hitam & Emas",
        "Nuansa Adat Batak Toba yang Berwibawa",
      ],
    },
    sort_order: 11,
    created_at: "2026-01-01T00:00:00Z",
  },
];
/**
 * Per-template demo overrides — distinct date, venues, love-story beats,
 * wishes, parents and bios for every template. Royal Javanese keeps the
 * Bagas & Sekar couple names/theming from coupleMap.
 */
interface DemoTemplateOverrides {
  dateOffsetDays: number;
  groomParents: string;
  groomBio: string;
  groomInstagram: string;
  brideParents: string;
  brideBio: string;
  brideInstagram: string;
  akad: {
    venue_name: string;
    venue_address: string;
    maps_url: string;
    dress_code: string;
  };
  resepsi: {
    venue_name: string;
    venue_address: string;
    maps_url: string;
    dress_code: string;
  };
  stories: {
    stage_label: string;
    title: string;
    story_date: string;
    description: string;
    photo_url: string;
  }[];
  wishes: { sender_name: string; message: string; minutesAgo: number }[];
}

const TEMPLATE_OVERRIDES: Record<TemplateSlug, DemoTemplateOverrides> = {
  "eternal-classic": {
    dateOffsetDays: 35,
    groomParents: "Putra Pertama dari Bapak Ir. Hendra Wijaya & Ibu Ratna Dewi",
    groomBio:
      "Seorang arsitek yang percaya bahwa rumah terbaik bukan tentang dinding dan atap, melainkan tentang seseorang yang membuat hati selalu ingin pulang.",
    groomInstagram: "@andipratama",
    brideParents: "Putri Kedua dari Bapak Drs. Bambang Santoso & Ibu Sri Wahyuni",
    brideBio:
      "Pecinta seni, kopi pagi, dan percakapan panjang yang kini menemukan pasangan terbaik untuk menulis bab-bab kehidupan selanjutnya.",
    brideInstagram: "@sarahayuningtyas",
    akad: {
      venue_name: "Glass Pavilion, The Hermitage Menteng",
      venue_address: "Jl. Cilacap No. 1, Menteng, Jakarta Pusat, DKI Jakarta 10310",
      maps_url: "https://maps.google.com/?q=The+Hermitage+Menteng+Jakarta",
      dress_code: "Ivory, Champagne & Earth Tones",
    },
    resepsi: {
      venue_name: "Grand Ballroom, Hotel Dharmawangsa",
      venue_address: "Jl. Brawijaya Raya No. 26, Kebayoran Baru, Jakarta Selatan 12160",
      maps_url: "https://maps.google.com/?q=The+Dharmawangsa+Jakarta",
      dress_code: "Formal Attire / Batik Eksklusif",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Pertemuan di Pameran Arsitektur",
        story_date: "Oktober 2021",
        description:
          "Berawal dari diskusi singkat di depan sebuah instalasi ruang klasik di Jakarta, percakapan lima menit berubah menjadi berjam-jam yang terasa terlalu singkat.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "First Date",
        title: "Hujan Sore & Secangkir Kopi",
        story_date: "Desember 2021",
        description:
          "Sore itu hujan turun deras di Kemang. Di balik jendela kafe kecil yang hangat, kami menyadari bahwa kesederhanaan bersama orang yang tepat adalah kemewahan sejati.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Relationship",
        title: "Tumbuh Bersama Dalam Doa",
        story_date: "2022 — 2024",
        description:
          "Melewati berbagai musim kehidupan, proyek impian, dan perjalanan jauh, kami belajar untuk saling mendengar, menguatkan, dan menjadi rumah bagi satu sama lain.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Engagement",
        title: "Satu Janji Di Tepi Senja",
        story_date: "Agustus 2025",
        description:
          "Dikelilingi keluarga tercinta, sebuah cincin sederhana dan niat yang tulus menjadi langkah awal menuju ikatan suci yang selalu kami doakan.",
        photo_url:
          "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Selamanya Dimulai Hari Ini",
        story_date: "Hari Bahagia Kami",
        description:
          "Dengan restu orang tua dan kehadiran sahabat terkasih, kami melangkah memasuki babak baru sebagai sepasang suami istri.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Dr. Aditya Nugroho & Keluarga",
        message:
          "Selamat menempuh hidup baru! Semoga pernikahan kalian senantiasa dipenuhi keberkahan, ketenangan, dan cinta yang bertumbuh setiap hari.",
        minutesAgo: 25,
      },
      {
        sender_name: "Clarissa Wijaya",
        message:
          "MasyaAllah, indahnya perjalanan kalian berdua! Tidak sabar menyaksikan hari bahagia kalian dan ikut mendoakan yang terbaik.",
        minutesAgo: 90,
      },
      {
        sender_name: "Reza & Amanda",
        message:
          "Happy wedding lovebirds! Wishing you a lifetime of gentle mornings, shared laughter, and endless adventures together.",
        minutesAgo: 180,
      },
    ],
  },
  "romantic-blossom": {
    dateOffsetDays: 42,
    groomParents: "Putra Kedua dari Bapak H. Mahendra Kusuma & Ibu Lestari Handayani",
    groomBio:
      "Seorang florist dan perancang taman yang percaya cinta tumbuh seperti bunga — disiram doa, dirawat dengan sabar, dan mekar pada waktunya.",
    groomInstagram: "@rakamahendra",
    brideParents: "Putri Pertama dari Bapak Ir. Bambang Kinanti & Ibu Dewi Larasati",
    brideBio:
      "Psikolog anak yang menemukan ketenangan di antara kelopak mawar dan tawa orang yang dicintainya.",
    brideInstagram: "@nadialarasati",
    akad: {
      venue_name: "Plataran Menteng — Taman Bunga",
      venue_address: "Jl. H.O.S. Cokroaminoto No. 42, Menteng, Jakarta Pusat 10310",
      maps_url: "https://maps.google.com/?q=Plataran+Menteng+Jakarta",
      dress_code: "Dusty Rose, Blush & Sage Green",
    },
    resepsi: {
      venue_name: "Grand Ballroom, Hotel Mulia Senayan",
      venue_address: "Jl. Asia Afrika, Senayan, Jakarta Selatan 10270",
      maps_url: "https://maps.google.com/?q=Hotel+Mulia+Senayan+Jakarta",
      dress_code: "Formal Attire / Floral Pastel",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Hujan Kelopak di Festival Bunga",
        story_date: "Maret 2021",
        description:
          "Di tengah festival bunga di Bogor, Raka tanpa sengaja menabrak stan Nadia — dan kelopak mawar yang berjatuhan menjadi saksi awal semuanya.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "First Date",
        title: "Piknik di Bawah Pohon Sakura",
        story_date: "Mei 2021",
        description:
          "Selembar tikar, dua cangkir teh melati, dan percakapan yang tak kunjung habis hingga matahari terbenam.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Relationship",
        title: "Merawat Taman, Merawat Cinta",
        story_date: "2022 — 2024",
        description:
          "Dari merancang taman kota bersama hingga melewati musim hujan dan kemarau, kami belajar bahwa cinta — seperti bunga — butuh dirawat setiap hari.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Selamanya Bermekaran",
        story_date: "Hari Bahagia Kami",
        description:
          "Dengan restu keluarga dan harum bunga di sekeliling kami, kami melangkah menjadi suami istri.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Tania & Bagas Prasetyo",
        message:
          "Selamat Raka & Nadia! Semoga rumah tangga kalian mekar seperti taman bunga — indah, harum, dan selalu bertumbuh.",
        minutesAgo: 40,
      },
      {
        sender_name: "Maya Kusuma",
        message:
          "Dua insan yang dipertemukan di taman, dipersatukan dalam doa. Bahagia selalu!",
        minutesAgo: 120,
      },
      {
        sender_name: "Keluarga Besar Kinanti",
        message:
          "Turut berbahagia! Semoga sakinah, mawaddah, warahmah hingga ke Jannah-Nya.",
        minutesAgo: 240,
      },
    ],
  },
  "modern-minimalist": {
    dateOffsetDays: 49,
    groomParents: "Putra Tunggal dari Bapak Setiadi Nugroho & Ibu Maya Anggraini",
    groomBio:
      "Desainer grafis yang hidup dalam garis bersih dan ruang kosong — sampai Elena mengisi keduanya dengan warna.",
    groomInstagram: "@darmawansetiadi",
    brideParents: "Putri Pertama dari Bapak Hendra Santoso & Ibu Clarissa Hartono",
    brideBio:
      "Arsitek interior yang merancang ruang untuk orang lain, dan akhirnya menemukan rumahnya sendiri.",
    brideInstagram: "@elenaclarissa",
    akad: {
      venue_name: "The Glass Pavilion, Fairmont Jakarta",
      venue_address: "Jl. Asia Afrika No. 8, Gelora, Jakarta Selatan 10270",
      maps_url: "https://maps.google.com/?q=Fairmont+Jakarta",
      dress_code: "Monochrome Black & White",
    },
    resepsi: {
      venue_name: "The Ballroom, The Ritz-Carlton Pacific Place",
      venue_address: "Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan 12190",
      maps_url: "https://maps.google.com/?q=Ritz-Carlton+Pacific+Place+Jakarta",
      dress_code: "Black Tie / Minimal Elegan",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Dua Kursi di Galeri Seni",
        story_date: "Februari 2022",
        description:
          "Di sebuah pameran foto hitam-putih, Darma dan Elena memperebutkan kursi terakhir di depan karya yang sama — dan tak satu pun mengalah sampai pameran usai.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "First Date",
        title: "Kopi Hitam & Sketsa Pertama",
        story_date: "April 2022",
        description:
          "Elena menggambar Darma di atas kertas serbet. Darma menyimpannya sampai hari ini — kusut, tapi tak ternilai.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Relationship",
        title: "Ruang Kosong yang Terisi",
        story_date: "2022 — 2024",
        description:
          "Dari studio sempit hingga apartemen pertama, kami belajar bahwa rumah bukan soal luas — melainkan siapa yang pulang ke sana.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Satu Garis Lurus Menuju Selamanya",
        story_date: "Hari Bahagia Kami",
        description:
          "Tanpa ornamen berlebih, hanya janji yang jelas: selamanya, bersama.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Reno Aditya",
        message:
          "Selamat Darma & Elena! Pernikahan sebersih desain kalian — tanpa ornamen berlebih, tapi penuh makna.",
        minutesAgo: 55,
      },
      {
        sender_name: "Sinta Maharani",
        message: "Elegan, tenang, dan tulus. Semoga selamanya seperti itu.",
        minutesAgo: 150,
      },
      {
        sender_name: "Andra & Livia",
        message: "Wishing you a lifetime of clean lines and full hearts.",
        minutesAgo: 320,
      },
    ],
  },
  "royal-javanese": {
    dateOffsetDays: 56,
    groomParents: "Putra Pertama dari Bapak R. Haryo Prawira Kusuma & Ibu R.A. Ayu Ningrum",
    groomBio:
      "Pengacara muda keturunan keraton yang menjaga adat dan tata krama sebagai jalan hidup, bukan sekadar tradisi.",
    groomInstagram: "@bagasprawira",
    brideParents: "Putri Pertama dari Bapak R. Bambang Arum Ningrat & Ibu R.A. Dewi Sekarwati",
    brideBio:
      "Guru seni budaya yang melestarikan tari klasik Jawa dan menemukan pasangan seirama dalam setiap gerak.",
    brideInstagram: "@sekararum",
    akad: {
      venue_name: "Pendopo Agung, Royal Ambarrukmo Yogyakarta",
      venue_address: "Jl. Laksda Adisucipto No. 81, Sleman, Yogyakarta 55581",
      maps_url: "https://maps.google.com/?q=Royal+Ambarrukmo+Yogyakarta",
      dress_code: "Batik & Kebaya Tradisional",
    },
    resepsi: {
      venue_name: "The Royal Ballroom, The Alana Yogyakarta",
      venue_address: "Jl. Palagan Tentara Pelajar Km. 7, Sleman, Yogyakarta 55581",
      maps_url: "https://maps.google.com/?q=The+Alana+Yogyakarta",
      dress_code: "Batik Eksklusif / Beskap Jawa",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Bertemu di Pendopo Keraton",
        story_date: "Januari 2021",
        description:
          "Dalam sebuah pentas wayang di pendopo, Bagas yang duduk di barisan gamelan pertama kali melihat Sekar menari — dan sejak itu irama hidupnya berubah.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "First Date",
        title: "Sinau Gamelan Berdua",
        story_date: "Maret 2021",
        description:
          "Sekar mengajari Bagas menabuh saron; Bagas mengajari Sekar tertawa. Keduanya sama-sama gagal, dan sama-sama bahagia.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Relationship",
        title: "Adat yang Menyatukan",
        story_date: "2021 — 2024",
        description:
          "Melewati prosesi demi prosesi, kami belajar bahwa cinta dalam adat Jawa bukan sekadar rasa — melainkan laku dan tata krama.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Engagement",
        title: "Seserahan & Lamaran Adat",
        story_date: "September 2025",
        description:
          "Dengan membawa seserahan dan restu kedua keluarga besar, Bagas meminang Sekar di hadapan para sesepuh.",
        photo_url:
          "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Midodareni Menuju Selamanya",
        story_date: "Hari Bahagia Kami",
        description:
          "Dengan busana adat dan doa para leluhur, kami melangkah memasuki kehidupan baru sebagai suami istri.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Keluarga Besar Prawira",
        message:
          "Sugeng rawuh ing pawiwahan! Mugi-mugi tansah pinaringan berkah lan ayem tentrem.",
        minutesAgo: 30,
      },
      {
        sender_name: "Nyi Mas Ayu Lestari",
        message:
          "Selamat Bagas & Sekar! Semoga menjadi keluarga yang menjunjung adat dan penuh berkah.",
        minutesAgo: 110,
      },
      {
        sender_name: "Dimas Anggara",
        message:
          "Rahayu! Semoga langgeng sampai kakek-nenek, seperti gamelan yang tak pernah berhenti berbunyi.",
        minutesAgo: 200,
      },
    ],
  },
  "islamic-emerald": {
    dateOffsetDays: 63,
    groomParents: "Putra Kedua dari Bapak H. Ramadhan Saputra & Ibu Hj. Siti Maryam",
    groomBio:
      "Insinyur yang meyakini pernikahan adalah separuh agama — dan separuh lainnya dijalani dengan sabar serta syukur.",
    groomInstagram: "@fajarramadhan",
    brideParents: "Putri Pertama dari Bapak H. Mahmud Azzahra & Ibu Hj. Humaira Zahra",
    brideBio:
      "Dokter muda yang merawat dengan hati, dan kini menemukan seseorang yang merawat hatinya.",
    brideInstagram: "@aisyahhumaira",
    akad: {
      venue_name: "Masjid Agung Al-Azhar",
      venue_address: "Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan 12180",
      maps_url: "https://maps.google.com/?q=Masjid+Agung+Al-Azhar+Jakarta",
      dress_code: "Busana Muslim Formal & Sopan",
    },
    resepsi: {
      venue_name: "Emerald Ballroom, Hotel Sahid Jaya",
      venue_address: "Jl. Jend. Sudirman No. 86, Jakarta Pusat 10220",
      maps_url: "https://maps.google.com/?q=Hotel+Sahid+Jaya+Jakarta",
      dress_code: "Busana Muslim Elegan",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Ta'aruf di Majelis Ilmu",
        story_date: "Juni 2021",
        description:
          "Di sebuah kajian Ahad pagi, Fajar pertama kali mendengar Aisyah bertanya — dan sejak itu ia berdoa agar dipertemukan kembali.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Silaturahmi",
        title: "Kunjungan Keluarga Pertama",
        story_date: "Agustus 2021",
        description:
          "Dengan niat yang lurus, kedua keluarga dipertemukan. Teh hangat, kurma, dan percakapan yang penuh keberkahan.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Engagement",
        title: "Khitbah dengan Penuh Syukur",
        story_date: "Juli 2025",
        description:
          "Fajar meminang Aisyah di hadapan keluarga, dengan mahar sederhana dan niat ibadah — disambut dengan doa dan air mata syukur.",
        photo_url:
          "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Akad yang Diberkahi",
        story_date: "Hari Bahagia Kami",
        description:
          "Dengan menyebut nama Allah, dua hati dipersatukan dalam ikatan suci.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Ust. Ahmad Fauzi",
        message:
          "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Selamat Fajar & Aisyah!",
        minutesAgo: 35,
      },
      {
        sender_name: "Keluarga Besar Ramadhan",
        message: "Semoga menjadi keluarga sakinah, mawaddah, warahmah. Aamiin.",
        minutesAgo: 100,
      },
      {
        sender_name: "Nadia Rahma",
        message: "MasyaAllah tabarakallah! Semoga Allah memberkahi langkah kalian berdua.",
        minutesAgo: 260,
      },
    ],
  },
  "botanical-garden": {
    dateOffsetDays: 70,
    groomParents: "Putra Pertama dari Bapak Aditya Pratama & Ibu Melati Sari",
    groomBio:
      "Pengusaha kebun dan pecinta alam yang percaya cinta terbaik tumbuh perlahan seperti pohon zaitun.",
    groomInstagram: "@dimasaditya",
    brideParents: "Putri Pertama dari Bapak Hendra Putri & Ibu Ratna Melati",
    brideBio:
      "Seniman keramik yang membentuk tanah menjadi karya — dan menemukan seseorang yang membentuk harinya menjadi doa.",
    brideInstagram: "@klaramelati",
    akad: {
      venue_name: "Taman Teijsmann, Kebun Raya Bogor",
      venue_address: "Jl. Ir. H. Juanda No. 13, Bogor 16122",
      maps_url: "https://maps.google.com/?q=Kebun+Raya+Bogor",
      dress_code: "Earth Tones & Linen",
    },
    resepsi: {
      venue_name: "The Botanica Ballroom, Novotel Bogor Golf Resort",
      venue_address: "Jl. Golf Estate Bogor Raya, Bogor 16163",
      maps_url: "https://maps.google.com/?q=Novotel+Bogor+Golf+Resort",
      dress_code: "Garden Party Formal",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Tersesat di Kebun Raya",
        story_date: "April 2021",
        description:
          "Dimas yang tersesat mencari pintu keluar malah menemukan Klara sedang melukis anggrek — dan ia tak pernah benar-benar ingin keluar.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "First Date",
        title: "Piknik di Bawah Pohon Zaitun",
        story_date: "Juni 2021",
        description:
          "Roti, keju, dan buku puisi. Klara membaca keras-keras; Dimas mendengarkan seperti itulah suara rumah.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Relationship",
        title: "Menanam Bersama",
        story_date: "2021 — 2024",
        description:
          "Dari bibit kecil di pot plastik hingga kebun di halaman belakang, kami belajar bahwa hal baik butuh waktu — dan cinta butuh dirawat.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Mekar di Hari Bahagia",
        story_date: "Hari Bahagia Kami",
        description:
          "Di tengah taman yang kami rawat bersama, kami mengucap janji di hadapan keluarga dan bunga-bunga.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Raka Wijaya",
        message:
          "Selamat Dimas & Klara! Semoga cinta kalian tumbuh seperti kebun — dirawat setiap hari, dipanen selamanya.",
        minutesAgo: 50,
      },
      {
        sender_name: "Laras Putri",
        message: "Indah sekali perjalanan kalian! Semoga selalu sejuk seperti pagi di taman.",
        minutesAgo: 130,
      },
      {
        sender_name: "The Garden Club",
        message: "Two green thumbs, one shared garden. Happy ever after!",
        minutesAgo: 280,
      },
    ],
  },
  sundanese: {
    dateOffsetDays: 77,
    groomParents: "Putra Pertama dari Bapak Gumilang Purnama & Ibu Dewi Sartika",
    groomBio:
      "Arsitek muda dari Bandung yang mencintai budaya Sunda dan ingin membangun rumah tangga sehangat saung keluarga.",
    groomInstagram: "@ranggagumilang",
    brideParents: "Putri Kedua dari Bapak H. Dedi Lestari & Ibu Hj. Sari Dewi",
    brideBio:
      "Wirausahawati kuliner Sunda yang percaya resep terbaik dalam hidup adalah kesabaran dan rasa syukur.",
    brideInstagram: "@kiranadewi",
    akad: {
      venue_name: "Gedung Serbaguna Pusdai",
      venue_address: "Jl. Diponegoro No. 63, Bandung 40115",
      maps_url: "https://maps.google.com/?q=Pusdai+Bandung",
      dress_code: "Kebaya Sunda & Batik Mega Mendung",
    },
    resepsi: {
      venue_name: "Grand Ballroom, The Trans Luxury Hotel Bandung",
      venue_address: "Jl. Gatot Subroto No. 289, Bandung 40286",
      maps_url: "https://maps.google.com/?q=The+Trans+Luxury+Hotel+Bandung",
      dress_code: "Formal / Batik Sunda",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Bertemu di Saung Bambu",
        story_date: "Maret 2021",
        description:
          "Dalam sebuah acara liwetan keluarga, Rangga yang bertugas membakar sate pertama kali berkenalan dengan Kirana — dan sejak itu apinya tak pernah padam.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "First Date",
        title: "Ngaliwet & Jalan Sore",
        story_date: "Mei 2021",
        description:
          "Sepiring nasi liwet, ikan asin, dan obrolan panjang di tepi sawah — sederhana, tapi tak terlupakan.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Relationship",
        title: "Sabilulungan dalam Suka Duka",
        story_date: "2021 — 2024",
        description:
          "Sabilulungan — gotong royong dalam suka dan duka — menjadi pegangan kami melewati setiap musim.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Engagement",
        title: "Seserahan Adat Sunda",
        story_date: "Oktober 2025",
        description:
          "Dengan nampan seserahan dan iring-iringan keluarga, Rangga meminang Kirana secara adat Sunda.",
        photo_url:
          "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Siger Emas & Janji Suci",
        story_date: "Hari Bahagia Kami",
        description:
          "Dengan mahkota Siger dan doa restu keluarga besar, kami melangkah menjadi suami istri.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Keluarga Besar Gumilang",
        message: "Wilujeng! Mugia janten kulawarga anu bagja tur pinuh ku berkah.",
        minutesAgo: 45,
      },
      {
        sender_name: "Teh Sari Purnama",
        message:
          "Selamat Rangga & Kirana! Semoga seperti liwet — sederhana, hangat, dan selalu dirindukan.",
        minutesAgo: 160,
      },
      {
        sender_name: "Kang Dedi Supriadi",
        message: "Hatur nuhun tos ngundang! Mugia lancar dugi ka dinten H.",
        minutesAgo: 360,
      },
    ],
  },
  "beach-tropical": {
    dateOffsetDays: 84,
    groomParents: "Putra Pertama dari Bapak I Made Wijaya & Ibu Ni Ayu Samudra",
    groomBio:
      "Ahli kelautan yang menghabiskan hidup di antara ombak, dan akhirnya menemukan pelabuhan hatinya.",
    groomInstagram: "@bayusamudra",
    brideParents: "Putri Kedua dari Bapak I Made Sari & Ibu Ni Luh Kirana",
    brideBio:
      "Peneliti biota laut yang jatuh cinta pada senja di pantai yang sama, berkali-kali.",
    brideInstagram: "@mayakirana",
    akad: {
      venue_name: "Cliff Garden, Pantai Melasti Ungasan",
      venue_address: "Jl. Melasti, Ungasan, Badung, Bali 80361",
      maps_url: "https://maps.google.com/?q=Pantai+Melasti+Ungasan+Bali",
      dress_code: "Tropical Smart Casual — Linen & Pastel",
    },
    resepsi: {
      venue_name: "The Cliff Ballroom, AYANA Resort Bali",
      venue_address: "Jl. Karang Mas Sejahtera, Jimbaran, Badung, Bali 80364",
      maps_url: "https://maps.google.com/?q=AYANA+Resort+Bali",
      dress_code: "Resort Formal / Tropical Elegan",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Ombak Pertama di Uluwatu",
        story_date: "Juli 2021",
        description:
          "Bayu yang sedang mengajar selancar tanpa sengaja menjatuhkan Maya ke ombak — dan sejak itu ia berjanji tak akan pernah menjatuhkannya lagi.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "First Date",
        title: "Senja di Jimbaran",
        story_date: "September 2021",
        description:
          "Ikan bakar, kelapa muda, dan matahari yang tenggelam perlahan — Maya bilang itu senja terindah, Bayu bilang itu karena ia di sana.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Relationship",
        title: "Dua Tahun, Tiga Pulau",
        story_date: "2021 — 2024",
        description:
          "Dari Lombok hingga Raja Ampat, kami mengoleksi senja dan badai bersama — dan belajar bahwa rumah bisa berpindah, asal bersama.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Janji di Tepi Samudra",
        story_date: "Hari Bahagia Kami",
        description:
          "Dengan debur ombak sebagai saksi, kami mengucap janji di hadapan keluarga dan laut yang tak bertepi.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Made Suastika",
        message:
          "Selamat Bayu & Maya! Semoga cinta kalian seluas samudra dan setenang senja di Bali.",
        minutesAgo: 60,
      },
      {
        sender_name: "Putu Ayu Lestari",
        message: "Om Swastiastu! Turut berbahagia, semoga langgeng dan penuh berkah.",
        minutesAgo: 140,
      },
      {
        sender_name: "Surfer's Circle",
        message: "You caught the best wave of all — each other. Congratulations!",
        minutesAgo: 300,
      },
    ],
  },
  "dark-luxury": {
    dateOffsetDays: 91,
    groomParents: "Putra Tunggal dari Bapak Pradana Mahesa & Ibu Amelia Hartono",
    groomBio:
      "Bankir investasi yang terbiasa dengan angka, dan akhirnya menemukan satu hal yang tak ternilai: Sofia.",
    groomInstagram: "@arkapradana",
    brideParents: "Putri Pertama dari Bapak H. Rahmawati Yusuf & Ibu Hj. Amelia Zahra",
    brideBio:
      "Konsultan bisnis yang merancang strategi untuk perusahaan besar, dan kini merancang hidup baru dengan Arka.",
    brideInstagram: "@sofiaamelia",
    akad: {
      venue_name: "The Private Chapel, The St. Regis Jakarta",
      venue_address: "Jl. H.R. Rasuna Said Kav. B10, Jakarta Selatan 12910",
      maps_url: "https://maps.google.com/?q=The+St.+Regis+Jakarta",
      dress_code: "Black Tie — Hitam & Emas",
    },
    resepsi: {
      venue_name: "Black Orchid Ballroom, The Langham Jakarta",
      venue_address: "Jl. Jend. Sudirman Kav. 2, Jakarta Pusat 10220",
      maps_url: "https://maps.google.com/?q=The+Langham+Jakarta",
      dress_code: "Black Tie / Evening Gown",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Gala Dinner & Satu Meja",
        story_date: "November 2021",
        description:
          "Di sebuah gala amal, Arka dan Sofia ditempatkan di meja yang sama — dan percakapan tentang anggur berubah menjadi percakapan tentang hidup.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "First Date",
        title: "Opera & Makan Malam Tengah Malam",
        story_date: "Januari 2022",
        description:
          "Setelah pertunjukan opera, Sofia mengajak Arka makan di warung kaki lima. Arka terkejut — lalu jatuh cinta.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Relationship",
        title: "Antara Boardroom dan Bandara",
        story_date: "2022 — 2024",
        description:
          "Dari rapat direksi hingga penerbangan tengah malam, kami belajar bahwa kemewahan sejati adalah seseorang yang menunggu di rumah.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Malam Paling Berharga",
        story_date: "Hari Bahagia Kami",
        description:
          "Di bawah cahaya lilin dan emas, kami mengucap janji — malam ini, dan setiap malam setelahnya.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Alexandra Hartono",
        message:
          "Selamat Arka & Sofia! Sebuah perayaan yang seanggun kalian berdua — selamat menempuh hidup baru.",
        minutesAgo: 20,
      },
      {
        sender_name: "Jonathan Wijaya",
        message: "To Arka & Sofia — may your life together be as golden as tonight.",
        minutesAgo: 80,
      },
      {
        sender_name: "Keluarga Besar Mahesa",
        message: "Dengan penuh syukur kami menyambut anggota keluarga baru. Selamat!",
        minutesAgo: 220,
      },
    ],
  },
  "boho-rustic": {
    dateOffsetDays: 98,
    groomParents: "Putra Kedua dari Bapak Adi Prasetyo & Ibu Ratna Wulandari",
    groomBio:
      "Fotografer alam bebas yang mengoleksi senja dari berbagai penjuru dunia, dan akhirnya menemukan cahaya terbaiknya di rumah.",
    groomInstagram: "@bimaditya",
    brideParents: "Putri Pertama dari Bapak H. Kirana Saputra & Ibu Hj. Ayu Lestari",
    brideBio:
      "Perancang busana bohemian yang menjahit kebebasan ke dalam setiap karyanya, dan menemukan pasangan untuk menari seumur hidup.",
    brideInstagram: "@aylakirana",
    akad: {
      venue_name: "Amphitheater Garden, The Lodge Maribaya",
      venue_address: "Jl. Maribaya No. 149/252, Lembang, Bandung Barat 40391",
      maps_url: "https://maps.google.com/?q=The+Lodge+Maribaya+Lembang",
      dress_code: "Earth Tones, Linen & Bohemian Chic",
    },
    resepsi: {
      venue_name: "The Barn Ballroom, Mason Pine Hotel",
      venue_address: "Jl. Raya Cisarua KM 77, Puncak, Bogor 16750",
      maps_url: "https://maps.google.com/?q=Mason+Pine+Hotel+Bandung",
      dress_code: "Rustic Formal / Bohemian Elegan",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Bertemu di Festival Musik Senja",
        story_date: "Oktober 2021",
        description:
          "Di antara denting gitar akustik dan lampu-lampu gantung, Bima yang sedang memotret panggung pertama kali melihat Ayla menari tanpa beban — dan lensa kameranya tak pernah berpaling.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "First Date",
        title: "Piknik & Lukisan di Bukit",
        story_date: "Desember 2021",
        description:
          "Selembar tikar anyaman, buah-buahan, dan cat air. Ayla melukis langit sore; Bima memotretnya melukis — keduanya sama-sama jatuh cinta pada momen itu.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Relationship",
        title: "Dua Tahun, Seribu Perjalanan",
        story_date: "2022 — 2024",
        description:
          "Dari pantai tersembunyi hingga desa pegunungan, kami mengoleksi cerita di jalan — dan belajar bahwa kebebasan terasa paling indah saat dibagi berdua.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Janji di Bawah Langit Terbuka",
        story_date: "Hari Bahagia Kami",
        description:
          "Di tengah taman dan rumput pampas, dengan doa keluarga dan sahabat, kami mengucap janji — bebas, tulus, dan selamanya.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Nadia & Rizky Pratama",
        message:
          "Selamat Bima & Ayla! Semoga cinta kalian tetap sebebas angin dan sehangat senja — hari ini dan selamanya.",
        minutesAgo: 65,
      },
      {
        sender_name: "Keluarga Besar Prasetyo",
        message: "Turut berbahagia! Semoga menjadi keluarga yang penuh tawa, petualangan, dan berkah.",
        minutesAgo: 170,
      },
      {
        sender_name: "The Wanderers",
        message: "Two free souls, one beautiful journey. Happy wedding, lovebirds!",
        minutesAgo: 290,
      },
    ],
  },
  "batak-adat": {
    dateOffsetDays: 105,
    groomParents: "Putra Kedua dari Bapak Drs. Mangara Simanjuntak & Ibu Tiurma br. Sitorus",
    groomBio:
      "Pengusaha kopi asal Balige yang merantau ke Medan, dan akhirnya menemukan tempat pulang terbaiknya di samping Marta.",
    groomInstagram: "@josuasimanjuntak",
    brideParents: "Putri Pertama dari Bapak Ir. Hotman Sihombing & Ibu Rosma br. Nababan",
    brideBio:
      "Guru dan penenun Ulos yang menjaga warisan leluhur, dan menemukan pasangan untuk menari Tortor seumur hidup.",
    brideInstagram: "@martasihombing",
    akad: {
      venue_name: "Gereja HKBP Sudirman, Medan",
      venue_address: "Jl. Jend. Sudirman No. 23, Medan 20152",
      maps_url: "https://maps.google.com/?q=HKBP+Sudirman+Medan",
      dress_code: "Ulos / Adat Batak",
    },
    resepsi: {
      venue_name: "Santika Premiere Dyandra Hotel & Convention",
      venue_address: "Jl. Kapten Maulana Lubis No. 8, Medan 20112",
      maps_url: "https://maps.google.com/?q=Santika+Premiere+Dyandra+Medan",
      dress_code: "Formal / Ulos",
    },
    stories: [
      {
        stage_label: "First Meeting",
        title: "Bertemu di Pesta Adat Balige",
        story_date: "Maret 2021",
        description:
          "Di tengah alunan gondang dan aroma kopi dari dapur opung, Josua pertama kali melihat Marta menari Tortor — dan sejak itu, setiap pulang ke Balige terasa seperti pulang kepadanya.",
        photo_url:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "First Date",
        title: "Menari Tortor di Tepi Danau Toba",
        story_date: "Juni 2021",
        description:
          "Perahu kecil, angin danau, dan selembar Ulos yang kami pakai berdua. Marta mengajari Josua langkah Tortor; Josua mengajari Marta bahwa cinta juga bisa sesederhana tertawa bersama.",
        photo_url:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Relationship",
        title: "Tiga Tahun Merantau Bersama",
        story_date: "2022 — 2024",
        description:
          "Dari kedai kopi di Medan hingga pasar tradisional di Tarutung, kami belajar bahwa adat bukan sekadar upacara — melainkan cara kami saling menjaga, hari demi hari.",
        photo_url:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      },
      {
        stage_label: "Wedding Day",
        title: "Janji di Hadapan Keluarga Besar",
        story_date: "Hari Bahagia Kami",
        description:
          "Dengan Ulos disematkan di pundak kami dan doa seluruh marga, kami mengucap janji — Horas, sampai maut memisahkan.",
        photo_url:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      },
    ],
    wishes: [
      {
        sender_name: "Keluarga Besar Simanjuntak",
        message:
          "Horas! Selamat Josua & Marta! Semoga rumah tangga kalian diberkati Tuhan dan dipenuhi anak cucu yang saleh.",
        minutesAgo: 65,
      },
      {
        sender_name: "Opung & Keluarga Sihombing",
        message: "Turut berbahagia! Semoga menjadi keluarga yang rukun, diberkati, dan selalu ingat asal-usul.",
        minutesAgo: 170,
      },
      {
        sender_name: "Parhobas & Sahabat Medan",
        message: "Horas ma dihamu! Sampai jumpa di resepsi — gondang sudah disiapkan, Tortor jangan lupa!",
        minutesAgo: 290,
      },
    ],
  },
};

export function getDemoInvitationData(
  templateSlug: TemplateSlug = "eternal-classic",
  guestName = "Bapak/Ibu/Saudara/i"
): PublicInvitationData {
  const futureDate = new Date();
  futureDate.setDate(
    futureDate.getDate() + TEMPLATE_OVERRIDES[templateSlug].dateOffsetDays
  );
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
      hero: "https://images.unsplash.com/photo-1634858216175-188c6b2f9ac8?auto=format&fit=crop&w=1600&q=85",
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
      hero: "https://images.unsplash.com/photo-1629200108624-8abe3ef549e8?auto=format&fit=crop&w=1600&q=85",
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
      hero: "https://images.unsplash.com/photo-1696263077745-fe2fc15b94a7?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=85",
    },
    "boho-rustic": {
      groom: "Bima",
      groomFull: "Bima Aditya Prasetyo, S.T.",
      bride: "Ayla",
      brideFull: "Ayla Kirana Putri, S.E.",
      hero: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=85",
    },
    "batak-adat": {
      groom: "Josua",
      groomFull: "Josua Raja Simanjuntak, S.T.",
      bride: "Marta",
      brideFull: "Marta Boru Sihombing, S.E.",
      hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85",
      cover:
        "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=85",
      closing:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=85",
    },
  };

  const c = coupleMap[templateSlug];
  if (!c) {
    throw new Error(`Unknown template slug: ${templateSlug}`);
  }

  const o = TEMPLATE_OVERRIDES[templateSlug];

  // Love-story stages from the per-template overrides; the final stage
  // always uses the couple's hero image, as before.
  const stories = o.stories.map((s, idx) => ({
    id: `story-${idx + 1}`,
    invitation_id: "demo",
    stage_label: s.stage_label,
    title: s.title,
    story_date: s.story_date,
    description: s.description,
    photo_url: idx === o.stories.length - 1 ? c.hero : s.photo_url,
    sort_order: idx + 1,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  }));

  const wishes = o.wishes.map((w, idx) => ({
    id: `wish-${idx + 1}`,
    invitation_id: "demo",
    guest_id: null,
    sender_name: w.sender_name,
    message: w.message,
    is_approved: true,
    is_featured: idx === 0,
    created_at: new Date(Date.now() - 1000 * 60 * w.minutesAgo).toISOString(),
  }));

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
    "boho-rustic": "10",
    "batak-adat": "11",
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
      groom_parents: o.groomParents,
      groom_bio: o.groomBio,
      groom_photo_url:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
      groom_instagram: o.groomInstagram,
      bride_name: c.bride,
      bride_full_name: c.brideFull,
      bride_parents: o.brideParents,
      bride_bio: o.brideBio,
      bride_photo_url:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
      bride_instagram: o.brideInstagram,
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
        venue_name: o.akad.venue_name,
        venue_address: o.akad.venue_address,
        maps_url: o.akad.maps_url,
        dress_code: o.akad.dress_code,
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
        venue_name: o.resepsi.venue_name,
        venue_address: o.resepsi.venue_address,
        maps_url: o.resepsi.maps_url,
        dress_code: o.resepsi.dress_code,
        notes: "Tersedia layanan valet gratis di lobi utama.",
        sort_order: 2,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
    ],
    stories,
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
    wishes,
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
