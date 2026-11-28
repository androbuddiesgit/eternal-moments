"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Receipt,
  RefreshCw,
  X,
} from "lucide-react";
import { formatShortDate } from "@/lib/utils";

type OrderStatus = "pending" | "paid" | "cancelled";

interface AdminOrder {
  id: string;
  user_id: string;
  user_email: string | null;
  package_id: string;
  package_name: string;
  price_label: string;
  status: OrderStatus;
  created_at: string;
  paid_at: string | null;
}

interface ConfirmOrderAction {
  orderId: string;
  action: "mark_paid" | "cancel";
  label: string;
}

const STATUS_LABEL: Record<OrderStatus, string> = {
  pending: "Pending",
  paid: "Lunas",
  cancelled: "Batal",
};

const STATUS_CLASS: Record<OrderStatus, string> = {
  pending:
    "bg-amber-50 text-amber-700 border border-amber-200",
  paid: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  cancelled:
    "bg-champagne/50 text-dark-brown-muted border border-champagne",
};

export function OrdersManager() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<ConfirmOrderAction | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function loadOrders() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard/admin/orders");
      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error || "Gagal memuat daftar pesanan.");
        return;
      }
      setOrders(payload.orders || []);
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadOrders();
  }, []);

  async function runAction(action: ConfirmOrderAction) {
    setBusyId(action.orderId);
    setFeedback(null);
    setError(null);
    try {
      const res = await fetch("/api/dashboard/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: action.orderId,
          action: action.action,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error || "Gagal memproses pesanan.");
        return;
      }
      const updated = payload.order as AdminOrder;
      setOrders((prev) =>
        prev.map((o) =>
          o.id === action.orderId
            ? {
                ...o,
                status: updated.status,
                paid_at: updated.paid_at ?? o.paid_at,
              }
            : o
        )
      );
      setFeedback(
        action.action === "mark_paid"
          ? `Berhasil: pesanan ${updated.package_name} ditandai lunas dan paket pengguna diaktifkan.`
          : `Berhasil: pesanan ${updated.package_name} dibatalkan.`
      );
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setBusyId(null);
      setConfirm(null);
    }
  }

  return (
    <div className="editorial-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-champagne/70 p-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
            <Receipt className="h-3.5 w-3.5" />
            Pesanan Masuk
          </p>
          <p className="mt-1 text-sm text-dark-brown-light">
            Pesanan paket dari pengguna — tandai lunas setelah pembayaran
            dikonfirmasi (paket langsung aktif), atau batalkan.
          </p>
        </div>
        <button
          type="button"
          onClick={loadOrders}
          disabled={loading || busyId !== null}
          className="btn-outline-luxury py-2 text-xs"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Muat Ulang
        </button>
      </div>

      {feedback && (
        <div className="mx-4 mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
      {error && (
        <div className="mx-4 mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-14 text-soft-gold">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : orders.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-dark-brown-muted">
          Belum ada pesanan masuk.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-champagne/70 bg-ivory/75 text-[11px] uppercase tracking-[0.16em] text-dark-brown-muted">
              <tr>
                <th className="px-5 py-3.5">Pesanan</th>
                <th className="px-5 py-3.5">Pengguna</th>
                <th className="px-5 py-3.5">Paket</th>
                <th className="px-5 py-3.5">Harga</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Tanggal</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-champagne/50">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-ivory/50">
                  <td className="px-5 py-4 font-mono text-xs text-dark-brown-muted">
                    #{o.id.slice(0, 8)}
                  </td>
                  <td className="px-5 py-4 text-xs text-dark-brown">
                    {o.user_email ?? "—"}
                  </td>
                  <td className="px-5 py-4 text-xs font-medium text-dark-brown">
                    {o.package_name}
                  </td>
                  <td className="px-5 py-4 text-xs text-dark-brown-light">
                    {o.price_label}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_CLASS[o.status]}`}
                    >
                      {STATUS_LABEL[o.status]}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-dark-brown-light">
                    {formatShortDate(o.created_at)}
                    {o.paid_at && (
                      <span className="block text-[11px] text-dark-brown-muted">
                        Lunas {formatShortDate(o.paid_at)}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    {confirm?.orderId === o.id ? (
                      <div className="flex flex-col items-end gap-1.5">
                        <p className="max-w-56 text-right text-[11px] leading-snug text-dark-brown">
                          {confirm.label}
                        </p>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            disabled={busyId === o.id}
                            onClick={() => void runAction(confirm)}
                            className="inline-flex items-center gap-1 rounded-lg bg-dark-brown px-2.5 py-1.5 text-[11px] font-medium text-ivory hover:bg-dark-brown-deep disabled:opacity-40"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            {confirm.action === "mark_paid"
                              ? "Ya, Tandai Lunas"
                              : "Ya, Batalkan"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirm(null)}
                            className="inline-flex items-center gap-1 rounded-lg border border-champagne bg-white px-2.5 py-1.5 text-[11px] font-medium text-dark-brown hover:border-soft-gold"
                          >
                            <X className="h-3 w-3" />
                            Batal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        {o.status === "pending" && (
                          <button
                            type="button"
                            disabled={busyId === o.id}
                            onClick={() =>
                              setConfirm({
                                orderId: o.id,
                                action: "mark_paid",
                                label: `Tandai pesanan ${o.package_name} (${o.user_email ?? "—"}) lunas? Paket pengguna akan langsung diaktifkan.`,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-dark-brown px-2.5 py-1.5 text-[11px] font-medium text-ivory hover:bg-dark-brown-deep disabled:opacity-40"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            Tandai Lunas
                          </button>
                        )}
                        {o.status === "pending" && (
                          <button
                            type="button"
                            disabled={busyId === o.id}
                            onClick={() =>
                              setConfirm({
                                orderId: o.id,
                                action: "cancel",
                                label: `Batalkan pesanan ${o.package_name} (${o.user_email ?? "—"})?`,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-red-600 hover:bg-red-50 disabled:opacity-40"
                          >
                            <X className="h-3 w-3" />
                            Batalkan
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
