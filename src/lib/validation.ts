import { z } from "zod";

export const RESERVED_SLUGS = new Set([
  "login",
  "register",
  "logout",
  "auth",
  "dashboard",
  "admin",
  "api",
  "demo",
  "templates",
  "template",
  "settings",
  "guests",
  "rsvp",
  "rsvps",
  "wishes",
  "pricing",
  "about",
  "contact",
  "privacy",
  "terms",
  "sitemap",
  "sitemap.xml",
  "robots.txt",
  "favicon.ico",
  "_next",
  "static",
  "public",
  "undangan",
  "wedding",
  "new",
  "edit",
]);

export function sanitizeText(value: string, maxLength = 1000): string {
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+=/gi, "")
    .replace(/\u0000/g, "")
    .trim()
    .slice(0, maxLength);
}

export function isValidHttpUrl(value: string | null | undefined): boolean {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return value.startsWith("/");
  }
}

export const slugSchema = z
  .string()
  .min(3, "Slug minimal 3 karakter")
  .max(60, "Slug maksimal 60 karakter")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Gunakan huruf kecil, angka, dan tanda hubung (-)")
  .refine((slug) => !RESERVED_SLUGS.has(slug), {
    message: "Slug ini dipesan oleh sistem. Silakan pilih nama lain.",
  });

export const publicRsvpSchema = z.object({
  invitationId: z.string().uuid("ID undangan tidak valid"),
  guestToken: z.string().max(100).optional().nullable(),
  guestName: z
    .string()
    .min(2, "Nama minimal 2 karakter")
    .max(100, "Nama maksimal 100 karakter")
    .transform((v) => sanitizeText(v, 100)),
  attendance: z.enum(["attending", "not_attending"], {
    message: "Pilih status kehadiran",
  }),
  guestCount: z.coerce
    .number()
    .int()
    .min(1, "Minimal 1 tamu")
    .max(10, "Maksimal 10 tamu"),
  message: z
    .string()
    .max(500, "Catatan maksimal 500 karakter")
    .optional()
    .nullable()
    .transform((v) => (v ? sanitizeText(v, 500) : null)),
  website: z.string().max(0, "Spam terdeteksi").optional().default(""),
});

export const publicWishSchema = z.object({
  invitationId: z.string().uuid("ID undangan tidak valid"),
  guestToken: z.string().max(100).optional().nullable(),
  senderName: z
    .string()
    .min(2, "Nama minimal 2 karakter")
    .max(100, "Nama maksimal 100 karakter")
    .transform((v) => sanitizeText(v, 100)),
  message: z
    .string()
    .min(3, "Ucapan minimal 3 karakter")
    .max(600, "Ucapan maksimal 600 karakter")
    .transform((v) => sanitizeText(v, 600)),
  website: z.string().max(0, "Spam terdeteksi").optional().default(""),
});

export const createInvitationSchema = z.object({
  title: z
    .string()
    .min(3, "Judul undangan minimal 3 karakter")
    .max(120)
    .transform((v) => sanitizeText(v, 120)),
  slug: slugSchema,
  templateSlug: z.enum([
    "eternal-classic",
    "romantic-blossom",
    "modern-minimalist",
    "royal-javanese",
    "islamic-emerald",
    "botanical-garden",
    "sundanese",
    "beach-tropical",
    "dark-luxury",
  ]),
  weddingDate: z.string().optional().nullable(),
  groomName: z
    .string()
    .min(2, "Nama mempelai pria wajib diisi")
    .max(80)
    .transform((v) => sanitizeText(v, 80)),
  groomFullName: z
    .string()
    .min(2, "Nama lengkap mempelai pria wajib diisi")
    .max(120)
    .transform((v) => sanitizeText(v, 120)),
  brideName: z
    .string()
    .min(2, "Nama mempelai wanita wajib diisi")
    .max(80)
    .transform((v) => sanitizeText(v, 80)),
  brideFullName: z
    .string()
    .min(2, "Nama lengkap mempelai wanita wajib diisi")
    .max(120)
    .transform((v) => sanitizeText(v, 120)),
});

export const guestInputSchema = z.object({
  name: z
    .string()
    .min(2, "Nama tamu minimal 2 karakter")
    .max(120)
    .transform((v) => sanitizeText(v, 120)),
  phone: z
    .string()
    .max(30)
    .optional()
    .nullable()
    .transform((v) => (v ? sanitizeText(v, 30) : null)),
  email: z
    .string()
    .email("Format email tidak valid")
    .or(z.literal(""))
    .optional()
    .nullable()
    .transform((v) => (v ? v.trim().toLowerCase() : null)),
  group_name: z
    .string()
    .max(60)
    .optional()
    .nullable()
    .transform((v) => (v ? sanitizeText(v, 60) : null)),
  max_guests: z.coerce.number().int().min(1).max(20).default(2),
  notes: z
    .string()
    .max(300)
    .optional()
    .nullable()
    .transform((v) => (v ? sanitizeText(v, 300) : null)),
});
