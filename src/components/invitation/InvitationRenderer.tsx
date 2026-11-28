"use client";

import React from "react";
import Link from "next/link";
import type { PublicInvitationData, TemplateSlug } from "@/types/database";
import { EternalClassicTemplate } from "./templates/EternalClassicTemplate";
import { RomanticBlossomTemplate } from "./templates/RomanticBlossomTemplate";
import { ModernMinimalistTemplate } from "./templates/ModernMinimalistTemplate";
import { RoyalJavaneseTemplate } from "./templates/RoyalJavaneseTemplate";
import { IslamicEmeraldTemplate } from "./templates/IslamicEmeraldTemplate";
import { BotanicalGardenTemplate } from "./templates/BotanicalGardenTemplate";
import { SundaneseTemplate } from "./templates/SundaneseTemplate";
import { BeachTropicalTemplate } from "./templates/BeachTropicalTemplate";
import { DarkLuxuryTemplate } from "./templates/DarkLuxuryTemplate";
import { TEMPLATE_CATALOG } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const TEMPLATE_REGISTRY: Record<
  TemplateSlug,
  React.ComponentType<{ data: PublicInvitationData }>
> = {
  "eternal-classic": EternalClassicTemplate,
  "romantic-blossom": RomanticBlossomTemplate,
  "modern-minimalist": ModernMinimalistTemplate,
  "royal-javanese": RoyalJavaneseTemplate,
  "islamic-emerald": IslamicEmeraldTemplate,
  "botanical-garden": BotanicalGardenTemplate,
  sundanese: SundaneseTemplate,
  "beach-tropical": BeachTropicalTemplate,
  "dark-luxury": DarkLuxuryTemplate,
};

export function InvitationRenderer({
  data,
  showDemoBar = false,
}: {
  data: PublicInvitationData;
  showDemoBar?: boolean;
}) {
  const SelectedTemplate =
    TEMPLATE_REGISTRY[data.templateSlug] || EternalClassicTemplate;

  return (
    <div className="relative">
      {showDemoBar && (
        <div className="fixed left-4 top-4 z-[60] flex flex-wrap items-center gap-1.5 rounded-full border border-white/20 bg-[#2B221C]/85 px-2.5 py-1.5 text-xs text-ivory shadow-xl backdrop-blur-md">
          <Link
            href="/"
            className="rounded-full px-2.5 py-1 text-[11px] text-champagne hover:bg-white/10"
          >
            ← Beranda
          </Link>
          <span className="h-3.5 w-px bg-white/20" />
          {TEMPLATE_CATALOG.map((tpl) => (
            <Link
              key={tpl.slug}
              href={`/demo/${tpl.slug}`}
              className={cn(
                "rounded-full px-3 py-1 text-[11px] font-medium transition",
                tpl.slug === data.templateSlug
                  ? "bg-soft-gold text-white"
                  : "text-ivory/80 hover:bg-white/10"
              )}
            >
              {tpl.name}
            </Link>
          ))}
        </div>
      )}
      <SelectedTemplate data={data} />
    </div>
  );
}
