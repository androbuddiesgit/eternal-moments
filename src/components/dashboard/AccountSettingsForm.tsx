"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Save, Shield } from "lucide-react";
import type { Profile } from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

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
  const [newPassword, setNewPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const canWhiteLabel =
    profile?.plan_type === "agency" || profile?.role === "super_admin";

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured() || !profile) return;
    setSavingProfile(true);
    setStatusMsg(null);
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

      setStatusMsg(
        error ? error.message : "Profil akun berhasil diperbarui."
      );
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleUpdatePassword(e: React.FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured() || newPassword.length < 8) {
      setStatusMsg("Kata sandi baru minimal 8 karakter.");
      return;
    }
    setSavingPassword(true);
    setStatusMsg(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (!error) {
        setNewPassword("");
        setStatusMsg("Kata sandi berhasil diperbarui.");
      } else {
        setStatusMsg(error.message);
      }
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

      {statusMsg && (
        <div className="flex items-center gap-2 rounded-2xl border border-soft-gold/40 bg-champagne/35 px-4 py-3 text-sm text-dark-brown">
          <CheckCircle2 className="h-4 w-4 text-soft-gold-dark" />
          <span>{statusMsg}</span>
        </div>
      )}

      <form onSubmit={handleSaveProfile} className="editorial-card space-y-4 p-6">
        <h2 className="font-display text-xl font-medium text-dark-brown">
          Informasi Profil
        </h2>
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
        <div>
          <label className="label-luxury">Kata Sandi Baru (Minimal 8 Karakter)</label>
          <input
            type="password"
            minLength={8}
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="••••••••"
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
