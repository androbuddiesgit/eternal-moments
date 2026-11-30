"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { PublicGuestContext } from "@/types/database";
import { cn } from "@/lib/utils";

import type { ThemeVariant } from "./CountdownTimer";

export function RsvpForm({
  invitationId,
  guestContext,
  isDemo = false,
  variant = "classic",
}: {
  invitationId: string;
  guestContext: PublicGuestContext;
  isDemo?: boolean;
  variant?: ThemeVariant;
}) {
  const defaultName =
    guestContext.display_name &&
    guestContext.display_name !== "Bapak/Ibu/Saudara/i"
      ? guestContext.display_name
      : "";

  const [guestName, setGuestName] = useState(defaultName);
  const [attendance, setAttendance] = useState<"attending" | "not_attending">(
    "attending"
  );
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(guestContext.has_rsvped);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFeedback(null);

    if (submitted) return;
    if (guestName.trim().length < 2) {
      setError("Mohon masukkan nama lengkap Anda.");
      return;
    }

    setSubmitting(true);
    try {
      if (isDemo) {
        await new Promise((res) => setTimeout(res, 500));
        setSubmitted(true);
        setFeedback(
          "Terima kasih! Konfirmasi kehadiran Anda telah tercatat (Mode Demo Pratinjau)."
        );
        return;
      }

      const res = await fetch("/api/public/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invitationId,
          guestToken: guestContext.guest_token ?? null,
          guestName: guestName.trim(),
          attendance,
          guestCount: attendance === "attending" ? guestCount : 1,
          message: message.trim() || null,
          website,
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error || "Gagal menyimpan RSVP. Silakan coba lagi.");
        return;
      }

      setSubmitted(true);
      setFeedback(
        payload.message ||
          "Terima kasih! Konfirmasi kehadiran Anda telah berhasil disimpan."
      );
    } catch {
      setError("Koneksi terganggu. Silakan coba beberapa saat lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        className={cn(
          "p-7 text-center",
          variant === "classic" &&
            "rounded-3xl border border-soft-gold/35 bg-white/85 shadow-card",
          variant === "blossom" &&
            "rounded-[2rem] border border-dusty-rose/35 bg-white/90 shadow-card",
          variant === "minimalist" &&
            "border border-neutral-200 bg-neutral-50/80",
          variant === "javanese" &&
            "rounded-3xl border border-[#D4AF37]/40 bg-[#261C14] text-[#F5ECD7] shadow-xl",
          variant === "emerald" &&
            "rounded-3xl border border-[#1D473C]/25 bg-white shadow-card text-[#14332B]",
          variant === "botanical" &&
            "rounded-3xl border border-[#5A6E58]/25 bg-white/90 shadow-card text-[#2E352D]",
          variant === "sundanese" &&
            "rounded-3xl border border-[#C9A227]/40 bg-[#451515] text-[#F7EFE3] shadow-xl",
          variant === "beach" &&
            "rounded-3xl border border-[#1F5F6B]/25 bg-white shadow-card text-[#23414A]",
          variant === "luxury" &&
            "border border-[#C6A15B]/35 bg-[#17171B] text-[#F2EDE3]",
          variant === "boho" &&
            "rounded-3xl border border-[#B4663A]/30 bg-white/90 shadow-card text-[#3E2F23]",
          variant === "batak" &&
            "rounded-3xl border border-[#8B1E1E]/30 bg-white/90 shadow-card text-[#1A1210]"
        )}
      >
        <div
          className={cn(
            "mx-auto flex h-12 w-12 items-center justify-center rounded-full",
            variant === "classic" && "bg-champagne/60 text-soft-gold-dark",
            variant === "blossom" && "bg-dusty-rose-soft text-dusty-rose-dark",
            variant === "minimalist" && "bg-neutral-900 text-white",
            variant === "sundanese" && "bg-[#C9A227]/20 text-[#C9A227]",
            variant === "beach" && "bg-[#1F5F6B]/10 text-[#1F5F6B]",
            variant === "luxury" && "bg-[#C6A15B]/15 text-[#C6A15B]",
            variant === "boho" && "bg-[#B4663A]/15 text-[#B4663A]",
            variant === "batak" && "bg-[#8B1E1E]/15 text-[#8B1E1E]"
          )}
        >
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h4 className="mt-4 font-display text-2xl font-medium">
          Konfirmasi Diterima
        </h4>
        <p className="mt-2 text-sm leading-relaxed opacity-80">
          {feedback ||
            "Terima kasih atas konfirmasi kehadiran Anda. Kami sangat menantikan momen kebersamaan ini."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "space-y-5 p-6 sm:p-8",
        variant === "classic" &&
          "rounded-3xl border border-soft-gold/30 bg-white/85 shadow-card",
        variant === "blossom" &&
          "rounded-[2rem] border border-dusty-rose/35 bg-white/90 shadow-card",
        variant === "minimalist" && "border border-neutral-200 bg-white",
        variant === "javanese" &&
          "rounded-3xl border border-[#D4AF37]/35 bg-[#241A12]/95 text-[#F5ECD7] shadow-xl",
        variant === "emerald" &&
          "rounded-3xl border border-[#1D473C]/20 bg-white shadow-card text-[#14332B]",
        variant === "botanical" &&
          "rounded-3xl border border-[#5A6E58]/25 bg-white/90 shadow-card text-[#2E352D]",
        variant === "sundanese" &&
          "rounded-3xl border border-[#C9A227]/35 bg-[#3A0B0B]/95 text-[#F7EFE3] shadow-xl",
        variant === "beach" &&
          "rounded-3xl border border-[#1F5F6B]/25 bg-white/90 shadow-card text-[#23414A]",
        variant === "luxury" &&
          "border border-[#C6A15B]/35 bg-[#17171B]/95 text-[#F2EDE3]",
        variant === "boho" &&
          "rounded-3xl border border-[#B4663A]/30 bg-white/90 shadow-card text-[#3E2F23]",
        variant === "batak" &&
          "rounded-3xl border border-[#8B1E1E]/30 bg-white/90 shadow-card text-[#1A1210]"
      )}
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="rsvp-website">Website</label>
        <input
          id="rsvp-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label className="label-luxury">Nama Tamu</label>
        <input
          type="text"
          required
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          placeholder="Masukkan nama lengkap Anda"
          className={cn(
            "input-luxury",
            variant === "minimalist" &&
              "rounded-none border-0 border-b border-neutral-300 bg-transparent px-0 focus:ring-0 focus:border-neutral-900"
          )}
        />
      </div>

      <div>
        <label className="label-luxury">Konfirmasi Kehadiran</label>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { value: "attending", label: "Hadir" },
              { value: "not_attending", label: "Tidak Hadir" },
            ] as const
          ).map((opt) => {
            const active = attendance === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setAttendance(opt.value)}
                className={cn(
                  "px-4 py-3 text-sm font-medium transition-all",
                  variant === "minimalist" ? "rounded-none border" : "rounded-xl border",
                  active && variant === "classic" &&
                    "border-soft-gold bg-dark-brown text-ivory",
                  active && variant === "blossom" &&
                    "border-dusty-rose-dark bg-dusty-rose-dark text-white",
                  active && variant === "minimalist" &&
                    "border-neutral-900 bg-neutral-900 text-white",
                  active && variant === "javanese" &&
                    "border-[#D4AF37] bg-[#D4AF37] text-[#1B140E]",
                  active && variant === "emerald" &&
                    "border-[#14332B] bg-[#14332B] text-[#F4F8F6]",
                  active && variant === "botanical" &&
                    "border-[#5A6E58] bg-[#5A6E58] text-[#F6F4EE]",
                  active && variant === "sundanese" &&
                    "border-[#C9A227] bg-[#C9A227] text-[#2E0D0D]",
                  active && variant === "beach" &&
                    "border-[#1F5F6B] bg-[#1F5F6B] text-white",
                  active && variant === "boho" &&
                    "border-[#B4663A] bg-[#B4663A] text-white",
                  active && variant === "batak" &&
                    "border-[#8B1E1E] bg-[#8B1E1E] text-white",
                  active && variant === "luxury" &&
                    "border-[#C6A15B] bg-[#C6A15B] text-[#0D0D0F]",
                  !active &&
                    (variant === "javanese"
                      ? "border-[#D4AF37]/30 bg-[#1B140E]/70 text-[#F5ECD7]/80 hover:border-[#D4AF37]"
                      : variant === "sundanese"
                      ? "border-[#C9A227]/30 bg-[#2E0D0D]/70 text-[#F7EFE3]/80 hover:border-[#C9A227]"
                      : variant === "luxury"
                      ? "border-[#C6A15B]/30 bg-[#0D0D0F]/70 text-[#F2EDE3]/80 hover:border-[#C6A15B]"
                      : "border-champagne-dark/60 bg-white/70 text-dark-brown-light hover:border-soft-gold")
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {attendance === "attending" && (
        <div>
          <label className="label-luxury">Jumlah Tamu</label>
          <select
            value={guestCount}
            onChange={(e) => setGuestCount(Number(e.target.value))}
            className={cn(
              "input-luxury",
              variant === "minimalist" &&
                "rounded-none border-0 border-b border-neutral-300 bg-transparent px-0 focus:ring-0 focus:border-neutral-900"
            )}
          >
            {Array.from(
              { length: Math.min(Math.max(guestContext.max_guests || 2, 4), 10) },
              (_, i) => i + 1
            ).map((num) => (
              <option key={num} value={num}>
                {num} Orang
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="label-luxury">Catatan Opsional</label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Contoh: Hadir bersama pasangan / permintaan khusus..."
          className={cn(
            "input-luxury resize-none",
            variant === "minimalist" &&
              "rounded-none border-0 border-b border-neutral-300 bg-transparent px-0 focus:ring-0 focus:border-neutral-900"
          )}
        />
      </div>

      {error && (
        <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 py-3.5 text-sm font-medium tracking-wide transition-all disabled:opacity-50",
          variant === "classic" &&
            "rounded-full bg-dark-brown text-ivory hover:bg-dark-brown-deep",
          variant === "blossom" &&
            "rounded-full bg-dusty-rose-dark text-white hover:bg-[#8E5F5F]",
          variant === "minimalist" &&
            "rounded-none bg-neutral-900 text-white hover:bg-neutral-800 uppercase tracking-[0.18em] text-xs",
          variant === "javanese" &&
            "rounded-full bg-[#D4AF37] text-[#1B140E] hover:bg-[#E6C87A] font-semibold",
          variant === "emerald" &&
            "rounded-full bg-[#14332B] text-[#F4F8F6] hover:bg-[#1D473C]",
          variant === "botanical" &&
            "rounded-full bg-[#5A6E58] text-[#F6F4EE] hover:bg-[#495B47]",
          variant === "sundanese" &&
            "rounded-full bg-[#C9A227] text-[#2E0D0D] hover:bg-[#E3C766] font-semibold",
          variant === "beach" &&
            "rounded-full bg-[#1F5F6B] text-white hover:bg-[#2E6E7E]",
          variant === "boho" &&
            "rounded-full bg-[#B4663A] text-white hover:bg-[#8F4B2A]",
          variant === "batak" &&
            "rounded-full bg-[#8B1E1E] text-white hover:bg-[#5E1414]",
          variant === "luxury" &&
            "bg-[#C6A15B] text-[#0D0D0F] hover:bg-[#D9BC7E] uppercase tracking-[0.18em] text-xs font-semibold"
        )}
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Mengirim Konfirmasi...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Kirim Konfirmasi Kehadiran
          </>
        )}
      </button>
    </form>
  );
}
