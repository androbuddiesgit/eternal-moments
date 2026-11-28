import { NextResponse } from "next/server";
import { publicRsvpSchema } from "@/lib/validation";
import {
  checkRateLimit,
  createSubmissionFingerprint,
  extractClientIp,
  hashIp,
} from "@/lib/security";
import { createAdminClient } from "@/lib/supabase/admin";
import { isServiceRoleConfigured } from "@/lib/supabase/config";
import { buildRsvpEmail } from "@/lib/email";
import { notifyOwnerEvent } from "@/lib/notify-owner";

export async function POST(request: Request) {
  try {
    if (!isServiceRoleConfigured()) {
      return NextResponse.json(
        {
          error:
            "Server database belum dikonfigurasi. Lengkapi SUPABASE_SERVICE_ROLE_KEY di .env.local.",
        },
        { status: 503 }
      );
    }

    const ip = extractClientIp(request);
    const ipHash = hashIp(ip);

    // Rate limit: max 6 RSVP attempts per IP per 10 minutes
    const rl = checkRateLimit(`rsvp:${ipHash}`, 6, 10 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Terlalu banyak permintaan. Mohon tunggu ${rl.retryAfterSec} detik sebelum mencoba lagi.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSec) },
        }
      );
    }

    const body = await request.json();
    const parsed = publicRsvpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Data RSVP tidak valid. Mohon periksa kembali.",
        },
        { status: 400 }
      );
    }

    const { invitationId, guestToken, guestName, attendance, guestCount, message } =
      parsed.data;

    const admin = createAdminClient();

    // Persistent DB-backed rate limit across serverless cold starts (max 6 RSVPs / 10 min per IP)
    const tenMinAgoIso = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count: recentIpCount } = await admin
      .from("rsvps")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", tenMinAgoIso);

    if ((recentIpCount ?? 0) >= 6) {
      return NextResponse.json(
        {
          error:
            "Terlalu banyak pengiriman RSVP dari perangkat ini. Silakan coba lagi beberapa menit kemudian.",
        },
        { status: 429, headers: { "Retry-After": "600" } }
      );
    }

    // Ensure invitation is active & published
    const { data: invitation, error: invError } = await admin
      .from("invitations")
      .select("id, owner_id, title, is_active, status, show_rsvp_section")
      .eq("id", invitationId)
      .maybeSingle();

    if (
      invError ||
      !invitation ||
      !invitation.is_active ||
      invitation.status !== "published" ||
      !invitation.show_rsvp_section
    ) {
      return NextResponse.json(
        { error: "Undangan ini tidak menerima konfirmasi RSVP saat ini." },
        { status: 404 }
      );
    }

    // Resolve guest if a valid personal guestToken is provided
    let resolvedGuestId: string | null = null;
    let resolvedGuestMaxGuests: number | null = null;
    if (guestToken) {
      const { data: guestRow } = await admin
        .from("guests")
        .select("id, max_guests")
        .eq("invitation_id", invitationId)
        .eq("guest_token", guestToken)
        .maybeSingle();

      if (guestRow?.id) {
        resolvedGuestId = guestRow.id;
        resolvedGuestMaxGuests =
          typeof guestRow.max_guests === "number"
            ? guestRow.max_guests
            : null;
      }
    }

    const fingerprint = createSubmissionFingerprint(
      invitationId,
      ipHash,
      guestName
    );

    // Prevent duplicate RSVP submissions
    if (resolvedGuestId) {
      const { data: existingByGuest } = await admin
        .from("rsvps")
        .select("id")
        .eq("invitation_id", invitationId)
        .eq("guest_id", resolvedGuestId)
        .maybeSingle();

      if (existingByGuest) {
        return NextResponse.json(
          { error: "Anda sudah mengirimkan konfirmasi kehadiran sebelumnya." },
          { status: 409 }
        );
      }
    }

    const { data: existingByFp } = await admin
      .from("rsvps")
      .select("id")
      .eq("invitation_id", invitationId)
      .eq("submission_fingerprint", fingerprint)
      .maybeSingle();

    if (existingByFp) {
      return NextResponse.json(
        {
          error:
            "Konfirmasi atas nama tersebut sudah tercatat untuk undangan ini.",
        },
        { status: 409 }
      );
    }

    // A guest cannot claim more seats than the owner allotted them.
    if (
      resolvedGuestId &&
      attendance === "attending" &&
      resolvedGuestMaxGuests !== null &&
      guestCount > resolvedGuestMaxGuests
    ) {
      return NextResponse.json(
        {
          error: `Jumlah tamu melebihi batas undangan ini (maksimal ${resolvedGuestMaxGuests} orang).`,
        },
        { status: 400 }
      );
    }

    const { error: insertError } = await admin.from("rsvps").insert({
      invitation_id: invitationId,
      guest_id: resolvedGuestId,
      guest_name: guestName,
      attendance,
      guest_count: attendance === "attending" ? guestCount : 1,
      message,
      ip_hash: ipHash,
      submission_fingerprint: fingerprint,
    });

    if (insertError) {
      if (insertError.code === "23505") {
        return NextResponse.json(
          { error: "Konfirmasi kehadiran Anda sudah tercatat sebelumnya." },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { error: "Gagal menyimpan konfirmasi kehadiran." },
        { status: 500 }
      );
    }

    // Beritahu pemilik undangan (bell + email). Helper tidak pernah
    // throw, jadi response sukses tidak pernah gagal karena notifikasi.
    const { data: ownerProfile } = await admin
      .from("profiles")
      .select("email")
      .eq("id", invitation.owner_id)
      .maybeSingle();
    const attending = attendance === "attending";
    const email = buildRsvpEmail({
      guestName,
      attendance,
      guestCount,
      message: message ?? null,
      invitationTitle: invitation.title,
    });
    await notifyOwnerEvent(admin, {
      kind: "rsvp",
      invitationId: invitation.id,
      ownerId: invitation.owner_id,
      title: `RSVP baru: ${guestName}`,
      body: attending
        ? `${guestName} akan hadir (${guestCount} orang)${message ? ` — "${message}"` : ""}`
        : `${guestName} tidak bisa hadir${message ? ` — "${message}"` : ""}`,
      link: "/dashboard/rsvps",
      emailSubject: email.subject,
      emailHtml: email.html,
      emailText: email.text,
      emailTo: ownerProfile?.email ?? undefined,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          attendance === "attending"
            ? "Terima kasih! Kehadiran Anda telah terkonfirmasi."
            : "Terima kasih atas konfirmasinya. Doa restu Anda sangat berarti bagi kami.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak dapat diproses." },
      { status: 400 }
    );
  }
}
