import React from "react";
import { cn } from "@/lib/utils";

export function FloralDivider({
  className,
  color = "#B99A63",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      className={cn("flex items-center justify-center gap-3", className)}
      aria-hidden="true"
    >
      <span
        className="h-px w-12 sm:w-20 opacity-45"
        style={{ backgroundColor: color }}
      />
      <svg
        width="44"
        height="18"
        viewBox="0 0 44 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 opacity-85"
      >
        <path
          d="M22 2C23.6 5.2 26.2 7.4 29.5 9C26.2 10.6 23.6 12.8 22 16C20.4 12.8 17.8 10.6 14.5 9C17.8 7.4 20.4 5.2 22 2Z"
          stroke={color}
          strokeWidth="1.1"
          fill="none"
        />
        <circle cx="22" cy="9" r="1.6" fill={color} />
        <path
          d="M12.5 9C9.5 6.5 5.5 6 2 9C5.5 12 9.5 11.5 12.5 9Z"
          stroke={color}
          strokeWidth="0.9"
          fill="none"
        />
        <path
          d="M31.5 9C34.5 6.5 38.5 6 42 9C38.5 12 34.5 11.5 31.5 9Z"
          stroke={color}
          strokeWidth="0.9"
          fill="none"
        />
      </svg>
      <span
        className="h-px w-12 sm:w-20 opacity-45"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}

export function BotanicalCorner({
  className,
  color = "#C99A9A",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      <path
        d="M12 168C20 116 54 62 112 30C134 18 156 13 170 12"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M52 108C40 94 38 74 48 62C60 72 64 90 52 108Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.12"
      />
      <path
        d="M84 68C78 50 86 32 102 24C108 40 100 58 84 68Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.14"
      />
      <path
        d="M66 96C84 96 102 106 112 122C94 124 76 114 66 96Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.1"
      />
      <path
        d="M116 42C132 42 148 48 158 60C142 64 126 56 116 42Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.1"
      />
      <circle cx="48" cy="128" r="3" fill={color} fillOpacity="0.35" />
      <circle cx="132" cy="24" r="2.5" fill={color} fillOpacity="0.4" />
    </svg>
  );
}

export function BotanicalWreath({
  className,
  color = "#C99A9A",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("mx-auto", className)}
      aria-hidden="true"
    >
      <path
        d="M10 20C32 32 88 32 110 20"
        stroke={color}
        strokeWidth="1"
        opacity="0.6"
      />
      <path
        d="M42 25C36 16 26 14 20 18C26 24 34 27 42 25Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="0.9"
      />
      <path
        d="M78 25C84 16 94 14 100 18C94 24 86 27 78 25Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="0.9"
      />
      <path
        d="M60 8C63 14 68 17 73 20C68 23 63 26 60 32C57 26 52 23 47 20C52 17 57 14 60 8Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.15"
      />
    </svg>
  );
}

export function WaxSealMonogram({
  initials,
  className,
}: {
  initials: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-16 w-16 items-center justify-center rounded-full border border-soft-gold/60 bg-gradient-to-br from-[#C7A972] via-[#B49358] to-[#8E6F3A] text-ivory shadow-gold",
        className
      )}
    >
      <span className="pointer-events-none absolute inset-1 rounded-full border border-ivory/35" />
      <span className="font-display text-sm font-medium tracking-[0.16em]">
        {initials}
      </span>
    </div>
  );
}

/**
 * Hand-crafted stylized Javanese Gunungan Wayang SVG emblem
 */
export function GununganOrnament({
  className,
  color = "#D4AF37",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
    >
      {/* Outer Gunungan Silhouette */}
      <path
        d="M60 6C42 34 22 68 18 112C16 132 28 148 44 152H76C92 148 104 132 102 112C98 68 78 34 60 6Z"
        stroke={color}
        strokeWidth="1.6"
        fill={color}
        fillOpacity="0.08"
      />
      {/* Inner Ornamental Arch */}
      <path
        d="M60 22C47 44 33 72 30 108C29 124 38 136 50 139H70C82 136 91 124 90 108C87 72 73 44 60 22Z"
        stroke={color}
        strokeWidth="1"
        opacity="0.7"
      />
      {/* Tree of Life Trunk & Branches */}
      <path
        d="M60 36V146M60 68C49 63 44 56 41 48M60 68C71 63 76 56 79 48M60 92C45 86 38 78 35 68M60 92C75 86 82 78 85 68M60 116C48 112 41 106 37 98M60 116C72 112 79 106 83 98"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Pedestal Base */}
      <path
        d="M36 156H84M44 162H76"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="60" cy="28" r="2.5" fill={color} />
      <circle cx="60" cy="82" r="3.2" fill={color} fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Javanese Kawung-inspired subtle corner flourish
 */
export function BatikCornerOrnament({
  className,
  color = "#D4AF37",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      <path
        d="M8 112V24C8 15 15 8 24 8H112"
        stroke={color}
        strokeWidth="1.3"
        opacity="0.65"
      />
      <path
        d="M16 96V30C16 22 22 16 30 16H96"
        stroke={color}
        strokeWidth="0.9"
        opacity="0.4"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="10"
        ry="5"
        transform="rotate(45 32 32)"
        stroke={color}
        strokeWidth="1"
        opacity="0.6"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="10"
        ry="5"
        transform="rotate(-45 32 32)"
        stroke={color}
        strokeWidth="1"
        opacity="0.6"
      />
      <circle cx="32" cy="32" r="2" fill={color} opacity="0.7" />
    </svg>
  );
}

/**
 * Islamic 8-point Rub el Hizb geometric star emblem
 */
export function IslamicStarOrnament({
  className,
  color = "#C7A562",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
    >
      <rect
        x="14"
        y="14"
        width="36"
        height="36"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.08"
      />
      <rect
        x="14"
        y="14"
        width="36"
        height="36"
        transform="rotate(45 32 32)"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.08"
      />
      <circle cx="32" cy="32" r="7" stroke={color} strokeWidth="1" />
      <circle cx="32" cy="32" r="2.2" fill={color} />
    </svg>
  );
}

/**
 * Olive / Eucalyptus botanical branch for Outdoor Garden template
 */
export function OliveBranchOrnament({
  className,
  color = "#5A6E58",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
    >
      <path
        d="M12 24C48 16 112 16 148 24"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M44 19C36 10 26 9 20 14C28 20 36 22 44 19Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="0.9"
      />
      <path
        d="M66 17C59 7 50 5 44 10C51 17 59 19 66 17Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="0.9"
      />
      <path
        d="M94 17C101 7 110 5 116 10C109 17 101 19 94 17Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="0.9"
      />
      <path
        d="M116 19C124 10 134 9 140 14C132 20 124 22 116 19Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="0.9"
      />
      <path
        d="M54 20C48 29 40 32 34 30C40 23 47 20 54 20Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="0.9"
      />
      <path
        d="M106 20C112 29 120 32 126 30C120 23 113 20 106 20Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="0.9"
      />
      <circle cx="80" cy="18" r="2.8" fill="#C47D61" />
    </svg>
  );
}
