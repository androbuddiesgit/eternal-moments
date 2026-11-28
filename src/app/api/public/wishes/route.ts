import { NextResponse } from "next/server";
import { publicWishSchema } from "@/lib/validation";
import { checkRateLimit, extractClientIp, hashIp } from "@/lib/security";
import { createAdminClient } from "@/lib/supabase/admin";
import { isServiceRoleConfigured } from "@/lib/supabase/config";
import { buildWishEmail } from "@/lib/email";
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

    // Rate limit: max 5 wishes per IP per 10 minutes
    const rl = checkRateLimit(`wish:${ipHash}`, 5, 10 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Terlalu banyak pengiriman ucapan. Coba lagi dalam ${rl.retryAfterSec} detik.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSec) },
        }
      );
    }

    const body = await request.json();
    const parsed = publicWishSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Format ucapan tidak valid. Mohon periksa kembali.",
        },
        { status: 400 }
      );
    }

    const { invitationId, guestToken, senderName, message } = parsed.data;
    const admin = createAdminClient();

    // Persistent DB-backed rate limit across serverless cold starts (max 5 wishes / 10 min per IP)
    const tenMinAgoIso = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count: recentIpCount } = await admin
      .from("wedding_wishes")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", tenMinAgoIso);

    if ((recentIpCount ?? 0) >= 5) {
      return NextResponse.json(
        {
          error:
            "Terlalu banyak pengiriman ucapan dari perangkat ini. Silakan coba lagi beberapa menit kemudian.",
        },
        { status: 429, headers: { "Retry-After": "600" } }
      );
    }

    const { data: invitation, error: invError } = await admin
      .from("invitations")
      .select("id, owner_id, title, is_active, status, show_wishes_section")
      .eq("id", invitationId)
      .maybeSingle();

    if (
      invError ||
      !invitation ||
      !invitation.is_active ||
      invitation.status !== "published" ||
      !invitation.show_wishes_section
    ) {
      return NextResponse.json(
        { error: "Undangan ini tidak menerima ucapan saat ini." },
        { status: 404 }
      );
    }

    let resolvedGuestId: string | null = null;
    if (guestToken) {
      const { data: guestRow } = await admin
        .from("guests")
        .select("id")
        .eq("invitation_id", invitationId)
        .eq("guest_token", guestToken)
        .maybeSingle();

      if (guestRow?.id) {
        resolvedGuestId = guestRow.id;
      }
    }

    const { data: createdWish, error: insertError } = await admin
      .from("wedding_wishes")
      .insert({
        invitation_id: invitationId,
        guest_id: resolvedGuestId,
        sender_name: senderName,
        message,
        is_approved: false,
        ip_hash: ipHash,
      })
      .select(
        "id, invitation_id, guest_id, sender_name, message, is_approved, is_featured, created_at"
      )
      .single();

    if (insertError || !createdWish) {
      return NextResponse.json(
        { error: "Gagal mengirim ucapan doa." },
        { status: 500 }
      );
    }

    // Beritahu pemilik undangan (bell + email) meski ucapan masih
    // is_approved=false — supaya pemilik bisa segera memoderasi.
    // Helper tidak pernah throw, jadi response sukses tidak pernah
    // gagal karena notifikasi.
    const { data: ownerProfile } = await admin
      .from("profiles")
      .select("email")
      .eq("id", invitation.owner_id)
      .maybeSingle();
    const email = buildWishEmail({
      senderName,
      message,
      invitationTitle: invitation.title,
    });
    await notifyOwnerEvent(admin, {
      kind: "wish",
      invitationId: invitation.id,
      ownerId: invitation.owner_id,
      title: `Ucapan baru dari ${senderName}`,
      body:
        message.length > 200 ? `${message.slice(0, 200)}…` : message,
      link: "/dashboard/wishes",
      emailSubject: email.subject,
      emailHtml: email.html,
      emailText: email.text,
      emailTo: ownerProfile?.email ?? undefined,
    });

    return NextResponse.json(
      { ok: true, wish: createdWish },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak dapat diproses." },
      { status: 400 }
    );
  }
}
