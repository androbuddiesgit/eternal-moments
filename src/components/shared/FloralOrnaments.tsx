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

/**
 * Stylized Sundanese Siger crown — tiered golden headdress for Sundanese Adat
 */
export function SigerOrnament({
  className,
  color = "#C9A227",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
    >
      {/* Crown base band */}
      <path
        d="M16 80H104"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M22 88H98"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Tiered crown body */}
      <path
        d="M22 80L30 46L44 62L60 20L76 62L90 46L98 80Z"
        stroke={color}
        strokeWidth="1.6"
        fill={color}
        fillOpacity="0.1"
        strokeLinejoin="round"
      />
      {/* Inner arches */}
      <path
        d="M60 34V72M60 52C50 48 44 42 41 34M60 52C70 48 76 42 79 34"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Peak jewels */}
      <circle cx="30" cy="42" r="2.6" fill={color} />
      <circle cx="60" cy="16" r="3.2" fill={color} />
      <circle cx="90" cy="42" r="2.6" fill={color} />
      <circle cx="44" cy="58" r="1.8" fill={color} opacity="0.8" />
      <circle cx="76" cy="58" r="1.8" fill={color} opacity="0.8" />
      {/* Base beads */}
      <circle cx="34" cy="80" r="1.6" fill={color} opacity="0.7" />
      <circle cx="60" cy="80" r="1.6" fill={color} opacity="0.7" />
      <circle cx="86" cy="80" r="1.6" fill={color} opacity="0.7" />
    </svg>
  );
}

/**
 * Mega Mendung batik cloud band — layered Cirebon cloud scallops
 */
export function MegaMendungOrnament({
  className,
  color = "#C9A227",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M0 26a15 13 0 0 1 30 0a15 13 0 0 1 30 0a15 13 0 0 1 30 0a15 13 0 0 1 30 0a15 13 0 0 1 30 0a15 13 0 0 1 30 0a15 13 0 0 1 30 0a15 13 0 0 1 30 0"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.08"
      />
      <path
        d="M15 38a11 9 0 0 1 22 0a11 9 0 0 1 22 0a11 9 0 0 1 22 0a11 9 0 0 1 22 0a11 9 0 0 1 22 0a11 9 0 0 1 22 0a11 9 0 0 1 22 0a11 9 0 0 1 22 0"
        stroke={color}
        strokeWidth="0.9"
        opacity="0.55"
      />
      <circle cx="30" cy="12" r="1.8" fill={color} opacity="0.7" />
      <circle cx="90" cy="8" r="1.8" fill={color} opacity="0.7" />
      <circle cx="150" cy="12" r="1.8" fill={color} opacity="0.7" />
      <circle cx="210" cy="8" r="1.8" fill={color} opacity="0.7" />
    </svg>
  );
}

/**
 * Tropical palm frond — long curved stem with tapered leaflets
 */
export function PalmLeafOrnament({
  className,
  color = "#1F5F6B",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
    >
      <path
        d="M60 112C56 76 56 42 62 8"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M59 96C40 92 24 82 14 66C32 68 48 78 59 96Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M59 78C42 72 28 60 20 44C36 48 50 60 59 78Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M60 60C46 52 36 40 30 26C44 32 54 44 60 60Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M60 96C79 92 95 82 105 66C87 68 71 78 60 96Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M61 78C78 72 92 60 100 44C84 48 70 60 61 78Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M61 60C75 52 85 40 91 26C77 32 67 44 61 60Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1"
      />
      <circle cx="62" cy="8" r="2.4" fill={color} />
    </svg>
  );
}

/**
 * Gentle ocean wave divider — two stacked wave lines
 */
