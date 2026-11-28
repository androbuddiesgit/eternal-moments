"use client";

import React, { useState } from "react";
import { Download, Search, Trash2 } from "lucide-react";
import type { Invitation, Rsvp } from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { downloadCsv, formatShortDate } from "@/lib/utils";

export function RsvpsManager({
  invitations,
  initialRsvps,
}: {
  invitations: Invitation[];
  initialRsvps: Rsvp[];
}) {
  const [rsvps, setRsvps] = useState<Rsvp[]>(initialRsvps);
  const [invFilter, setInvFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const invMap = new Map(invitations.map((i) => [i.id, i]));

  const filtered = rsvps.filter((r) => {
    const matchInv = invFilter === "all" || r.invitation_id === invFilter;
    const matchStatus =
      statusFilter === "all" || r.attendance === statusFilter;
    const matchSearch =
      r.guest_name.toLowerCase().includes(search.toLowerCase()) ||
      (r.message || "").toLowerCase().includes(search.toLowerCase());
    return matchInv && matchStatus && matchSearch;
  });

  const totalAttending = filtered.filter((r) => r.attendance === "attending");
  const totalHeadcount = totalAttending.reduce(
    (sum, r) => sum + (r.guest_count || 1),
    0
  );

  function handleExport() {
    downloadCsv(
      `rsvp-eternal-moments-${new Date().toISOString().slice(0, 10)}.csv`,
      [
        "Nama Tamu",
        "Undangan",
        "Status Kehadiran",
        "Jumlah Tamu",
        "Catatan",
        "Tanggal Konfirmasi",
      ],
      filtered.map((r) => [
        r.guest_name,
        invMap.get(r.invitation_id)?.title || "",
        r.attendance === "attending" ? "Hadir" : "Tidak Hadir",
        r.guest_count,
        r.message || "",
        formatShortDate(r.created_at),
      ])
    );
  }

  async function handleDelete(id: string) {
    const supabase = createClient();
    const { error } = await supabase.from("rsvps").delete().eq("id", id);
    if (!error) {
      setRsvps((prev) => prev.filter((r) => r.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
            Attendance Tracking
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-dark-brown">
            RSVP Management
          </h1>
          <p className="mt-1 text-sm text-dark-brown-light">
            Total {filtered.length} konfirmasi ·{" "}
            <strong className="text-dark-brown">
              {totalAttending.length} Hadir ({totalHeadcount} orang)
            </strong>
          </p>
        </div>

        <button
          type="button"
          disabled={filtered.length === 0}
          onClick={handleExport}
          className="btn-outline-luxury py-2 text-xs"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama tamu..."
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
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-luxury"
        >
          <option value="all">Semua Kehadiran</option>
          <option value="attending">Hadir</option>
          <option value="not_attending">Tidak Hadir</option>
        </select>
      </div>

      {/* Table */}
      <div className="editorial-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-champagne/70 bg-ivory/75 text-[11px] uppercase tracking-[0.16em] text-dark-brown-muted">
              <tr>
                <th className="px-5 py-3.5">Nama Tamu</th>
                <th className="px-5 py-3.5">Undangan</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Jumlah</th>
                <th className="px-5 py-3.5">Tanggal Konfirmasi</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-champagne/50">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-sm text-dark-brown-muted"
                  >
                    Belum ada data RSVP yang cocok.
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-ivory/50">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-dark-brown">
                        {r.guest_name}
                      </p>
                      {r.message && (
                        <p className="mt-0.5 max-w-xs truncate text-xs text-dark-brown-muted">
                          {r.message}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-dark-brown-light">
                      {invMap.get(r.invitation_id)?.title || "-"}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          r.attendance === "attending"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        {r.attendance === "attending" ? "Hadir" : "Tidak Hadir"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs">
                      {r.attendance === "attending" ? `${r.guest_count} org` : "-"}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-dark-brown-muted">
                      {formatShortDate(r.created_at)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(r.id)}
                        className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
