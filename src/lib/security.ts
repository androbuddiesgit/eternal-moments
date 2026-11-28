import crypto from "crypto";
import { slugify } from "./utils";

interface RateLimitEntry {
  timestamps: number[];
}

const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * Sliding-window in-memory rate limiter suitable for Edge/Node serverless routes.
 * Paired with database-level deduplication for strong spam resilience.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - windowMs;
  const entry = rateLimitStore.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => ts > windowStart);

  if (entry.timestamps.length >= maxRequests) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    rateLimitStore.set(key, entry);
    return { allowed: false, retryAfterSec };
  }

  entry.timestamps.push(now);
  rateLimitStore.set(key, entry);

  // Prevent unbounded growth
  if (rateLimitStore.size > 5000) {
    for (const [k, v] of rateLimitStore.entries()) {
      if (v.timestamps.every((ts) => ts <= windowStart)) {
        rateLimitStore.delete(k);
      }
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

export function hashIp(ip: string): string {
  const salt = process.env.RATE_LIMIT_SALT;
  if (!salt && process.env.NODE_ENV === "production") {
    // Fail closed: the dev fallback below is a publicly known string, and
    // a leaked ip_hash column would then be reversible by brute-forcing
    // the small IPv4 space. RATE_LIMIT_SALT is documented in
    // .env.example — set it in Vercel before deploying.
    throw new Error("RATE_LIMIT_SALT belum dikonfigurasi di production.");
  }
  const effectiveSalt = salt || "eternal-moments-default-salt";
  return crypto
    .createHash("sha256")
    .update(`${effectiveSalt}:${ip}`)
    .digest("hex")
    .slice(0, 32);
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    // Take the LAST entry: it is the address appended by our own trusted
    // edge proxy (Vercel). The leftmost entry is client-controlled and
    // trivially spoofable — taking it would let anyone rotate a fake IP
    // per request and defeat rate limiting entirely.
    const entries = forwarded
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const last = entries[entries.length - 1];
    if (last) return last;
  }
  return request.headers.get("x-real-ip") || "unknown";
}

/**
 * Generates an unguessable, URL-friendly personal guest token:
 * e.g. "budi-santoso-9f4k2m7q…" — combines a readable guest slug with
 * 32 hex chars (128 bits) of CSPRNG entropy.
 */
export function generateGuestToken(guestName: string): string {
  const base = slugify(guestName).slice(0, 28) || "tamu";
  const entropy = crypto.randomBytes(16).toString("hex");
  return `${base}-${entropy}`;
}

export function createSubmissionFingerprint(
  invitationId: string,
  ipHash: string,
  guestName: string
): string {
  return crypto
    .createHash("sha256")
    .update(`${invitationId}:${ipHash}:${guestName.toLowerCase().trim()}`)
    .digest("hex")
    .slice(0, 32);
}