export function WaveDivider({
  className,
  color = "#1F5F6B",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M0 12C25 2 50 2 75 12C100 22 125 22 150 12C175 2 190 2 200 12"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M0 19C25 11 50 11 75 19C100 26 125 26 150 19C175 11 190 11 200 19"
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

/**
 * Art-deco diamond emblem — nested diamonds for Dark Luxury
 */
export function LuxeDiamondOrnament({
  className,
  color = "#C6A15B",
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
      <path
        d="M32 4L60 32L32 60L4 32Z"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.06"
      />
      <path
        d="M32 15L49 32L32 49L15 32Z"
        stroke={color}
        strokeWidth="1"
        opacity="0.85"
      />
      <circle cx="32" cy="32" r="3" fill={color} />
      <circle cx="32" cy="4" r="1.6" fill={color} opacity="0.8" />
      <circle cx="32" cy="60" r="1.6" fill={color} opacity="0.8" />
      <circle cx="4" cy="32" r="1.6" fill={color} opacity="0.8" />
      <circle cx="60" cy="32" r="1.6" fill={color} opacity="0.8" />
    </svg>
  );
}

/**
 * Boho dreamcatcher — woven ring, web spokes, hanging feathers & beads
 */
export function DreamcatcherOrnament({
  className,
  color = "#B4663A",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
    >
      {/* Hanging loop */}
      <path
        d="M60 4C60 4 52 12 52 20M60 4C60 4 68 12 68 20"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Outer ring */}
      <circle cx="60" cy="52" r="32" stroke={color} strokeWidth="2" />
      <circle
        cx="60"
        cy="52"
        r="27"
        stroke={color}
        strokeWidth="0.9"
        opacity="0.55"
      />
      {/* Web spokes */}
      <path
        d="M60 20V84M28 52H92M38 30L82 74M82 30L38 74M60 20L72 38M60 20L48 38M60 84L72 66M60 84L48 66M28 52L46 40M28 52L46 64M92 52L74 40M92 52L74 64"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.6"
      />
      <circle cx="60" cy="52" r="4" fill={color} fillOpacity="0.85" />
      {/* Hanging strings */}
      <path
        d="M48 82V112M60 84V122M72 82V108"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Beads */}
      <circle cx="48" cy="94" r="2.2" fill={color} />
      <circle cx="60" cy="100" r="2.2" fill={color} />
      <circle cx="72" cy="92" r="2.2" fill={color} />
      {/* Feathers */}
      <path
        d="M48 112C40 120 40 130 48 138C56 130 56 120 48 112Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.14"
      />
      <path
        d="M48 114V136"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.7"
      />
      <path
        d="M60 122C52 130 52 140 60 148C68 140 68 130 60 122Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.14"
      />
      <path
        d="M60 124V146"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.7"
      />
      <path
        d="M72 108C64 116 64 126 72 134C80 126 80 116 72 108Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.14"
      />
      <path
        d="M72 110V132"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Pampas grass band — three feathery plumes on crossed stems
 */
export function PampasOrnament({
  className,
  color = "#8A9B7A",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Stems */}
      <path
        d="M60 46C70 30 78 16 84 6M120 46V8M180 46C170 30 162 16 156 6"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Left plume */}
      <path
        d="M84 6C76 10 72 20 76 28C80 20 84 12 84 6ZM84 6C90 12 92 22 88 30C86 22 84 14 84 6ZM84 6C78 14 78 24 84 32"
        stroke={color}
        strokeWidth="0.9"
        fill={color}
        fillOpacity="0.12"
      />
      {/* Center plume */}
      <path
        d="M120 8C110 12 106 24 112 34C116 24 119 15 120 8ZM120 8C130 12 134 24 128 34C124 24 121 15 120 8ZM120 8C112 16 112 28 120 38"
        stroke={color}
        strokeWidth="0.9"
        fill={color}
        fillOpacity="0.12"
      />
      {/* Right plume */}
      <path
        d="M156 6C148 10 144 20 148 28C152 20 155 12 156 6ZM156 6C162 12 164 22 160 30C158 22 156 14 156 6ZM156 6C150 14 150 24 156 32"
        stroke={color}
        strokeWidth="0.9"
        fill={color}
        fillOpacity="0.12"
      />
      {/* Base tie */}
      <path
        d="M104 46H136"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="112" cy="46" r="1.8" fill={color} />
      <circle cx="120" cy="46" r="1.8" fill={color} />
      <circle cx="128" cy="46" r="1.8" fill={color} />
    </svg>
  );
}

/**
 * Batak Gorga carving — concentric spiral motif from Rumah Bolon woodwork
 */
export function GorgaOrnament({
  className,
  color = "#8B1E1E",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle cx="60" cy="60" r="54" stroke={color} strokeWidth="1.6" />
      <circle
        cx="60"
        cy="60"
        r="48"
        stroke={color}
        strokeWidth="0.9"
        opacity="0.55"
      />
      {/* Gorga spiral — three curling arms */}
      <path
        d="M60 60C60 44 74 38 82 46C88 52 84 62 76 62C70 62 68 54 74 52"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M60 60C48 50 34 54 32 66C30 76 40 82 48 76C54 72 52 62 44 64"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M60 60C70 72 68 88 56 92C46 95 38 86 44 78C49 72 58 76 56 84"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Center dot */}
      <circle cx="60" cy="60" r="4" fill={color} />
      {/* Ring beads */}
      <circle cx="60" cy="6" r="2" fill={color} opacity="0.8" />
      <circle cx="60" cy="114" r="2" fill={color} opacity="0.8" />
      <circle cx="6" cy="60" r="2" fill={color} opacity="0.8" />
      <circle cx="114" cy="60" r="2" fill={color} opacity="0.8" />
    </svg>
  );
}

/**
 * Ulos woven band — red/black/white geometric stripes with diamond zigzag,
 * echoing the woven edge of a Batak Ulos cloth
 */
export function UlosBandOrnament({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none", className)}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Woven stripes */}
      <rect x="0" y="4" width="240" height="5" fill="#8B1E1E" />
      <rect x="0" y="9" width="240" height="3" fill="#1A1210" />
      <rect x="0" y="20" width="240" height="3" fill="#1A1210" />
      <rect x="0" y="23" width="240" height="5" fill="#8B1E1E" />
      {/* Diamond zigzag row */}
      <path
        d="M12 16L20 10L28 16L20 22ZM36 16L44 10L52 16L44 22ZM60 16L68 10L76 16L68 22ZM84 16L92 10L100 16L92 22ZM108 16L116 10L124 16L116 22ZM132 16L140 10L148 16L140 22ZM156 16L164 10L172 16L164 22ZM180 16L188 10L196 16L188 22ZM204 16L212 10L220 16L212 22ZM228 16L236 10L244 16L236 22Z"
        fill="#C9A227"
        fillOpacity="0.9"
      />
    </svg>
  );
}
