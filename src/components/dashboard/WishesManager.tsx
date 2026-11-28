"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Heart, Search, Trash2 } from "lucide-react";
import type { Invitation, WeddingWish } from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { formatRelativeTime } from "@/lib/utils";

export function WishesManager({
  invitations,
  initialWishes,
}: {
  invitations: Invitation[];
  initialWishes: WeddingWish[];
}) {
  const [wishes, setWishes] = useState<WeddingWish[]>(initialWishes);
  const [invFilter, setInvFilter] = useState("all");
  const [search, setSearch] = useState("");

  const invMap = new Map(invitations.map((i) => [i.id, i]));

  const filtered = wishes.filter((w) => {
    const matchInv = invFilter === "all" || w.invitation_id === invFilter;
    const matchSearch =
      w.sender_name.toLowerCase().includes(search.toLowerCase()) ||
      w.message.toLowerCase().includes(search.toLowerCase());
    return matchInv && matchSearch;
  });

  async function toggleApprove(wish: WeddingWish) {
    const supabase = createClient();
    const nextVal = !wish.is_approved;
    const { error } = await supabase
      .from("wedding_wishes")
      .update({ is_approved: nextVal })
      .eq("id", wish.id);
    if (!error) {
      setWishes((prev) =>
        prev.map((w) =>
          w.id === wish.id ? { ...w, is_approved: nextVal } : w
        )
      );
    }
  }

  async function toggleFeatured(wish: WeddingWish) {
    const supabase = createClient();
    const nextVal = !wish.is_featured;
    const { error } = await supabase
      .from("wedding_wishes")
      .update({ is_featured: nextVal })
      .eq("id", wish.id);
    if (!error) {
      setWishes((prev) =>
        prev.map((w) =>
          w.id === wish.id ? { ...w, is_featured: nextVal } : w
        )
      );
    }
  }

  async function deleteWish(id: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from("wedding_wishes")
      .delete()
      .eq("id", id);
    if (!error) {
      setWishes((prev) => prev.filter((w) => w.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
          Guestbook Moderation
        </p>
        <h1 className="mt-1 font-display text-3xl font-medium text-dark-brown">
          Wedding Wishes
        </h1>
        <p className="mt-1 text-sm text-dark-brown-light">
          Moderasi doa dan ucapan dari tamu — sembunyikan pesan spam atau tandai ucapan favorit.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari pengirim atau isi ucapan..."
            className="input-luxury pl-10"
          />
        </div>
        <select
          value={invFilter}
          onChange={(e) => setInvFilter(e.target.value)}
          className="input-luxury"
        >
          <option value="all">Semua Undangan</option>
          {invitations.map((inv) => (
            <option key={inv.id} value={inv.id}>
              {inv.title}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="editorial-card p-10 text-center text-sm text-dark-brown-muted">
          Belum ada ucapan masuk.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((wish) => (
            <div
              key={wish.id}
              className="editorial-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-serif text-lg font-semibold text-dark-brown">
                    {wish.sender_name}
                  </p>
                  <span className="text-xs text-dark-brown-muted">
                    · {invMap.get(wish.invitation_id)?.title || "Undangan"} ·{" "}
                    {formatRelativeTime(wish.created_at)}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      wish.is_approved
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {wish.is_approved ? "Ditampilkan" : "Disembunyikan"}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-dark-brown-light">
                  {wish.message}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleFeatured(wish)}
                  title="Tandai Favorit"
                  className={`rounded-xl border p-2 transition ${
                    wish.is_featured
                      ? "border-dusty-rose bg-dusty-rose-soft text-dusty-rose-dark"
                      : "border-champagne bg-white text-dark-brown-muted hover:border-soft-gold"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${wish.is_featured ? "fill-current" : ""}`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => toggleApprove(wish)}
                  title={wish.is_approved ? "Sembunyikan dari Publik" : "Tampilkan ke Publik"}
                  className="rounded-xl border border-champagne bg-white p-2 text-dark-brown-light hover:border-soft-gold"
                >
                  {wish.is_approved ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => deleteWish(wish.id)}
                  title="Hapus"
                  className="rounded-xl border border-red-200 bg-white p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
