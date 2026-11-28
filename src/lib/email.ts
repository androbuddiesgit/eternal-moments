import "server-only";

import { Resend } from "resend";
import { getSiteUrl } from "@/lib/utils";

/**
 * Pengiriman email pemilik undangan / admin via Resend.
 *
 * PENTING — batasan free tier Resend TANPA domain terverifikasi:
 * email HANYA bisa dikirim ke alamat email pemilik akun Resend itu
 * sendiri. Jadi akun Resend HARUS didaftarkan dengan email pemilik
 * (yogihermawan0721@gmail.com). Sampai domain sendiri diverifikasi di
 * Resend, jangan harap email terkirim ke alamat lain — Resend akan
 * menolaknya (error 403 "You can only send testing emails to your own
 * email address").
 *
 * Semua fungsi di file ini TIDAK PERNAH throw: setiap kegagalan
 * (API key kosong, jaringan, penolakan Resend) hanya dicatat lewat
 * console.error dan mengembalikan false, supaya alur utama (RSVP,
 * ucapan, pesanan) tidak pernah gagal hanya karena email.
 */

export interface SendOwnerEmailInput {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export async function sendOwnerEmail({
  to,
  subject,
  html,
  text,
}: SendOwnerEmailInput): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error(
      "[email] RESEND_API_KEY belum dikonfigurasi — email tidak dikirim."
    );
    return false;
  }

  try {
    const resend = new Resend(apiKey);
    const from =
      process.env.RESEND_FROM || "Eternal Moments <onboarding@resend.dev>";
    const { error } = await resend.emails.send({ from, to, subject, html, text });
    if (error) {
      console.error("[email] Resend menolak pengiriman:", error.message);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[email] Gagal mengirim email:", error);
    return false;
  }
}

/** Escape teks bebas (nama tamu, pesan, ucapan) sebelum masuk ke HTML. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Layout email sederhana yang rapi — inline style minimal, tanpa dependensi. */
function emailLayout(title: string, rows: Array<[string, string]>, cta: { label: string; href: string }): string {
  const rowsHtml = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#666;font-size:14px;width:140px;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#222;font-size:14px;">${value}</td></tr>`
    )
    .join("");
  return `<!DOCTYPE html><html lang="id"><body style="margin:0;padding:0;background:#faf7f2;font-family:Georgia,serif;">
<div style="max-width:560px;margin:0 auto;padding:24px;">
<div style="background:#fff;border:1px solid #eee;border-radius:12px;overflow:hidden;">
<div style="background:#1a1a1a;color:#fff;padding:20px 24px;">
<div style="font-size:18px;letter-spacing:1px;">Eternal Moments</div>
<div style="font-size:13px;color:#d4af37;margin-top:4px;">${escapeHtml(title)}</div>
</div>
<div style="padding:20px 24px;">
<table style="width:100%;border-collapse:collapse;">${rowsHtml}</table>
<p style="margin:20px 0 0;"><a href="${cta.href}" style="display:inline-block;background:#1a1a1a;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;font-size:14px;">${escapeHtml(cta.label)}</a></p>
</div>
<div style="padding:14px 24px;border-top:1px solid #eee;color:#999;font-size:12px;">Email otomatis dari Eternal Moments. Jangan balas email ini.</div>
</div>
</div>
</body></html>`;
}

export interface RsvpEmailInput {
  guestName: string;
  attendance: "attending" | "not_attending";
  guestCount: number;
  message: string | null;
  invitationTitle: string;
}

export function buildRsvpEmail(input: RsvpEmailInput): {
  subject: string;
  html: string;
  text: string;
} {
  const attending = input.attendance === "attending";
  const subject = `RSVP baru: ${input.guestName} — ${input.invitationTitle}`;
  const link = `${getSiteUrl()}/dashboard/rsvps`;
  const rows: Array<[string, string]> = [
    ["Undangan", escapeHtml(input.invitationTitle)],
    ["Tamu", escapeHtml(input.guestName)],
    ["Kehadiran", attending ? "Hadir" : "Tidak hadir"],
    ["Jumlah tamu", String(attending ? input.guestCount : 1)],
  ];
  if (input.message) {
    rows.push(["Pesan", escapeHtml(input.message)]);
  }
  const html = emailLayout("RSVP Baru", rows, {
    label: "Lihat Daftar RSVP",
    href: link,
  });
  const textLines = [
    `RSVP baru untuk undangan "${input.invitationTitle}".`,
    ``,
    `Tamu: ${input.guestName}`,
    `Kehadiran: ${attending ? "Hadir" : "Tidak hadir"}`,
    `Jumlah tamu: ${attending ? input.guestCount : 1}`,
  ];
  if (input.message) textLines.push(`Pesan: ${input.message}`);
  textLines.push(``, `Lihat daftar RSVP: ${link}`);
  return { subject, html, text: textLines.join("\n") };
}

export interface WishEmailInput {
  senderName: string;
  message: string;
  invitationTitle: string;
}

export function buildWishEmail(input: WishEmailInput): {
  subject: string;
  html: string;
  text: string;
} {
  const subject = `Ucapan baru dari ${input.senderName} — ${input.invitationTitle}`;
  const link = `${getSiteUrl()}/dashboard/wishes`;
  const html = emailLayout(
    "Ucapan Baru",
    [
      ["Undangan", escapeHtml(input.invitationTitle)],
      ["Pengirim", escapeHtml(input.senderName)],
      ["Ucapan", escapeHtml(input.message)],
    ],
    { label: "Moderasi Ucapan", href: link }
  );
  const text = [
    `Ucapan baru untuk undangan "${input.invitationTitle}".`,
    ``,
    `Pengirim: ${input.senderName}`,
    `Ucapan: ${input.message}`,
    ``,
    `Ucapan ini masih menunggu moderasi. Tinjau di: ${link}`,
  ].join("\n");
  return { subject, html, text };
}

export interface OrderEmailInput {
  packageName: string;
  priceLabel: string;
  orderId: string;
  buyerEmail: string;
}

export function buildOrderEmail(input: OrderEmailInput): {
  subject: string;
  html: string;
  text: string;
} {
  const subject = `Pesanan baru: ${input.packageName} (${input.priceLabel})`;
  const link = `${getSiteUrl()}/dashboard/admin`;
  const html = emailLayout(
    "Pesanan Baru",
    [
      ["Paket", escapeHtml(input.packageName)],
      ["Harga", escapeHtml(input.priceLabel)],
      ["ID Pesanan", escapeHtml(input.orderId)],
      ["Email pembeli", escapeHtml(input.buyerEmail)],
    ],
    { label: "Buka Pesanan Masuk", href: link }
  );
  const text = [
    `Pesanan baru masuk: ${input.packageName} (${input.priceLabel}).`,
    ``,
    `ID Pesanan: ${input.orderId}`,
    `Email pembeli: ${input.buyerEmail}`,
    ``,
    `Verifikasi pembayaran di: ${link}`,
  ].join("\n");
  return { subject, html, text };
}
