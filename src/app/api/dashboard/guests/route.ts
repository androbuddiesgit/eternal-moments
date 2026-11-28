import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { guestInputSchema } from "@/lib/validation";
import { generateGuestToken } from "@/lib/security";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Supabase belum dikonfigurasi." },
        { status: 503 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const invitationId = String(body.invitationId || "");

    // Verify ownership
    const { data: inv } = await supabase
      .from("invitations")
      .select("id")
      .eq("id", invitationId)
      .eq("owner_id", user.id)
      .maybeSingle();

    if (!inv) {
      return NextResponse.json(
        { error: "Undangan tidak ditemukan atau bukan milik Anda." },
        { status: 403 }
      );
    }

    // Support both single guest and bulk array (CSV import)
    const rawItems = Array.isArray(body.guests) ? body.guests : [body];
    if (rawItems.length === 0 || rawItems.length > 500) {
      return NextResponse.json(
        { error: "Jumlah tamu per permintaan harus antara 1 hingga 500." },
        { status: 400 }
      );
    }

    const rowsToInsert = [];
    for (const item of rawItems) {
      const parsed = guestInputSchema.safeParse(item);
      if (!parsed.success) {
        return NextResponse.json(
          {
            error:
              parsed.error.issues[0]?.message ||
              "Terdapat format data tamu yang tidak valid.",
          },
          { status: 400 }
        );
      }

      rowsToInsert.push({
        invitation_id: invitationId,
        name: parsed.data.name,
        phone: parsed.data.phone ?? null,
        email: parsed.data.email ?? null,
        group_name: parsed.data.group_name ?? null,
        max_guests: parsed.data.max_guests ?? 2,
        notes: parsed.data.notes ?? null,
        guest_token: generateGuestToken(parsed.data.name),
      });
    }

    const { data: inserted, error: insertError } = await supabase
      .from("guests")
      .insert(rowsToInsert)
      .select("*");

    if (insertError) {
      return NextResponse.json(
        { error: insertError.message || "Gagal menyimpan tamu." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, guests: inserted ?? [] },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses permintaan data tamu." },
      { status: 400 }
    );
  }
}
