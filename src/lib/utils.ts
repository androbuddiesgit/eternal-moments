import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getSiteUrl(): string {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  );
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function formatIndonesianDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "Segera diumumkan";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export function formatShortDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "-";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function formatEventTimeRange(evt: {
  start_time: string;
  end_time?: string | null;
  timezone?: string | null;
}): string {
  const end = evt.end_time ? evt.end_time : "Selesai";
  const range = `${evt.start_time} — ${end}`;
  return evt.timezone ? `${range} ${evt.timezone}` : range;
}

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return "";
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return "Baru saja";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} menit lalu`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} jam lalu`;
  if (diffSec < 604800) return `${Math.floor(diffSec / 86400)} hari lalu`;
  return formatShortDate(dateStr);
}

export function buildGoogleCalendarUrl(params: {
  title: string;
  date: string;
  startTime: string;
  endTime?: string | null;
  location: string;
  details: string;
}): string {
  const cleanDate = params.date.replace(/-/g, "");
  const cleanStart = params.startTime.replace(":", "").padEnd(6, "0").slice(0, 6);
  const cleanEnd = (params.endTime || "21:00")
    .replace(":", "")
    .padEnd(6, "0")
    .slice(0, 6);

  const search = new URLSearchParams({
    action: "TEMPLATE",
    text: params.title,
    dates: `${cleanDate}T${cleanStart}/${cleanDate}T${cleanEnd}`,
    location: params.location,
    details: params.details,
  });

  return `https://calendar.google.com/calendar/render?${search.toString()}`;
}

export function safeExternalUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function buildWhatsAppShareUrl(params: {
  phone?: string | null;
  guestName: string;
  invitationTitle: string;
  guestUrl: string;
}): string {
  const text = [
    `Kepada Yth. ${params.guestName},`,
    "",
    `Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara *${params.invitationTitle}*.`,
    "",
    "Buka undangan digital personal Anda di tautan berikut:",
    params.guestUrl,
    "",
    "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Terima kasih.",
  ].join("\n");

  const digits = (params.phone || "").replace(/\D/g, "");
  const normalizedPhone = digits.startsWith("0")
    ? `62${digits.slice(1)}`
    : digits;

  const base = normalizedPhone
    ? `https://wa.me/${normalizedPhone}`
    : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function downloadCsv(filename: string, headers: string[], rows: (string | number | null | undefined)[][]) {
  const escapeCell = (val: string | number | null | undefined) => {
    const str = String(val ?? "");
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const csvContent = [
    headers.map(escapeCell).join(","),
    ...rows.map((row) => row.map(escapeCell).join(",")),
  ].join("\r\n");

  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
