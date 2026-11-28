"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Archive,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  FilePlus2,
  Power,
  Search,
  Trash2,
} from "lucide-react";
import type { Invitation, PlanType } from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatShortDate, getSiteUrl } from "@/lib/utils";

export function InvitationsManager({
  initialInvitations,
  planType,
}: {
  initialInvitations: Invitation[];
  planType?: PlanType;
}) {
  const router = useRouter();
  const [invitations, setInvitations] =
    useState<Invitation[]>(initialInvitations);
  const [query, setQuery] = useState("");
  const [publishError, setPublishError] = useState<string | null>(null);
  // Trial/Draft accounts cannot publish — the DB trigger enforces the same
  // rule server-side; this only disables the button up front.
  const isTrial = planType === "free";
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = invitations.filter((inv) => {
    const matchesQuery =
      inv.title.toLowerCase().includes(query.toLowerCase()) ||
      inv.slug.toLowerCase().includes(query.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || inv.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  async function copyUrl(inv: Invitation) {
    const url = `${getSiteUrl()}/${inv.slug}`;
    await navigator.clipboard.writeText(url);
    setCopiedId(inv.id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  async function togglePublish(inv: Invitation) {
    if (!isSupabaseConfigured()) return;
    setBusyId(inv.id);
    setPublishError(null);
    try {
      const supabase = createClient();
      const nextActive = !(inv.is_active && inv.status === "published");
      const nextStatus = nextActive ? "published" : "draft";

      const { error } = await supabase
        .from("invitations")
        .update({ is_active: nextActive, status: nextStatus })
        .eq("id", inv.id);

      if (error) {
        // The DB publish gate rejects this for Trial accounts and expired
        // packages — surface its message instead of failing silently.
        setPublishError(error.message);
        return;
      }

      setInvitations((prev) =>
        prev.map((item) =>
          item.id === inv.id
            ? { ...item, is_active: nextActive, status: nextStatus }
            : item
        )
      );
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function archiveInvitation(inv: Invitation) {
    if (!isSupabaseConfigured()) return;
    setBusyId(inv.id);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("invitations")
        .update({ status: "archived", is_active: false })
        .eq("id", inv.id);

      if (!error) {
        setInvitations((prev) =>
          prev.map((item) =>
            item.id === inv.id
              ? { ...item, status: "archived", is_active: false }
              : item
          )
        );
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  async function deleteInvitation(inv: Invitation) {
    if (
      !isSupabaseConfigured() ||
      !window.confirm(
        `Hapus permanen undangan "${inv.title}" beserta seluruh tamu, RSVP, dan ucapannya?`
      )
    ) {
      return;
    }

    setBusyId(inv.id);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("invitations")
        .delete()
        .eq("id", inv.id);

      if (!error) {
        setInvitations((prev) => prev.filter((item) => item.id !== inv.id));
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
            Invitation Management
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-dark-brown">
            My Invitations
          </h1>
          <p className="mt-1 text-sm text-dark-brown-light">
            Kelola seluruh undangan pernikahan digital, atur status publikasi, dan salin URL.
          </p>
        </div>
        {filtered.length > 0 && (
          <Link href="/dashboard/invitations/new" className="btn-luxury py-2.5 text-xs">
            <FilePlus2 className="h-4 w-4" /> Buat Undangan Baru
          </Link>
        )}
      </div>

      {isTrial && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <span>
            Akun Trial — undangan hanya tersimpan sebagai draft dan belum bisa
            dipublikasikan. Hubungi Admin via WhatsApp untuk mengaktifkan paket.
          </span>
        </div>
      )}

      {publishError && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{publishError}</span>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul undangan atau slug..."
            className="input-luxury pl-10"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-luxury sm:w-48"
        >
          <option value="all">Semua Status</option>
          <option value="published">Published (Aktif)</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        invitations.length === 0 ? (
          <div className="editorial-card flex flex-col items-center justify-center py-16 text-center">
            <p className="font-display text-xl text-dark-brown">
              Belum ada undangan yang sesuai
            </p>
            <p className="mt-1.5 text-sm text-dark-brown-light">
              Mulai dengan membuat undangan pernikahan baru untuk pasangan Anda.
            </p>
            <Link href="/dashboard/invitations/new" className="btn-gold mt-5 text-xs">
              <FilePlus2 className="h-4 w-4" />
              Buat Undangan Sekarang
            </Link>
          </div>
        ) : (
          <div className="editorial-card flex flex-col items-center justify-center py-16 text-center">
            <p className="font-display text-xl text-dark-brown">
              Tidak ada undangan yang cocok dengan pencarian Anda.
            </p>
            <p className="mt-1.5 text-sm text-dark-brown-light">
              Coba ubah kata kunci atau filter status.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setStatusFilter("all");
              }}
              className="btn-gold mt-5 text-xs"
            >
              Hapus filter
            </button>
          </div>
        )
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((inv) => {
            const isLive = inv.is_active && inv.status === "published";
            return (
              <div
                key={inv.id}
                className="editorial-card flex flex-col justify-between overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          isLive
                            ? "bg-emerald-50 text-emerald-700"
                            : inv.status === "archived"
                            ? "bg-neutral-100 text-neutral-600"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isLive
                              ? "bg-emerald-500"
                              : inv.status === "archived"
                              ? "bg-neutral-400"
                              : "bg-amber-500"
                          }`}
                        />
                        {isLive ? "Aktif Publik" : inv.status}
                      </span>
                      <h3 className="mt-2 truncate font-display text-2xl font-medium text-dark-brown">
                        {inv.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-soft-gold-dark">
                        /{inv.slug} · Tema:{" "}
                        {inv.template?.name || "Eternal Classic"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-4 border-t border-champagne/70 pt-4 text-xs text-dark-brown-muted">
                    <span>Tanggal: {formatShortDate(inv.wedding_date)}</span>
                    <span>Dilihat: {inv.view_count}x</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-champagne/70 bg-ivory/75 px-5 py-3.5">
                  <Link
                    href={`/dashboard/invitations/${inv.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-dark-brown px-4 py-1.5 text-xs font-medium text-ivory transition hover:bg-dark-brown-deep"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Kelola
                  </Link>

                  <button
                    type="button"
                    onClick={() => copyUrl(inv)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-champagne-dark bg-white px-3.5 py-1.5 text-xs font-medium text-dark-brown transition hover:border-soft-gold"
                  >
                    {copiedId === inv.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Salin URL
                      </>
                    )}
                  </button>

                  {isLive && (
                    <Link
                      href={`/${inv.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 rounded-full border border-champagne-dark bg-white px-3.5 py-1.5 text-xs font-medium text-dark-brown transition hover:border-soft-gold"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Preview
                    </Link>
                  )}

                  <div className="ml-auto flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={busyId === inv.id || (isTrial && !isLive)}
                      onClick={() => togglePublish(inv)}
                      title={
                        isTrial && !isLive
                          ? "Akun Trial tidak bisa mempublikasikan — aktifkan paket dulu"
                          : isLive
                          ? "Nonaktifkan Undangan"
                          : "Aktifkan & Publikasikan"
                      }
                      className="rounded-lg border border-champagne bg-white p-1.5 text-dark-brown-light transition hover:border-soft-gold hover:text-dark-brown disabled:opacity-40"
                    >
                      <Power className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={busyId === inv.id}
                      onClick={() => archiveInvitation(inv)}
                      title="Arsipkan"
                      className="rounded-lg border border-champagne bg-white p-1.5 text-dark-brown-light transition hover:border-soft-gold hover:text-dark-brown disabled:opacity-40"
                    >
                      <Archive className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={busyId === inv.id}
                      onClick={() => deleteInvitation(inv)}
                      title="Hapus Permanen"
                      className="rounded-lg border border-red-200 bg-white p-1.5 text-red-600 transition hover:bg-red-50 disabled:opacity-40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
