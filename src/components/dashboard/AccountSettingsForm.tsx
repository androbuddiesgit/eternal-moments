"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Save, Shield } from "lucide-react";
import type { Profile } from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type StatusMsg = { kind: "success" | "error"; text: string } | null;

function StatusBanner({ msg }: { msg: StatusMsg }) {
  if (!msg) return null;
  const isError = msg.kind === "error";
  return (
    <div
      className={`flex items-start gap-2 rounded-2xl border px-4 py-3 text-sm ${
        isError
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-emerald-200 bg-emerald-50 text-emerald-800"
      }`}
    >
      {isError ? (
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
      ) : (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
      )}
      <span>{msg.text}</span>
    </div>
  );
}

export function AccountSettingsForm({
  profile,
}: {
  profile: Profile | null;
}) {
  const [fullName, setFullName] = useState(profile?.full_name || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [customBrandName, setCustomBrandName] = useState(
    profile?.custom_brand_name || ""
  );
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [profileMsg, setProfileMsg] = useState<StatusMsg>(null);
  const [passwordMsg, setPasswordMsg] = useState<StatusMsg>(null);

  const canWhiteLabel =
    profile?.plan_type === "agency" || profile?.role === "super_admin";

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured() || !profile) return;
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: fullName.trim(),
          phone: phone.trim() || null,
          ...(canWhiteLabel
            ? { custom_brand_name: customBrandName.trim() || null }
            : {}),
        })
        .eq("id", profile.id);

      setProfileMsg(
        error
          ? { kind: "error", text: error.message }
          : { kind: "success", text: "Profil akun berhasil diperbarui." }
      );
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleUpdatePassword(e: React.FormEvent) {
    e.preventDefault();
    setPasswordMsg(null);

    if (!isSupabaseConfigured() || !profile?.email) {
      setPasswordMsg({
        kind: "error",
        text: "Supabase belum dikonfigurasi.",
      });
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMsg({
        kind: "error",
        text: "Kata sandi baru minimal 8 karakter.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMsg({
        kind: "error",
        text: "Konfirmasi kata sandi tidak cocok dengan kata sandi baru Anda.",
      });
      return;
    }

    setSavingPassword(true);
    try {
      const supabase = createClient();

      // updateUser does NOT verify the current password, so re-authenticate
      // first — otherwise anyone with an unlocked session could change it.
      const { error: reauthError } = await supabase.auth.signInWithPassword({
        email: profile.email,
        password: currentPassword,
      });

      if (reauthError) {
        setPasswordMsg({
          kind: "error",
          text: "Kata sandi saat ini salah. Periksa kembali dan coba lagi.",
        });
        return;
      }

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setPasswordMsg({ kind: "error", text: error.message });
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordMsg({
        kind: "success",
        text: "Kata sandi berhasil diperbarui.",
      });
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
          Studio Preferences
        </p>
        <h1 className="mt-1 font-display text-3xl font-medium text-dark-brown">
          Account Settings
        </h1>
      </div>

      <form onSubmit={handleSaveProfile} className="editorial-card space-y-4 p-6">
        <h2 className="font-display text-xl font-medium text-dark-brown">
          Informasi Profil
        </h2>
        <StatusBanner msg={profileMsg} />
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-luxury">Email Akun</label>
            <input
              type="email"
              disabled
              value={profile?.email || ""}
              className="input-luxury bg-ivory opacity-70"
            />
          </div>
          <div>
            <label className="label-luxury">Nama Lengkap / Studio</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="input-luxury"
            />
          </div>
          <div>
            <label className="label-luxury">Nomor Telepon / WhatsApp</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0812-3456-7890"
              className="input-luxury"
            />
          </div>
          <div>
            <label className="label-luxury">
              White-Label Brand Footer (Khusus Paket Partner)
            </label>
            <input
              type="text"
              disabled={!canWhiteLabel}
              value={customBrandName}
              onChange={(e) => setCustomBrandName(e.target.value)}
              placeholder={
                canWhiteLabel
                  ? "Contoh: Berkah Wedding Digital"
                  : "Upgrade ke Paket Partner untuk ganti brand footer"
              }
              className={`input-luxury ${!canWhiteLabel ? "bg-ivory opacity-65" : ""}`}
            />
          </div>
        </div>
        <button type="submit" disabled={savingProfile} className="btn-luxury py-2.5 text-xs">
          {savingProfile ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Simpan Profil
        </button>
      </form>

      <form
        onSubmit={handleUpdatePassword}
        className="editorial-card space-y-4 p-6"
      >
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-soft-gold-dark" />
          <h2 className="font-display text-xl font-medium text-dark-brown">
            Keamanan Kata Sandi
          </h2>
        </div>
        <StatusBanner msg={passwordMsg} />
        <div>
          <label className="label-luxury">Kata Sandi Saat Ini</label>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="••••••••"
            className="input-luxury max-w-md"
          />
        </div>
        <div>
          <label className="label-luxury">Kata Sandi Baru (Minimal 8 Karakter)</label>
          <input
            type="password"
            minLength={8}
            required
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="••••••••"
            className="input-luxury max-w-md"
          />
        </div>
        <div>
          <label className="label-luxury">Konfirmasi Kata Sandi Baru</label>
          <input
            type="password"
            minLength={8}
            required
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Ulangi kata sandi baru Anda"
            className="input-luxury max-w-md"
          />
        </div>
        <button
          type="submit"
          disabled={savingPassword}
          className="btn-outline-luxury py-2.5 text-xs"
        >
          {savingPassword ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Perbarui Kata Sandi"
          )}
        </button>
      </form>
    </div>
  );
}
