"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CalendarPlus,
  CheckCircle2,
  Crown,
  Loader2,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import type { PlanType, Profile } from "@/types/database";
import { getPlanLabel, getRemainingDays } from "@/lib/plans";
import { formatShortDate } from "@/lib/utils";

interface AdminUserRow extends Profile {
  invitation_count: number;
}

export function SuperAdminPanel() {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const confirmRef = useRef<HTMLDivElement | null>(null);

  async function loadUsers() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard/admin/users");
      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error || "Gagal memuat data pengguna.");
        return;
      }
      setUsers(payload.users || []);
      setCurrentUserId(payload.currentUserId ?? null);
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadUsers();
  }, []);

  // Klik di luar area konfirmasi membatalkan mode hapus.
  useEffect(() => {
    if (!confirmDeleteId) return;
    function handleClickOutside(e: MouseEvent) {
      if (
        confirmRef.current &&
        !confirmRef.current.contains(e.target as Node)
      ) {
        setConfirmDeleteId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [confirmDeleteId]);

  async function updatePlan(params: {
    userId: string;
    planType: PlanType;
    invitationLimit: number;
    extendDays?: number;
    clearExpiry?: boolean;
    label: string;
  }) {
    setBusyId(params.userId);
    setFeedback(null);
    setError(null);
    try {
      const res = await fetch("/api/dashboard/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: params.userId,
          planType: params.planType,
          invitationLimit: params.invitationLimit,
          extendDays: params.extendDays,
          clearExpiry: params.clearExpiry,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error || "Gagal memperbarui paket.");
        return;
      }
      setUsers((prev) =>
        prev.map((u) =>
          u.id === params.userId ? { ...u, ...payload.profile } : u
        )
      );
      setFeedback(`Berhasil: ${params.label}`);
    } finally {
      setBusyId(null);
    }
  }

  async function deleteUser(user: AdminUserRow) {
    setBusyId(user.id);
    setFeedback(null);
    setError(null);
    try {
      const res = await fetch("/api/dashboard/admin/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error || "Gagal menghapus pengguna.");
        return;
      }
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setFeedback(
        `Berhasil: akun ${user.email} beserta semua undangannya telah dihapus permanen.`
      );
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setBusyId(null);
      setConfirmDeleteId(null);
    }
  }

  const filtered = users.filter(
    (u) =>
      (u.full_name || "").toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      (u.custom_brand_name || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
            <ShieldCheck className="h-3.5 w-3.5" />
            Super Admin Control
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-dark-brown">
            Kelola Paket &amp; Aktivasi Klien
          </h1>
          <p className="mt-1 text-sm text-dark-brown-light">
            Aktifkan Paket Mempelai (1 undangan), VIP Terima Beres, atau perpanjang langganan Partner Jasa (+30 hari) setelah pembayaran masuk.
          </p>
        </div>
        <button
          type="button"
          onClick={loadUsers}
          disabled={loading}
          className="btn-outline-luxury py-2 text-xs"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Muat Ulang
        </button>
      </div>

      {feedback && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="editorial-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-champagne/70 p-4">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari email, nama, atau brand partner..."
              className="input-luxury pl-10"
            />
          </div>
          <span className="text-xs text-dark-brown-muted">
            Total {filtered.length} akun terdaftar
          </span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-14 text-soft-gold">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-champagne/70 bg-ivory/75 text-[11px] uppercase tracking-[0.16em] text-dark-brown-muted">
                <tr>
                  <th className="px-5 py-3.5">Pengguna</th>
                  <th className="px-5 py-3.5">Paket Aktif</th>
                  <th className="px-5 py-3.5">Kuota</th>
                  <th className="px-5 py-3.5">Masa Aktif</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-champagne/50">
                {filtered.map((u) => {
                  const daysLeft = getRemainingDays(u.subscription_ends_at);
                  const isExpired = daysLeft !== null && daysLeft < 0;
                  return (
                    <tr key={u.id} className="hover:bg-ivory/50">
                      <td className="px-5 py-4">
                        <p className="font-medium text-dark-brown">
                          {u.full_name || "Tanpa Nama"}
                          {u.role === "super_admin" && (
                            <span className="ml-2 rounded-full bg-dark-brown px-2 py-0.5 text-[10px] text-ivory">
                              Admin
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-dark-brown-muted">{u.email}</p>
                        {u.custom_brand_name && (
                          <p className="mt-0.5 text-[11px] text-soft-gold-dark">
                            Brand: {u.custom_brand_name}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-champagne/55 px-2.5 py-1 text-xs font-medium text-dark-brown">
                          {getPlanLabel(u)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs">
                        <strong>{u.invitation_count}</strong> /{" "}
                        {u.invitation_limit ?? 1} undangan
                      </td>
                      <td className="px-5 py-4 text-xs">
                        {u.subscription_ends_at ? (
                          <span
                            className={
                              isExpired
                                ? "font-medium text-red-600"
                                : "text-dark-brown-light"
                            }
                          >
                            {formatShortDate(u.subscription_ends_at)} (
                            {isExpired
                              ? "Habis"
                              : `${daysLeft} hari lagi`}
                            )
                          </span>
                        ) : (
                          <span className="text-dark-brown-muted">Tidak terbatas</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          <button
                            type="button"
                            disabled={busyId === u.id}
                            onClick={() =>
                              updatePlan({
                                userId: u.id,
                                planType: "personal",
                                invitationLimit: 1,
                                extendDays: 180,
                                label: `${u.email} diaktifkan ke Paket Mempelai (1 undangan, aktif 6 bulan)`,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-champagne bg-white px-2.5 py-1.5 text-[11px] font-medium text-dark-brown hover:border-soft-gold disabled:opacity-40"
                          >
                            <UserCheck className="h-3 w-3" />
                            Mempelai (1)
                          </button>

                          <button
                            type="button"
                            disabled={busyId === u.id}
                            onClick={() =>
                              updatePlan({
                                userId: u.id,
                                planType: "vip",
                                invitationLimit: 1,
                                extendDays: 365,
                                label: `${u.email} diaktifkan ke Paket VIP Terima Beres (aktif 12 bulan)`,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-dusty-rose/60 bg-dusty-rose-soft/60 px-2.5 py-1.5 text-[11px] font-medium text-dark-brown hover:bg-dusty-rose-soft disabled:opacity-40"
                          >
                            <Sparkles className="h-3 w-3" />
                            VIP
                          </button>

                          <button
                            type="button"
                            disabled={busyId === u.id}
                            onClick={() =>
                              updatePlan({
                                userId: u.id,
                                planType: "agency",
                                invitationLimit: 999,
                                extendDays: 30,
                                label: `${u.email} aktif/diperpanjang Paket Partner Jasa (+30 hari)`,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-dark-brown px-2.5 py-1.5 text-[11px] font-medium text-ivory hover:bg-dark-brown-deep disabled:opacity-40"
                          >
                            {u.plan_type === "agency" ? (
                              <CalendarPlus className="h-3 w-3 text-soft-gold-light" />
                            ) : (
                              <Crown className="h-3 w-3 text-soft-gold-light" />
                            )}
                            Partner +30hr
                          </button>

                          {/* Hapus akun: tidak tampil untuk diri sendiri & Super Admin lain */}
                          {u.id !== currentUserId &&
                            u.role !== "super_admin" &&
                            (confirmDeleteId === u.id ? (
                              <div
                                ref={confirmRef}
                                className="flex flex-col items-end gap-1.5"
                              >
                                <p className="max-w-56 text-right text-[11px] leading-snug text-red-600">
                                  Akun {u.email} dan semua undangannya (
                                  {u.invitation_count}) akan dihapus
                                  permanen. Tindakan ini tidak bisa
                                  dibatalkan.
                                </p>
                                <div className="flex gap-1.5">
                                  <button
                                    type="button"
                                    disabled={busyId === u.id}
                                    onClick={() => void deleteUser(u)}
                                    className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-red-700 disabled:opacity-40"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                    Ya, Hapus Permanen
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-champagne bg-white px-2.5 py-1.5 text-[11px] font-medium text-dark-brown hover:border-soft-gold"
                                  >
                                    <X className="h-3 w-3" />
                                    Batal
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <button
                                type="button"
                                disabled={busyId === u.id}
                                onClick={() => setConfirmDeleteId(u.id)}
                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-red-600 hover:bg-red-50 disabled:opacity-40"
                              >
                                <Trash2 className="h-3 w-3" />
                                Hapus
                              </button>
                            ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
