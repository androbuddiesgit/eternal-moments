"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Ban,
  CalendarPlus,
  CheckCircle2,
  ChevronDown,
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

interface AdminUserInvitation {
  id: string;
  owner_id: string;
  title: string;
  slug: string;
  status: string;
}

interface AdminUserRow extends Profile {
  invitation_count: number;
  invitations: AdminUserInvitation[];
  latest_order: { package_name: string; status: string } | null;
}

interface ConfirmAction {
  kind: "activate" | "deactivate" | "expiry";
  userId: string;
  planType: PlanType;
  invitationLimit: number;
  extendDays?: number;
  clearExpiry?: boolean;
  revokeInvitations?: boolean;
  setExpiry?: string;
  label: string;
}

const PLAN_FILTERS: { value: PlanType | "all"; label: string }[] = [
  { value: "all", label: "Semua paket" },
  { value: "free", label: "Trial" },
  { value: "personal", label: "Mempelai" },
  { value: "vip", label: "VIP" },
  { value: "agency", label: "Partner" },
];

export function SuperAdminPanel() {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<PlanType | "all">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [expiryDates, setExpiryDates] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction | null>(
    null
  );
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
      setTotal(
        typeof payload.total === "number"
          ? payload.total
          : (payload.users || []).length
      );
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
    revokeInvitations?: boolean;
    setExpiry?: string;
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
          revokeInvitations: params.revokeInvitations,
          setExpiry: params.setExpiry,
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
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setBusyId(null);
      setConfirmAction(null);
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
      setTotal((prev) => (prev === null ? null : Math.max(0, prev - 1)));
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

  const searchLower = search.toLowerCase();
  const filtered = users.filter(
    (u) =>
      (planFilter === "all" || u.plan_type === planFilter) &&
      ((u.full_name || "").toLowerCase().includes(searchLower) ||
        u.email.toLowerCase().includes(searchLower) ||
        (u.custom_brand_name || "").toLowerCase().includes(searchLower))
  );
  const isFiltering = search.trim() !== "" || planFilter !== "all";

  // Tombol aktivasi disembunyikan untuk akun admin sendiri (API juga
  // menolaknya dengan 403) dan untuk Super Admin lain.
  const canChangePlan = (u: AdminUserRow) =>
    u.id !== currentUserId && u.role !== "super_admin";

  function renderConfirmBlock(action: ConfirmAction) {
    return (
      <div className="flex flex-col items-end gap-1.5">
        <p className="max-w-56 text-right text-[11px] leading-snug text-dark-brown">
          {action.label}
        </p>
        <div className="flex gap-1.5">
          <button
            type="button"
            disabled={busyId === action.userId}
            onClick={() => void updatePlan(action)}
            className="inline-flex items-center gap-1 rounded-lg bg-dark-brown px-2.5 py-1.5 text-[11px] font-medium text-ivory hover:bg-dark-brown-deep disabled:opacity-40"
          >
            <CheckCircle2 className="h-3 w-3" />
            {action.kind === "deactivate"
              ? "Ya, Nonaktifkan"
              : action.kind === "expiry"
                ? "Ya, Set Tanggal"
                : "Ya, Aktifkan"}
          </button>
          <button
            type="button"
            onClick={() => setConfirmAction(null)}
            className="inline-flex items-center gap-1 rounded-lg border border-champagne bg-white px-2.5 py-1.5 text-[11px] font-medium text-dark-brown hover:border-soft-gold"
          >
            <X className="h-3 w-3" />
            Batal
          </button>
        </div>
      </div>
    );
  }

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
          disabled={loading || busyId !== null}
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
          <div className="flex w-full max-w-xl flex-wrap items-center gap-2">
            <div className="relative w-full max-w-sm flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari email, nama, atau brand partner..."
                className="input-luxury pl-10"
              />
            </div>
            <select
              value={planFilter}
              onChange={(e) =>
                setPlanFilter(e.target.value as PlanType | "all")
              }
              aria-label="Filter berdasarkan paket"
              className="input-luxury w-auto"
            >
              {PLAN_FILTERS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
          <span className="text-xs text-dark-brown-muted">
            {loading
              ? "Memuat…"
              : isFiltering
                ? `${filtered.length} dari ${total ?? users.length} akun`
                : `Total ${total ?? users.length} akun terdaftar`}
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
                  <th className="px-5 py-3.5">Pembayaran</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-champagne/50">
                {filtered.map((u) => {
                  const daysLeft = getRemainingDays(u.subscription_ends_at);
                  const isExpired = daysLeft !== null && daysLeft < 0;
                  const expanded = expandedId === u.id;
                  const armed = (kind: ConfirmAction["kind"]) =>
                    confirmAction?.userId === u.id &&
                    confirmAction.kind === kind;
                  return (
                    <React.Fragment key={u.id}>
                      <tr className="hover:bg-ivory/50">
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
                        <td className="px-5 py-4 text-xs">
                          {!u.latest_order ? (
                            <span className="text-dark-brown-muted">—</span>
                          ) : u.latest_order.status === "paid" ? (
                            <span className="font-medium text-emerald-700">
                              Lunas
                            </span>
                          ) : u.latest_order.status === "cancelled" ? (
                            <span className="text-dark-brown-muted">
                              Batal — {u.latest_order.package_name}
                            </span>
                          ) : (
                            <span className="font-medium text-amber-700">
                              Pending — {u.latest_order.package_name}
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex flex-wrap items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedId(expanded ? null : u.id)
                              }
                              className="inline-flex items-center gap-1 rounded-lg border border-champagne bg-white px-2.5 py-1.5 text-[11px] font-medium text-dark-brown hover:border-soft-gold disabled:opacity-40"
                            >
                              <ChevronDown
                                className={`h-3 w-3 transition-transform ${expanded ? "rotate-180" : ""}`}
                              />
                              Detail
                            </button>

                            {canChangePlan(u) && (
                              <>
                                {armed("activate") &&
                                confirmAction?.planType === "personal" ? (
                                  renderConfirmBlock(confirmAction)
                                ) : (
                                  <button
                                    type="button"
                                    disabled={busyId === u.id}
                                    onClick={() =>
                                      setConfirmAction({
                                        kind: "activate",
                                        userId: u.id,
                                        planType: "personal",
                                        invitationLimit: 1,
                                        extendDays: 180,
                                        label: `Aktifkan ${u.email} ke Paket Mempelai (1 undangan, aktif 6 bulan)?`,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg border border-champagne bg-white px-2.5 py-1.5 text-[11px] font-medium text-dark-brown hover:border-soft-gold disabled:opacity-40"
                                  >
                                    <UserCheck className="h-3 w-3" />
                                    Mempelai (1)
                                  </button>
                                )}

                                {armed("activate") &&
                                confirmAction?.planType === "vip" ? (
                                  renderConfirmBlock(confirmAction)
                                ) : (
                                  <button
                                    type="button"
                                    disabled={busyId === u.id}
                                    onClick={() =>
                                      setConfirmAction({
                                        kind: "activate",
                                        userId: u.id,
                                        planType: "vip",
                                        invitationLimit: 1,
                                        extendDays: 365,
                                        label: `Aktifkan ${u.email} ke Paket VIP Terima Beres (aktif 12 bulan)?`,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg border border-dusty-rose/60 bg-dusty-rose-soft/60 px-2.5 py-1.5 text-[11px] font-medium text-dark-brown hover:bg-dusty-rose-soft disabled:opacity-40"
                                  >
                                    <Sparkles className="h-3 w-3" />
                                    VIP
                                  </button>
                                )}

                                {armed("activate") &&
                                confirmAction?.planType === "agency" ? (
                                  renderConfirmBlock(confirmAction)
                                ) : (
                                  <button
                                    type="button"
                                    disabled={busyId === u.id}
                                    onClick={() =>
                                      setConfirmAction({
                                        kind: "activate",
                                        userId: u.id,
                                        planType: "agency",
                                        invitationLimit: 999,
                                        extendDays: 30,
                                        label: `Aktifkan/perpanjang ${u.email} ke Paket Partner Jasa (+30 hari)?`,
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
                                )}

                                {armed("deactivate") ? (
                                  renderConfirmBlock(confirmAction!)
                                ) : (
                                  <button
                                    type="button"
                                    disabled={busyId === u.id}
                                    onClick={() =>
                                      setConfirmAction({
                                        kind: "deactivate",
                                        userId: u.id,
                                        planType: "free",
                                        invitationLimit: 1,
                                        clearExpiry: true,
                                        revokeInvitations: true,
                                        label: `Nonaktifkan ${u.email}? Paket kembali ke Trial dan semua undangannya ditarik ke draft (tidak lagi tampil publik).`,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-amber-700 hover:bg-amber-50 disabled:opacity-40"
                                  >
                                    <Ban className="h-3 w-3" />
                                    Nonaktifkan
                                  </button>
                                )}
                              </>
                            )}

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

                      {expanded && (
                        <tr className="bg-ivory/60">
                          <td colSpan={6} className="px-5 py-4">
                            <div className="grid gap-4 text-xs sm:grid-cols-3">
                              <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-dark-brown-muted">
                                  Terdaftar
                                </p>
                                <p className="mt-1 text-dark-brown">
                                  {u.created_at
                                    ? formatShortDate(u.created_at)
                                    : "—"}
                                </p>
                                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-dark-brown-muted">
                                  Brand Kustom
                                </p>
                                <p className="mt-1 text-dark-brown">
                                  {u.custom_brand_name || "—"}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-dark-brown-muted">
                                  Undangan ({u.invitations?.length ?? 0})
                                </p>
                                {u.invitations?.length ? (
                                  <ul className="mt-1 space-y-1">
                                    {u.invitations.map((inv) => (
                                      <li
                                        key={inv.id}
                                        className="text-dark-brown-light"
                                      >
                                        {inv.title} (/{inv.slug}) —{" "}
                                        <span className="font-medium text-dark-brown">
                                          {inv.status}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <p className="mt-1 text-dark-brown-muted">
                                    Belum ada undangan.
                                  </p>
                                )}
                              </div>
                              {canChangePlan(u) && (
                                <div>
                                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-dark-brown-muted">
                                    Masa Aktif Kustom
                                  </p>
                                  {armed("expiry") && confirmAction ? (
                                    renderConfirmBlock(confirmAction)
                                  ) : (
                                    <div className="mt-1 flex items-center gap-2">
                                      <input
                                        type="date"
                                        value={expiryDates[u.id] ?? ""}
                                        onChange={(e) =>
                                          setExpiryDates((prev) => ({
                                            ...prev,
                                            [u.id]: e.target.value,
                                          }))
                                        }
                                        aria-label="Tanggal kedaluwarsa kustom"
                                        className="input-luxury w-auto py-1.5 text-xs"
                                      />
                                      <button
                                        type="button"
                                        disabled={
                                          busyId === u.id ||
                                          !expiryDates[u.id]
                                        }
                                        onClick={() =>
                                          setConfirmAction({
                                            kind: "expiry",
                                            userId: u.id,
                                            planType: u.plan_type ?? "free",
                                            invitationLimit:
                                              u.invitation_limit ?? 1,
                                            setExpiry: expiryDates[u.id],
                                            label: `Set masa aktif ${u.email} sampai ${expiryDates[u.id]} (akhir hari WIB)? Paket tetap ${getPlanLabel(u)}.`,
                                          })
                                        }
                                        className="inline-flex items-center gap-1 rounded-lg border border-champagne bg-white px-2.5 py-1.5 text-[11px] font-medium text-dark-brown hover:border-soft-gold disabled:opacity-40"
                                      >
                                        <CalendarPlus className="h-3 w-3" />
                                        Set tanggal
                                      </button>
                                    </div>
                                  )}
                                  <p className="mt-1.5 text-[11px] leading-snug text-dark-brown-muted">
                                    Tanggal disimpan sebagai akhir hari WIB
                                    (23:59). Kosongkan masa aktif lewat
                                    tombol Nonaktifkan.
                                  </p>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="px-5 py-8 text-center text-sm text-dark-brown-muted">
                Tidak ada akun yang cocok dengan filter.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
