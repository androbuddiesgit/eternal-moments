"use client";

import React, { useState } from "react";
import { Heart, Loader2, MessageSquareHeart, Send } from "lucide-react";
import type { PublicGuestContext, WeddingWish } from "@/types/database";
import { cn, formatRelativeTime } from "@/lib/utils";

import type { ThemeVariant } from "./CountdownTimer";

export function WishesSection({
  invitationId,
  initialWishes,
  guestContext,
  isDemo = false,
  variant = "classic",
}: {
  invitationId: string;
  initialWishes: WeddingWish[];
  guestContext: PublicGuestContext;
  isDemo?: boolean;
  variant?: ThemeVariant;
}) {
  const defaultName =
    guestContext.display_name &&
    guestContext.display_name !== "Bapak/Ibu/Saudara/i"
      ? guestContext.display_name
      : "";

  const [wishes, setWishes] = useState<WeddingWish[]>(initialWishes);
  const [senderName, setSenderName] = useState(defaultName);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (senderName.trim().length < 2 || message.trim().length < 3) {
      setError("Mohon lengkapi nama dan ucapan doa Anda.");
      return;
    }

    setSubmitting(true);
    try {
      if (isDemo) {
        await new Promise((res) => setTimeout(res, 450));
        const demoWish: WeddingWish = {
          id: `demo-wish-${Date.now()}`,
          invitation_id: invitationId,
          guest_id: null,
          sender_name: senderName.trim(),
          message: message.trim(),
          is_approved: true,
          is_featured: false,
          created_at: new Date().toISOString(),
        };
        setWishes((prev) => [demoWish, ...prev]);
        setMessage("");
        setSuccess("Ucapan dan doa restu Anda telah ditambahkan (Mode Demo).");
        return;
      }

      const res = await fetch("/api/public/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invitationId,
          guestToken: guestContext.guest_token ?? null,
          senderName: senderName.trim(),
          message: message.trim(),
          website,
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error || "Gagal mengirim ucapan. Silakan coba lagi.");
        return;
      }

      if (payload.wish) {
        if (payload.wish.is_approved) {
          setWishes((prev) => [payload.wish as WeddingWish, ...prev]);
          setSuccess("Terima kasih! Doa dan ucapan hangat Anda telah terkirim.");
        } else {
          setSuccess(
            "Terima kasih! Ucapan Anda telah terkirim dan akan tampil setelah disetujui pemilik undangan."
          );
        }
      } else {
        setSuccess("Terima kasih! Doa dan ucapan hangat Anda telah terkirim.");
      }
      setMessage("");
    } catch {
      setError("Koneksi terganggu. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Wish Submission Form */}
      <form
        onSubmit={handleSubmit}
        className={cn(
          "space-y-4 p-6 sm:p-7 lg:col-span-5 h-fit",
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
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div>
          <label className="label-luxury">Nama Pengirim</label>
          <input
            type="text"
            required
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Nama Anda atau Keluarga"
            className={cn(
              "input-luxury",
              variant === "minimalist" &&
                "rounded-none border-0 border-b border-neutral-300 bg-transparent px-0 focus:ring-0 focus:border-neutral-900"
            )}
          />
        </div>

        <div>
          <label className="label-luxury">Doa &amp; Ucapan</label>
          <textarea
            rows={4}
            required
            maxLength={600}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan doa restu terbaik untuk kedua mempelai..."
            className={cn(
              "input-luxury resize-none",
              variant === "minimalist" &&
                "rounded-none border-0 border-b border-neutral-300 bg-transparent px-0 focus:ring-0 focus:border-neutral-900"
            )}
          />
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs text-red-700">
            {error}
          </p>
        )}
        {success && (
          <p className="rounded-xl bg-emerald-50 px-3.5 py-2 text-xs text-emerald-800">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={cn(
            "inline-flex w-full items-center justify-center gap-2 py-3 text-sm font-medium transition-all disabled:opacity-50",
            variant === "classic" &&
              "rounded-full bg-soft-gold text-white hover:bg-soft-gold-dark",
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
              Mengirim...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Kirim Ucapan
            </>
          )}
        </button>
      </form>

      {/* Wishes List */}
      <div className="space-y-4 lg:col-span-7">
        {wishes.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-champagne-dark/70 py-14 text-center">
            <MessageSquareHeart className="h-8 w-8 text-soft-gold/70" />
            <p className="mt-3 text-sm opacity-75">
              Jadilah yang pertama menuliskan doa restu untuk kedua mempelai.
            </p>
          </div>
        ) : (
          <div className="max-h-[460px] space-y-3.5 overflow-y-auto pr-1">
            {wishes.map((wish) => (
              <article
                key={wish.id}
                className={cn(
                  "p-5 transition-colors",
                  variant === "classic" &&
                    "rounded-2xl border border-champagne bg-white/80",
                  variant === "blossom" &&
                    "rounded-[1.5rem] border border-dusty-rose/25 bg-white/85",
                  variant === "minimalist" &&
                    "border-b border-neutral-200 bg-transparent px-1 py-4",
                  variant === "javanese" &&
                    "rounded-2xl border border-[#D4AF37]/30 bg-[#241A12]/85 text-[#F5ECD7]",
                  variant === "emerald" &&
                    "rounded-2xl border border-[#1D473C]/15 bg-white text-[#14332B]",
                  variant === "botanical" &&
                    "rounded-2xl border border-[#5A6E58]/20 bg-white/90 text-[#2E352D]",
                  variant === "sundanese" &&
                    "rounded-2xl border border-[#C9A227]/30 bg-[#451515]/85 text-[#F7EFE3]",
                  variant === "beach" &&
                    "rounded-2xl border border-[#1F5F6B]/20 bg-white/90 text-[#23414A]",
                  variant === "luxury" &&
                    "border border-[#C6A15B]/30 bg-[#17171B]/85 text-[#F2EDE3]",
                  variant === "boho" &&
                    "rounded-2xl border border-[#B4663A]/25 bg-white/90 text-[#3E2F23]",
                  variant === "batak" &&
                    "rounded-2xl border border-[#8B1E1E]/25 bg-white/90 text-[#1A1210]"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium",
                        variant === "classic" &&
                          "bg-champagne/60 text-dark-brown",
                        variant === "blossom" &&
                          "bg-dusty-rose-soft text-dusty-rose-dark",
                        variant === "minimalist" &&
                          "bg-neutral-100 text-neutral-800",
                        variant === "sundanese" &&
                          "bg-[#C9A227]/20 text-[#C9A227]",
                        variant === "beach" &&
                          "bg-[#1F5F6B]/10 text-[#1F5F6B]",
                        variant === "luxury" &&
                          "bg-[#C6A15B]/15 text-[#C6A15B]",
                        variant === "boho" &&
                          "bg-[#B4663A]/15 text-[#B4663A]",
                        variant === "batak" &&
                          "bg-[#8B1E1E]/15 text-[#8B1E1E]"
                      )}
                    >
                      {wish.sender_name.slice(0, 1).toUpperCase()}
                    </span>
                    <h4 className="font-serif text-base font-semibold">
                      {wish.sender_name}
                    </h4>
                    {wish.is_featured && (
                      <Heart className="h-3.5 w-3.5 fill-dusty-rose text-dusty-rose" />
                    )}
                  </div>
                  <time className="text-[11px] opacity-55">
                    {formatRelativeTime(wish.created_at)}
                  </time>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed opacity-85">
                  {wish.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
