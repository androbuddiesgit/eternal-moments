"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryImage } from "@/types/database";
import { cn } from "@/lib/utils";

import type { ThemeVariant } from "./CountdownTimer";

export function GalleryLightbox({
  images,
  variant = "classic",
}: {
  images: GalleryImage[];
  variant?: ThemeVariant;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, images.length]);

  if (images.length === 0) {
    return (
      <p className="py-8 text-center text-sm opacity-65">
        Galeri foto akan segera hadir.
      </p>
    );
  }

  return (
    <>
      <div
        className={cn(
          "grid gap-3 sm:gap-5",
          variant === "minimalist"
            ? "grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3"
            : "grid-cols-2 md:grid-cols-3"
        )}
      >
        {images.map((img, idx) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={cn(
              "group relative overflow-hidden bg-champagne/30 text-left focus:outline-none focus:ring-2 focus:ring-soft-gold",
              variant === "classic" &&
                "rounded-2xl border border-soft-gold/25 aspect-[4/5]",
              variant === "blossom" &&
                cn(
                  "rounded-[1.75rem] border border-dusty-rose/25 shadow-sm",
                  idx % 3 === 1 ? "aspect-[3/4]" : "aspect-square"
                ),
              variant === "minimalist" &&
                "rounded-none aspect-[4/5] bg-neutral-100",
              variant === "javanese" &&
                "rounded-2xl border border-[#D4AF37]/40 bg-[#241A12] aspect-[4/5] shadow-lg",
              variant === "emerald" &&
                "rounded-t-[4rem] rounded-b-xl border border-[#C7A562]/40 bg-[#14332B]/20 aspect-[4/5]",
              variant === "botanical" &&
                cn(
                  "rounded-2xl border-4 border-white bg-white shadow-card",
                  idx % 2 === 0 ? "aspect-[4/5]" : "aspect-square"
                ),
              variant === "sundanese" &&
                "rounded-2xl border border-[#C9A227]/40 bg-[#451515] aspect-[4/5] shadow-lg",
              variant === "beach" &&
                cn(
                  "rounded-[2rem] border-4 border-white bg-white shadow-card",
                  idx % 2 === 0 ? "aspect-[4/5]" : "aspect-square"
                ),
              variant === "luxury" &&
                "border border-[#C6A15B]/35 bg-[#17171B] aspect-[4/5]",
              variant === "boho" &&
                cn(
                  "rounded-[2rem] border-4 border-white bg-white shadow-card",
                  idx % 2 === 0 ? "aspect-[4/5]" : "aspect-square"
                ),
              variant === "batak" &&
                cn(
                  "rounded-[2rem] border-4 border-[#C9A227]/60 bg-white shadow-card",
                  idx % 2 === 0 ? "aspect-[4/5]" : "aspect-square"
                )
            )}
          >
            <img
              src={img.image_url}
              alt={img.alt_text || img.caption || `Foto prewedding ${idx + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/50 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="line-clamp-2 text-xs text-white/95">
                {img.caption || ""}
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur">
                <Expand className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && images[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Tutup galeri"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(
                      (activeIndex - 1 + images.length) % images.length
                    );
                  }}
                  aria-label="Foto sebelumnya"
                  className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((activeIndex + 1) % images.length);
                  }}
                  aria-label="Foto berikutnya"
                  className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              key={images[activeIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-4xl flex-col items-center"
            >
              <img
                src={images[activeIndex].image_url}
                alt={images[activeIndex].alt_text || "Prewedding photo"}
                className="max-h-[76vh] w-auto rounded-xl object-contain shadow-2xl"
              />
              <div className="mt-4 text-center text-white/90">
                {images[activeIndex].caption && (
                  <p className="font-serif text-base italic">
                    {images[activeIndex].caption}
                  </p>
                )}
                <p className="mt-1 text-xs tracking-widest text-white/55">
                  {activeIndex + 1} / {images.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
