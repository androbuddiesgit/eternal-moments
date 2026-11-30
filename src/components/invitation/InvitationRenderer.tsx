"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { PublicInvitationData, TemplateSlug } from "@/types/database";
import { TEMPLATE_CATALOG } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

// Templates are loaded on demand: statically importing all 11 shipped
// every template (plus Framer Motion) into every invitation page
// (~187 kB First Load JS). Only the selected template is fetched now.
const TEMPLATE_COMPONENTS: Record<
  TemplateSlug,
  React.ComponentType<{ data: PublicInvitationData }>
> = {
  "eternal-classic": dynamic(() =>
    import("./templates/EternalClassicTemplate").then(
      (m) => m.EternalClassicTemplate
    )
  ),
  "romantic-blossom": dynamic(() =>
    import("./templates/RomanticBlossomTemplate").then(
      (m) => m.RomanticBlossomTemplate
    )
  ),
  "modern-minimalist": dynamic(() =>
    import("./templates/ModernMinimalistTemplate").then(
      (m) => m.ModernMinimalistTemplate
    )
  ),
  "royal-javanese": dynamic(() =>
    import("./templates/RoyalJavaneseTemplate").then(
      (m) => m.RoyalJavaneseTemplate
    )
  ),
  "islamic-emerald": dynamic(() =>
    import("./templates/IslamicEmeraldTemplate").then(
      (m) => m.IslamicEmeraldTemplate
    )
  ),
  "botanical-garden": dynamic(() =>
    import("./templates/BotanicalGardenTemplate").then(
      (m) => m.BotanicalGardenTemplate
    )
  ),
  sundanese: dynamic(() =>
    import("./templates/SundaneseTemplate").then((m) => m.SundaneseTemplate)
  ),
  "beach-tropical": dynamic(() =>
    import("./templates/BeachTropicalTemplate").then(
      (m) => m.BeachTropicalTemplate
    )
  ),
  "dark-luxury": dynamic(() =>
    import("./templates/DarkLuxuryTemplate").then((m) => m.DarkLuxuryTemplate)
  ),
  "boho-rustic": dynamic(() =>
    import("./templates/BohoRusticTemplate").then((m) => m.BohoRusticTemplate)
  ),
  "batak-adat": dynamic(() =>
    import("./templates/BatakAdatTemplate").then((m) => m.BatakAdatTemplate)
  ),
};

export function InvitationRenderer({
  data,
  showDemoBar = false,
}: {
  data: PublicInvitationData;
  showDemoBar?: boolean;
}) {
  const SelectedTemplate =
    TEMPLATE_COMPONENTS[data.templateSlug] ||
    TEMPLATE_COMPONENTS["eternal-classic"];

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
