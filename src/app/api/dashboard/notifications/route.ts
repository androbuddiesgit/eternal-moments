import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const MISSING_TABLE_MESSAGE =
  "Tabel notifikasi belum dibuat — jalankan migrasi 0012 di Supabase.";

const markReadSchema = z
  .object({
    id: z.string().uuid().optional(),
    markAll: z.boolean().optional(),
  })
  .refine((v) => Boolean(v.id) !== Boolean(v.markAll), {
    message: "Kirim salah satu: id notifikasi, atau markAll: true.",
  });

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

export async function GET() {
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
      return NextResponse.json(
        { error: "Silakan masuk terlebih dahulu." },
        { status: 401 }
      );
    }

    const { data: notifications, error } = await supabase
      .from("notifications")
      .select("*")
      .eq("owner_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json(
          { error: MISSING_TABLE_MESSAGE, notifications: [], unread_count: 0 },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { error: "Gagal mengambil daftar notifikasi." },
        { status: 500 }
      );
    }

    const list = notifications ?? [];
    return NextResponse.json({
      ok: true,
      notifications: list,
      unread_count: list.filter((n) => !n.is_read).length,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengambil daftar notifikasi." },
      { status: 500 }
    );
  }
}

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
      return NextResponse.json(
        { error: "Silakan masuk terlebih dahulu." },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = markReadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message || "Data tidak valid.",
        },
        { status: 400 }
      );
    }

    let error: { code?: string; message?: string } | null = null;
    if (parsed.data.markAll) {
      const res = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("owner_id", user.id)
        .eq("is_read", false);
      error = res.error;
    } else {
      const res = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", parsed.data.id)
        .eq("owner_id", user.id);
      error = res.error;
    }

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json(
          { error: MISSING_TABLE_MESSAGE },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { error: "Gagal menandai notifikasi sebagai dibaca." },
        { status: 500 }
      );
    }

    // Hitung ulang unread_count setelah update.
    const {
      count: unreadCount,
      error: countError,
    } = await supabase
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("owner_id", user.id)
      .eq("is_read", false);

    if (countError) {
      if (isMissingTableError(countError)) {
        return NextResponse.json(
          { error: MISSING_TABLE_MESSAGE },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { error: "Gagal menghitung notifikasi belum dibaca." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      unread_count: unreadCount ?? 0,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal menandai notifikasi sebagai dibaca." },
      { status: 400 }
    );
  }
}
