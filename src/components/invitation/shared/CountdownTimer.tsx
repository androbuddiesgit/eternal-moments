"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeTimeLeft(targetIso: string | null): TimeLeft {
  if (!targetIso) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export type ThemeVariant =
  | "classic"
  | "blossom"
  | "minimalist"
  | "javanese"
  | "emerald"
  | "botanical"
  | "sundanese"
  | "beach"
  | "luxury"
  | "boho"
  | "batak";

export function CountdownTimer({
  targetDate,
  variant = "classic",
  className,
}: {
  targetDate: string | null;
  variant?: ThemeVariant;
  className?: string;
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(targetDate)
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(computeTimeLeft(targetDate));
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const items = [
    { label: "Hari", value: mounted ? timeLeft.days : 0 },
    { label: "Jam", value: mounted ? timeLeft.hours : 0 },
    { label: "Menit", value: mounted ? timeLeft.minutes : 0 },
    { label: "Detik", value: mounted ? timeLeft.seconds : 0 },
  ];

  if (mounted && timeLeft.isPast) {
    return (
      <p
        className={cn(
          "text-center font-serif text-lg italic tracking-wide",
          variant === "minimalist" ? "text-neutral-700" : "text-soft-gold-dark",
          className
        )}
      >
        Hari bahagia kami telah tiba
      </p>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-4 gap-2.5 sm:gap-4",
        variant === "minimalist" && "divide-x divide-neutral-200 gap-0",
        className
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            "flex flex-col items-center justify-center text-center",
            variant === "classic" &&
              "rounded-2xl border border-soft-gold/35 bg-white/75 px-2 py-3.5 shadow-sm backdrop-blur-sm sm:px-5 sm:py-4",
            variant === "blossom" &&
              "rounded-3xl border border-dusty-rose/35 bg-white/80 px-2 py-3.5 shadow-sm backdrop-blur-sm sm:px-5 sm:py-4",
            variant === "minimalist" && "px-3 py-2 sm:px-6",
            variant === "javanese" &&
              "rounded-2xl border border-[#D4AF37]/40 bg-[#261C14]/85 px-2 py-3.5 shadow-lg backdrop-blur-sm sm:px-5 sm:py-4",
            variant === "emerald" &&
              "rounded-t-full rounded-b-xl border border-[#C7A562]/45 bg-[#14332B]/90 px-2 py-4 shadow-md sm:px-5",
            variant === "botanical" &&
              "rounded-2xl border border-[#5A6E58]/30 bg-white/85 px-2 py-3.5 shadow-sm sm:px-5 sm:py-4",
            variant === "sundanese" &&
              "rounded-2xl border border-[#C9A227]/40 bg-[#451515]/85 px-2 py-3.5 shadow-lg backdrop-blur-sm sm:px-5 sm:py-4",
            variant === "beach" &&
              "rounded-3xl border border-[#1F5F6B]/25 bg-white/85 px-2 py-3.5 shadow-sm backdrop-blur-sm sm:px-5 sm:py-4",
            variant === "luxury" &&
              "border border-[#C6A15B]/35 bg-[#17171B]/90 px-2 py-3.5 shadow-lg backdrop-blur-sm sm:px-5 sm:py-4",
            variant === "boho" &&
              "rounded-3xl border border-[#B4663A]/35 bg-white/85 px-2 py-3.5 shadow-sm backdrop-blur-sm sm:px-5 sm:py-4",
            variant === "batak" &&
              "rounded-3xl border border-[#8B1E1E]/35 bg-white/85 px-2 py-3.5 shadow-sm backdrop-blur-sm sm:px-5 sm:py-4"
          )}
        >
          <span
            className={cn(
              "font-display text-2xl font-medium tabular-nums sm:text-3xl",
              variant === "classic" && "text-dark-brown",
              variant === "blossom" && "text-[#543E3E]",
              variant === "minimalist" && "text-neutral-900 font-light",
              variant === "javanese" && "text-[#F5ECD7]",
              variant === "emerald" && "text-[#F4F8F6]",
              variant === "botanical" && "text-[#2E352D]",
              variant === "sundanese" && "text-[#F7EFE3]",
              variant === "beach" && "text-[#23414A]",
              variant === "luxury" && "text-[#F2EDE3] font-light",
              variant === "boho" && "text-[#3E2F23]",
              variant === "batak" && "text-[#1A1210]"
            )}
          >
            {String(item.value).padStart(2, "0")}
          </span>
          <span
            className={cn(
              "mt-1 text-[10px] uppercase tracking-[0.2em]",
              variant === "classic" && "text-soft-gold-dark",
              variant === "blossom" && "text-dusty-rose-dark",
              variant === "minimalist" && "text-neutral-500",
              variant === "javanese" && "text-[#D4AF37]",
              variant === "emerald" && "text-[#C7A562]",
              variant === "botanical" && "text-[#5A6E58]",
              variant === "sundanese" && "text-[#C9A227]",
              variant === "beach" && "text-[#1F5F6B]",
              variant === "luxury" && "text-[#C6A15B]",
              variant === "boho" && "text-[#B4663A]",
              variant === "batak" && "text-[#8B1E1E]"
            )}
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
