"use client";

import React, { useRef, useState } from "react";
import QRCode from "qrcode";
import {
  Check,
  Copy,
  Download,
  Loader2,
  Pencil,
  Plus,
  QrCode,
  Search,
  Send,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { Guest, Invitation } from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { buildWhatsAppShareUrl, downloadCsv, getSiteUrl } from "@/lib/utils";

export function GuestsManager({
  invitations,
  initialGuests,
}: {
  invitations: Invitation[];
  initialGuests: Guest[];
}) {
  const csvInputRef = useRef<HTMLInputElement | null>(null);
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [selectedInvId, setSelectedInvId] = useState<string>(
    invitations[0]?.id || ""
  );
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [groupName, setGroupName] = useState("");
  const [maxGuests, setMaxGuests] = useState(2);
  const [saving, setSaving] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [qrModal, setQrModal] = useState<{
    guestName: string;
    url: string;
    dataUrl: string;
  } | null>(null);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);

  const invMap = new Map(invitations.map((i) => [i.id, i]));

  const filtered = guests.filter((g) => {
    const matchInv = !selectedInvId || g.invitation_id === selectedInvId;
    const matchSearch =
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      (g.group_name || "").toLowerCase().includes(search.toLowerCase()) ||
      (g.phone || "").includes(search);
    return matchInv && matchSearch;
  });

  function buildGuestUrl(guest: Guest): string {
    const inv = invMap.get(guest.invitation_id);
    const slug = inv?.slug || "undangan";
    return `${getSiteUrl()}/${slug}/${guest.guest_token}`;
  }

  async function handleAddGuest(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedInvId || !name.trim()) return;

    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/dashboard/guests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invitationId: selectedInvId,
          name: name.trim(),
          phone: phone.trim() || null,
          group_name: groupName.trim() || null,
          max_guests: maxGuests,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setMessage(payload.error || "Gagal menambah tamu.");
        return;
      }
      setGuests((prev) => [...(payload.guests as Guest[]), ...prev]);
      setName("");
      setPhone("");
      setGroupName("");
      setMessage("Tamu berhasil ditambahkan beserta URL personal & QR Code.");
    } finally {
      setSaving(false);
    }
  }

  async function handleCsvImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !selectedInvId) return;

    setSaving(true);
    setMessage(null);
    try {
      const text = await file.text();
      const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length < 1) return;

      // Skip header if first row contains "nama" or "name"
      const startIdx = /name|nama/i.test(lines[0]) ? 1 : 0;
      const parsedGuests = lines
        .slice(startIdx)
        .map((line) => {
          const cols = line.split(",").map((c) => c.replace(/^"|"$/g, "").trim());
          return {
            name: cols[0] || "",
            phone: cols[1] || null,
            group_name: cols[2] || null,
            max_guests: Number(cols[3]) || 2,
          };
        })
        .filter((g) => g.name.length >= 2);

      if (parsedGuests.length === 0) {
        setMessage("Tidak ada baris tamu valid ditemukan di CSV.");
        return;
      }

      const res = await fetch("/api/dashboard/guests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invitationId: selectedInvId,
          guests: parsedGuests,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setMessage(payload.error || "Gagal mengimpor CSV.");
        return;
      }

      setGuests((prev) => [...(payload.guests as Guest[]), ...prev]);
      setMessage(`${payload.guests.length} tamu berhasil diimpor dari CSV.`);
    } finally {
      setSaving(false);
      if (csvInputRef.current) csvInputRef.current.value = "";
    }
  }

  function handleCsvExport() {
    downloadCsv(
      `daftar-tamu-${new Date().toISOString().slice(0, 10)}.csv`,
      ["Nama Tamu", "Telepon", "Grup", "Maks Tamu", "URL Personal"],
      filtered.map((g) => [
        g.name,
        g.phone || "",
        g.group_name || "",
        g.max_guests,
        buildGuestUrl(g),
      ])
    );
  }

  async function handleCopyUrl(guest: Guest) {
    await navigator.clipboard.writeText(buildGuestUrl(guest));
    setCopiedId(guest.id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  async function openQrModal(guest: Guest) {
    const url = buildGuestUrl(guest);
    const dataUrl = await QRCode.toDataURL(url, {
      width: 360,
      margin: 2,
      color: { dark: "#44382F", light: "#F8F5EF" },
    });
    setQrModal({ guestName: guest.name, url, dataUrl });
  }

  async function deleteGuest(id: string) {
    const supabase = createClient();
    const { error } = await supabase.from("guests").delete().eq("id", id);
    if (!error) {
      setGuests((prev) => prev.filter((g) => g.id !== id));
    }
  }

  async function handleSaveEditGuest(e: React.FormEvent) {
    e.preventDefault();
    if (!editingGuest || !editingGuest.name.trim()) return;
    setSavingEdit(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("guests")
        .update({
          name: editingGuest.name.trim(),
          phone: editingGuest.phone?.trim() || null,
          group_name: editingGuest.group_name?.trim() || null,
          max_guests: Math.min(20, Math.max(1, Number(editingGuest.max_guests) || 2)),
        })
        .eq("id", editingGuest.id);

      if (!error) {
        setGuests((prev) =>
          prev.map((g) => (g.id === editingGuest.id ? editingGuest : g))
        );
        setEditingGuest(null);
        setMessage("Data tamu berhasil diperbarui.");
      } else {
        setMessage(error.message);
      }
    } finally {
      setSavingEdit(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
            Personalized Invitations
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-dark-brown">
            Guest Management
          </h1>
          <p className="mt-1 text-sm text-dark-brown-light">
            Kelola daftar tamu, impor/ekspor CSV, salin URL personal, dan buat QR Code unik.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            ref={csvInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleCsvImport}
            className="hidden"
          />
          <button
            type="button"
            disabled={!selectedInvId || saving}
            onClick={() => csvInputRef.current?.click()}
            className="btn-outline-luxury py-2 text-xs"
          >
            <Upload className="h-3.5 w-3.5" />
            Import CSV
          </button>
          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={handleCsvExport}
            className="btn-outline-luxury py-2 text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {invitations.length === 0 ? (
        <div className="editorial-card p-8 text-center text-sm text-dark-brown-light">
          Buat undangan terlebih dahulu sebelum menambahkan tamu.
        </div>
      ) : (
        <>
          {/* Add Guest Card */}
          <form onSubmit={handleAddGuest} className="editorial-card space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label className="label-luxury">Undangan</label>
                <select
                  value={selectedInvId}
                  onChange={(e) => setSelectedInvId(e.target.value)}
                  className="input-luxury"
                >
                  {invitations.map((inv) => (
                    <option key={inv.id} value={inv.id}>
                      {inv.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-luxury">Nama Tamu *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Budi Santoso & Pasangan"
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">WhatsApp / HP</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08123456789"
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Grup</label>
                <input
                  type="text"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="Keluarga / Kantor"
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Kuota Tamu</label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={maxGuests}
                  onChange={(e) => setMaxGuests(Number(e.target.value))}
                  className="input-luxury"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-dark-brown-muted">
                Format CSV: <code>Nama,Telepon,Grup,Kuota</code>
              </p>
              <button type="submit" disabled={saving} className="btn-luxury py-2 text-xs">
                {saving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
                Tambah Tamu
              </button>
            </div>
            {message && (
              <p className="text-xs font-medium text-soft-gold-dark">{message}</p>
            )}
          </form>

          {/* Search & Table */}
          <div className="editorial-card overflow-hidden">
            <div className="border-b border-champagne/70 p-4">
              <div className="relative max-w-sm">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nama tamu atau grup..."
                  className="input-luxury pl-10"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-champagne/70 bg-ivory/75 text-[11px] uppercase tracking-[0.16em] text-dark-brown-muted">
                  <tr>
                    <th className="px-5 py-3.5">Nama Tamu</th>
                    <th className="px-5 py-3.5">Grup</th>
                    <th className="px-5 py-3.5">Kuota</th>
                    <th className="px-5 py-3.5">Status Buka</th>
                    <th className="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-champagne/50">
                  {filtered.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-10 text-center text-sm text-dark-brown-muted"
                      >
                        Belum ada tamu pada undangan ini.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((guest) => (
                      <tr key={guest.id} className="hover:bg-ivory/50">
                        <td className="px-5 py-3.5">
                          <p className="font-medium text-dark-brown">
                            {guest.name}
                          </p>
                          {guest.phone && (
                            <p className="text-xs text-dark-brown-muted">
                              {guest.phone}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-dark-brown-light">
                          {guest.group_name || "-"}
                        </td>
                        <td className="px-5 py-3.5 text-xs">
                          {guest.max_guests} org
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                              guest.opened_at
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-champagne/45 text-dark-brown-light"
                            }`}
                          >
                            {guest.opened_at ? "Sudah dibuka" : "Belum dibuka"}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-end gap-1.5">
                            <a
                              href={buildWhatsAppShareUrl({
                                phone: guest.phone,
                                guestName: guest.name,
                                invitationTitle:
                                  invMap.get(guest.invitation_id)?.title ||
                                  "Undangan Pernikahan",
                                guestUrl: buildGuestUrl(guest),
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Kirim via WhatsApp"
                              className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50/70 px-2.5 py-1.5 text-xs text-emerald-700 hover:bg-emerald-100"
                            >
                              <Send className="h-3.5 w-3.5" />
                              WA
                            </a>
                            <button
                              type="button"
                              onClick={() => handleCopyUrl(guest)}
                              className="inline-flex items-center gap-1 rounded-lg border border-champagne bg-white px-2.5 py-1.5 text-xs text-dark-brown hover:border-soft-gold"
                            >
                              {copiedId === guest.id ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                                  Disalin
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Link
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => openQrModal(guest)}
                              className="inline-flex items-center gap-1 rounded-lg border border-champagne bg-white px-2.5 py-1.5 text-xs text-dark-brown hover:border-soft-gold"
                            >
                              <QrCode className="h-3.5 w-3.5" />
                              QR
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingGuest({ ...guest })}
                              title="Edit Tamu"
                              className="rounded-lg border border-champagne bg-white p-1.5 text-dark-brown-light hover:border-soft-gold hover:text-dark-brown"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteGuest(guest.id)}
                              title="Hapus Tamu"
                              className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Edit Guest Modal */}
      {editingGuest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setEditingGuest(null)}
        >
          <form
            onSubmit={handleSaveEditGuest}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-4 rounded-3xl border border-champagne bg-ivory p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-medium text-dark-brown">
                Edit Data Tamu
              </h3>
              <button
                type="button"
                onClick={() => setEditingGuest(null)}
                className="rounded-lg p-1 text-dark-brown-muted hover:bg-champagne/40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div>
              <label className="label-luxury">Nama Tamu *</label>
              <input
                type="text"
                required
                value={editingGuest.name}
                onChange={(e) =>
                  setEditingGuest({ ...editingGuest, name: e.target.value })
                }
                className="input-luxury"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="label-luxury">WhatsApp / HP</label>
                <input
                  type="text"
                  value={editingGuest.phone || ""}
                  onChange={(e) =>
                    setEditingGuest({ ...editingGuest, phone: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Grup</label>
                <input
                  type="text"
                  value={editingGuest.group_name || ""}
                  onChange={(e) =>
                    setEditingGuest({
                      ...editingGuest,
                      group_name: e.target.value,
                    })
                  }
                  className="input-luxury"
                />
              </div>
            </div>
            <div>
              <label className="label-luxury">Kuota Tamu</label>
              <input
                type="number"
                min={1}
                max={20}
                value={editingGuest.max_guests}
                onChange={(e) =>
                  setEditingGuest({
                    ...editingGuest,
                    max_guests: Number(e.target.value),
                  })
                }
                className="input-luxury"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingGuest(null)}
                className="btn-outline-luxury py-2 text-xs"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="btn-luxury py-2 text-xs"
              >
                {savingEdit ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  "Simpan Perubahan"
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* QR Code Modal */}
      {qrModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setQrModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-champagne bg-ivory p-6 text-center shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em] text-soft-gold-dark">
                Personal QR Code
              </p>
              <button
                type="button"
                onClick={() => setQrModal(null)}
                className="rounded-lg p-1 text-dark-brown-muted hover:bg-champagne/40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h3 className="mt-2 font-display text-2xl font-medium text-dark-brown">
              {qrModal.guestName}
            </h3>
            <div className="my-5 flex justify-center">
              <img
                src={qrModal.dataUrl}
                alt={`QR ${qrModal.guestName}`}
                className="h-60 w-60 rounded-2xl border border-champagne bg-white p-2 shadow-card"
              />
            </div>
            <p className="break-all text-[11px] text-dark-brown-muted">
              {qrModal.url}
            </p>
            <a
              href={qrModal.dataUrl}
              download={`qr-${qrModal.guestName.toLowerCase().replace(/\s+/g, "-")}.png`}
              className="btn-luxury mt-5 w-full py-2.5 text-xs"
            >
              <Download className="h-4 w-4" />
              Unduh QR Code (PNG)
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
