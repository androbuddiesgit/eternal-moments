import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { sendOwnerEmail } from "@/lib/email";
import type { NotificationType } from "@/types/database";

/**
 * Satu pintu untuk memberitahu pemilik undangan / admin:
 * (1) insert satu baris ke public.notifications (untuk bell dashboard),
 * (2) kirim email ke pemilik/admin.
 *
 * Fungsi ini TIDAK PERNAH throw. Semua kegagalan hanya dicatat lewat
 * console.error supaya response API utama (RSVP, ucapan, pesanan)
 * tidak pernah gagal hanya karena notifikasi/email.
 *
 * Untuk kind 'order', ownerId + emailTo adalah super_admin — pemanggil
 * yang me-resolve super admin, bukan helper ini.
 *
 * Insert notifikasi tahan kalau tabel notifications belum ada (migrasi
 * 0012 belum dijalankan user): error 42P01 ditangkap, dicatat, lalu
 * pengiriman email tetap dilanjutkan.
 */

export interface OwnerEvent {
  kind: NotificationType;
  invitationId?: string;
  ownerId: string;
  title: string;
  body: string;
  link: string;
  emailSubject: string;
  emailHtml: string;
  emailText: string;
  emailTo?: string;
}

function isMissingTableError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { code?: string; message?: string };
  return (
    err.code === "42P01" ||
    (typeof err.message === "string" &&
      err.message.toLowerCase().includes("relation") &&
      err.message.toLowerCase().includes("does not exist"))
  );
}

export async function notifyOwnerEvent(
  admin: SupabaseClient,
  event: OwnerEvent
): Promise<void> {
  try {
    const { error } = await admin.from("notifications").insert({
      owner_id: event.ownerId,
      invitation_id: event.invitationId ?? null,
      type: event.kind,
      title: event.title,
      body: event.body,
      link: event.link,
      is_read: false,
    });

    if (error) {
      if (isMissingTableError(error)) {
        console.error(
          "[notify] Tabel notifications belum dibuat — jalankan migrasi 0012 di Supabase. Notifikasi bell dilewati, email tetap dikirim."
        );
      } else {
        console.error("[notify] Gagal menyimpan notifikasi:", error.message);
      }
    }
  } catch (error) {
    console.error("[notify] Gagal menyimpan notifikasi:", error);
  }

  if (event.emailTo) {
    await sendOwnerEmail({
      to: event.emailTo,
      subject: event.emailSubject,
      html: event.emailHtml,
      text: event.emailText,
    });
  }
}
