"use client";

import React, { useState } from "react";
import { Check, Copy, CreditCard, Gift, MapPin, QrCode } from "lucide-react";
import type { WeddingGift } from "@/types/database";
import { cn } from "@/lib/utils";

import type { ThemeVariant } from "./CountdownTimer";

export function GiftSection({
  gifts,
  variant = "classic",
}: {
  gifts: WeddingGift[];
  variant?: ThemeVariant;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopy(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value.replace(/\s+/g, ""));
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Fallback
    }
  }

  async function handleCopyText(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Fallback
    }
  }

  if (gifts.length === 0) return null;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {gifts.map((gift) => {
        const isCopied = copiedId === gift.id;
        return (
          <div
            key={gift.id}
            className={cn(
              "flex flex-col justify-between p-6 transition-all",
              variant === "classic" &&
                "rounded-3xl border border-soft-gold/30 bg-white/85 shadow-card",
              variant === "blossom" &&
                "rounded-[1.8rem] border border-dusty-rose/30 bg-white/90 shadow-card",
              variant === "minimalist" &&
                "border border-neutral-200 bg-white",
              variant === "javanese" &&
                "rounded-3xl border border-[#D4AF37]/40 bg-[#241A12] text-[#F5ECD7] shadow-xl",
              variant === "emerald" &&
                "rounded-3xl border border-[#1D473C]/20 bg-white text-[#14332B] shadow-card",
              variant === "botanical" &&
                "rounded-3xl border border-[#5A6E58]/25 bg-white/90 text-[#2E352D] shadow-card",
              variant === "sundanese" &&
                "rounded-3xl border border-[#C9A227]/40 bg-[#451515] text-[#F7EFE3] shadow-xl",
              variant === "beach" &&
                "rounded-3xl border border-[#1F5F6B]/20 bg-white text-[#23414A] shadow-card",
              variant === "luxury" &&
                "border border-[#C6A15B]/35 bg-[#17171B] text-[#F2EDE3]",
              variant === "boho" &&
                "rounded-3xl border border-[#B4663A]/30 bg-white/90 text-[#3E2F23] shadow-card",
              variant === "batak" &&
                "rounded-3xl border border-[#8B1E1E]/30 bg-white/90 text-[#1A1210] shadow-card"
            )}
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em]",
                    variant === "classic" && "text-soft-gold-dark",
                    variant === "blossom" && "text-dusty-rose-dark",
                    variant === "minimalist" && "text-neutral-500",
                    variant === "sundanese" && "text-[#C9A227]",
                    variant === "beach" && "text-[#1F5F6B]",
                    variant === "luxury" && "text-[#C6A15B]",
                    variant === "boho" && "text-[#B4663A]",
                    variant === "batak" && "text-[#8B1E1E]"
                  )}
                >
                  {gift.gift_type === "address" ? (
                    <MapPin className="h-3.5 w-3.5" />
                  ) : gift.gift_type === "qris" ? (
                    <QrCode className="h-3.5 w-3.5" />
                  ) : (
                    <CreditCard className="h-3.5 w-3.5" />
                  )}
                  {gift.gift_type === "address"
                    ? "Kirim Kado"
                    : gift.gift_type === "qris"
                    ? "QRIS Digital"
                    : "Transfer Digital"}
                </span>
                <Gift className="h-4 w-4 opacity-40" />
              </div>

              <h4 className="mt-3 font-display text-xl font-medium">
                {gift.provider_name}
              </h4>

              {gift.account_number && (
                <p className="mt-3 font-mono text-lg font-semibold tracking-wider">
                  {gift.account_number}
                </p>
              )}

              {gift.account_holder && (
                <p className="mt-1 text-sm opacity-75">
                  a.n. {gift.account_holder}
                </p>
              )}

              {gift.qris_image_url && (
                <div className="mt-4 overflow-hidden rounded-xl border border-champagne bg-white p-2">
                  <img
                    src={gift.qris_image_url}
                    alt={`QRIS ${gift.provider_name}`}
                    loading="lazy"
                    className="mx-auto max-h-52 w-auto object-contain"
                  />
                </div>
              )}

              {gift.shipping_address && (
                <p className="mt-3 text-sm leading-relaxed opacity-85">
                  {gift.shipping_address}
                </p>
              )}

              {gift.notes && (
                <p className="mt-2 text-xs opacity-60">{gift.notes}</p>
              )}
            </div>

            {(gift.account_number || gift.shipping_address) && (
              <button
                type="button"
                onClick={() =>
                  gift.account_number
                    ? handleCopy(gift.id, gift.account_number)
                    : handleCopyText(gift.id, gift.shipping_address || "")
                }
                className={cn(
                  "mt-5 inline-flex w-full items-center justify-center gap-2 py-2.5 text-xs font-medium tracking-wider transition-all",
                  variant === "classic" &&
                    "rounded-full border border-soft-gold/50 bg-ivory hover:bg-champagne/50 text-dark-brown",
                  variant === "blossom" &&
                    "rounded-full border border-dusty-rose/45 bg-dusty-rose-soft/60 hover:bg-dusty-rose-soft text-[#543E3E]",
                  variant === "minimalist" &&
                    "rounded-none border border-neutral-900 bg-transparent hover:bg-neutral-900 hover:text-white text-neutral-900 uppercase",
                  variant === "javanese" &&
                    "rounded-full border border-[#D4AF37] bg-[#D4AF37]/15 hover:bg-[#D4AF37] text-[#F5ECD7] hover:text-[#1B140E]",
                  variant === "emerald" &&
                    "rounded-full border border-[#14332B]/40 bg-[#F4F8F6] hover:bg-[#14332B] hover:text-white text-[#14332B]",
                  variant === "botanical" &&
                    "rounded-full border border-[#5A6E58]/40 bg-[#F6F4EE] hover:bg-[#5A6E58] hover:text-white text-[#2E352D]",
                  variant === "sundanese" &&
                    "rounded-full border border-[#C9A227] bg-[#C9A227]/15 hover:bg-[#C9A227] text-[#F7EFE3] hover:text-[#2E0D0D]",
                  variant === "beach" &&
                    "rounded-full border border-[#1F5F6B]/40 bg-[#F7F1E5] hover:bg-[#1F5F6B] hover:text-white text-[#23414A]",
                  variant === "boho" &&
                    "rounded-full border border-[#B4663A]/40 bg-[#F1E6D6] hover:bg-[#B4663A] hover:text-white text-[#3E2F23]",
                  variant === "batak" &&
                    "rounded-full border border-[#8B1E1E]/40 bg-[#F3E6D3] hover:bg-[#8B1E1E] hover:text-white text-[#1A1210]",
                  variant === "luxury" &&
                    "border border-[#C6A15B] bg-transparent hover:bg-[#C6A15B] hover:text-[#0D0D0F] text-[#F2EDE3] uppercase"
                )}
              >
                {isCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Berhasil Disalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {gift.account_number ? "Salin Nomor Rekening" : "Salin Alamat"}
                  </>
                )}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
