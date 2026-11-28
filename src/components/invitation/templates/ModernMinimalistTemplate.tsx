"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarPlus,
  Clock,
  Instagram,
  MapPin,
} from "lucide-react";
import type { PublicInvitationData } from "@/types/database";
import {
  buildGoogleCalendarUrl,
  formatIndonesianDate,
  safeExternalUrl,
} from "@/lib/utils";
import { CountdownTimer } from "@/components/invitation/shared/CountdownTimer";
import { FloatingMusicPlayer } from "@/components/invitation/shared/FloatingMusicPlayer";
import { GalleryLightbox } from "@/components/invitation/shared/GalleryLightbox";
import { RsvpForm } from "@/components/invitation/shared/RsvpForm";
import { WishesSection } from "@/components/invitation/shared/WishesSection";
import { GiftSection } from "@/components/invitation/shared/GiftSection";

/**
 * TEMPLATE 3: MODERN MINIMALIST (Clean White & High-Fashion Editorial Typography)
 * Vogue / Kinfolk Magazine Aesthetic — Split-curtain opening, oversized typographic hero,
 * numbered architectural couple spreads, hairline chapter grid, Swiss gallery.
 */
export function ModernMinimalistTemplate({
  data,
}: {
  data: PublicInvitationData;
}) {
  const [opened, setOpened] = useState(false);
  const { invitation, couple, events, stories, gallery, wishes, gifts, guestContext } =
    data;

  return (
    <div className="min-h-screen bg-white text-[#1A1817]">
      {/* A. OPENING INVITATION — Split-Curtain Lookbook Cover */}
      <AnimatePresence>
        {!opened && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 grid min-h-[100dvh] overflow-y-auto bg-white lg:grid-cols-12"
          >
            <div className="relative hidden overflow-hidden bg-neutral-100 lg:col-span-6 lg:block">
              {invitation.cover_image_url && (
                <img
                  src={invitation.cover_image_url}
                  alt="Editorial Wedding Cover"
                  className="h-full w-full object-cover"
                />
              )}
              <div className="absolute bottom-8 left-8 bg-white/90 px-4 py-2 text-[11px] uppercase tracking-[0.26em] text-neutral-900">
                Issue No. 01 — Wedding Edition
              </div>
            </div>

            <div className="flex flex-col justify-between px-8 py-12 sm:px-14 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-4 text-[11px] uppercase tracking-[0.26em] text-neutral-500">
                <span>Eternal Moments</span>
                <span>{formatIndonesianDate(invitation.wedding_date)}</span>
              </div>

              <div className="my-auto py-10">
                <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                  The Wedding Of
                </p>
                <h1 className="mt-4 font-display text-5xl font-light tracking-tight text-neutral-900 sm:text-7xl">
                  {couple.groom_name}
                  <span className="mx-3 font-serif italic font-light text-neutral-400">
                    /
                  </span>
                  {couple.bride_name}
                </h1>

                <div className="mt-10 border-l-2 border-neutral-900 pl-5">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                    Invited Guest
                  </p>
                  <p className="mt-1 font-serif text-2xl text-neutral-900">
                    {guestContext.display_name}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  className="mt-10 inline-flex items-center gap-3 bg-neutral-900 px-8 py-4 text-xs font-medium uppercase tracking-[0.24em] text-white transition hover:bg-neutral-800 active:scale-[0.98]"
                >
                  Buka Undangan
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="border-t border-neutral-200 pt-4 text-[11px] uppercase tracking-[0.22em] text-neutral-400">
                Please tap to open &amp; enable ambient music
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <main className={opened ? "block" : "h-screen overflow-hidden"}>
        {/* B. HERO SECTION — High-Fashion Magazine Spread */}
        <section className="border-b border-neutral-200 px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-5 text-[11px] uppercase tracking-[0.26em] text-neutral-500">
              <span>Wedding Announcement</span>
              <span>{formatIndonesianDate(invitation.wedding_date)}</span>
            </div>

            <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="font-display text-5xl font-light leading-[1.03] tracking-tight sm:text-7xl">
                  {couple.groom_name}
                  <span className="block font-serif italic text-neutral-400">
                    &amp;
                  </span>
                  {couple.bride_name}
                </h2>
                <p className="mt-6 text-sm leading-relaxed text-neutral-500">
                  {couple.groom_full_name} &amp; {couple.bride_full_name}
                </p>

                <div className="mt-10 border-y border-neutral-200 py-4">
                  <CountdownTimer
                    targetDate={invitation.wedding_date}
                    variant="minimalist"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="aspect-[16/11] overflow-hidden bg-neutral-100">
                  {invitation.hero_image_url && (
                    <img
                      src={invitation.hero_image_url}
                      alt={invitation.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* C. OPENING GREETING — Oversized Pull Quote */}
        {invitation.opening_quote && (
          <section className="border-b border-neutral-200 bg-[#FAFAF8] px-5 py-20 sm:px-10">
            <div className="mx-auto max-w-4xl">
              <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
                Preface
              </p>
              <blockquote className="mt-5 font-serif text-2xl font-light leading-relaxed text-neutral-800 sm:text-4xl">
                &ldquo;{invitation.opening_quote}&rdquo;
              </blockquote>
              {invitation.opening_quote_source && (
                <p className="mt-6 text-xs uppercase tracking-[0.24em] text-neutral-500">
                  {invitation.opening_quote_source}
                </p>
              )}
            </div>
          </section>
        )}

        {/* D. COUPLE PROFILE — Architectural 01 / 02 Spread */}
        <section className="border-b border-neutral-200 px-5 py-20 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex items-end justify-between border-b border-neutral-200 pb-4">
              <h3 className="font-display text-3xl font-light sm:text-4xl">
                The Couple
              </h3>
              <span className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                01 — 02
              </span>
            </div>

            <div className="grid gap-12 md:grid-cols-2">
              {[
                {
                  num: "01",
                  role: "Groom",
                  name: couple.groom_full_name,
                  parents: couple.groom_parents,
                  bio: couple.groom_bio,
                  photo:
                    couple.groom_photo_url ||
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
                  ig: couple.groom_instagram,
                },
                {
                  num: "02",
                  role: "Bride",
                  name: couple.bride_full_name,
                  parents: couple.bride_parents,
                  bio: couple.bride_bio,
                  photo:
                    couple.bride_photo_url ||
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
                  ig: couple.bride_instagram,
                },
              ].map((p) => (
                <div key={p.num}>
                  <div className="aspect-[4/5] overflow-hidden bg-neutral-100">
                    <img
                      src={p.photo}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-6 flex items-baseline justify-between border-b border-neutral-200 pb-3">
                    <span className="font-mono text-xs text-neutral-400">
                      {p.num}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.26em] text-neutral-500">
                      {p.role}
                    </span>
                  </div>
                  <h4 className="mt-4 font-display text-2xl font-normal">
                    {p.name}
                  </h4>
                  {p.parents && (
                    <p className="mt-2 text-sm text-neutral-600">{p.parents}</p>
                  )}
                  {p.bio && (
                    <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                      {p.bio}
                    </p>
                  )}
                  {p.ig && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-neutral-500">
                      <Instagram className="h-3.5 w-3.5" />
                      {p.ig}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* E. LOVE STORY — Editorial Chapter List */}
        {invitation.show_story_section && stories.length > 0 && (
          <section className="border-b border-neutral-200 bg-[#FAFAF8] px-5 py-20 sm:px-10">
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 flex items-end justify-between border-b border-neutral-200 pb-4">
                <h3 className="font-display text-3xl font-light sm:text-4xl">
                  Love Story
                </h3>
                <span className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                  Chronicle
                </span>
              </div>

              <div className="divide-y divide-neutral-200">
                {stories.map((story, idx) => (
                  <div
                    key={story.id}
                    className="grid gap-6 py-8 md:grid-cols-12 md:items-start"
                  >
                    <div className="md:col-span-3">
                      <span className="font-mono text-xs text-neutral-400">
                        0{idx + 1}
                      </span>
                      <p className="mt-1 text-xs uppercase tracking-[0.22em] text-neutral-700">
                        {story.stage_label}
                      </p>
                      {story.story_date && (
                        <p className="mt-1 text-xs text-neutral-400">
                          {story.story_date}
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-6">
                      <h4 className="font-display text-2xl font-normal">
                        {story.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                        {story.description}
                      </p>
                    </div>
                    <div className="md:col-span-3">
                      {story.photo_url && (
                        <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                          <img
                            src={story.photo_url}
                            alt={story.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* F. WEDDING EVENTS — Architectural Grid */}
        {events.length > 0 && (
          <section className="border-b border-neutral-200 px-5 py-20 sm:px-10">
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 flex items-end justify-between border-b border-neutral-200 pb-4">
                <h3 className="font-display text-3xl font-light sm:text-4xl">
                  The Schedule
                </h3>
                <span className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                  Events
                </span>
              </div>

              <div className="grid divide-y divide-neutral-200 border border-neutral-200 md:grid-cols-2 md:divide-x md:divide-y-0">
                {events.map((evt) => {
                  const mapsUrl = safeExternalUrl(evt.maps_url);
                  const calendarUrl = buildGoogleCalendarUrl({
                    title: `${evt.title} — ${couple.groom_name} & ${couple.bride_name}`,
                    date: evt.event_date,
                    startTime: evt.start_time,
                    endTime: evt.end_time,
                    location: `${evt.venue_name}, ${evt.venue_address}`,
                    details: `Wedding of ${couple.groom_full_name} & ${couple.bride_full_name}`,
                  });

                  return (
                    <div
                      key={evt.id}
                      className="flex flex-col justify-between p-8 sm:p-10"
                    >
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.26em] text-neutral-400">
                          {evt.event_type === "akad" ? "01 / Ceremony" : "02 / Reception"}
                        </p>
                        <h4 className="mt-3 font-display text-3xl font-light">
                          {evt.title}
                        </h4>
                        <p className="mt-4 text-sm font-medium text-neutral-900">
                          {formatIndonesianDate(evt.event_date)}
                        </p>
                        <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-neutral-500">
                          <Clock className="h-3.5 w-3.5" />
                          {evt.start_time}
                          {evt.end_time ? ` — ${evt.end_time}` : " — Selesai"}{" "}
                          {evt.timezone}
                        </p>

                        <div className="my-6 h-px bg-neutral-200" />

                        <p className="text-sm font-medium text-neutral-900">
                          {evt.venue_name}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-neutral-500">
                          {evt.venue_address}
                        </p>
                      </div>

                      <div className="mt-8 flex flex-wrap gap-3">
                        {mapsUrl && (
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-neutral-900 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-neutral-800"
                          >
                            <MapPin className="h-3.5 w-3.5" />
                            Directions
                          </a>
                        )}
                        <a
                          href={calendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-neutral-900 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
                        >
                          <CalendarPlus className="h-3.5 w-3.5" />
                          Calendar
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* G. PHOTO GALLERY — Swiss Grid */}
        {invitation.show_gallery_section && gallery.length > 0 && (
          <section className="border-b border-neutral-200 bg-[#FAFAF8] px-5 py-20 sm:px-10">
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 flex items-end justify-between border-b border-neutral-200 pb-4">
                <h3 className="font-display text-3xl font-light sm:text-4xl">
                  Lookbook Gallery
                </h3>
                <span className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                  {gallery.length} Photographs
                </span>
              </div>
              <GalleryLightbox images={gallery} variant="minimalist" />
            </div>
          </section>
        )}

        {/* H. RSVP */}
        {invitation.show_rsvp_section && (
          <section className="border-b border-neutral-200 px-5 py-20 sm:px-10">
            <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.26em] text-neutral-400">
                  Attendance
                </p>
                <h3 className="mt-2 font-display text-3xl font-light sm:text-4xl">
                  RSVP Confirmation
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-500">
                  Mohon konfirmasikan kehadiran Anda agar kami dapat mempersiapkan
                  penyambutan terbaik untuk Anda dan keluarga.
                </p>
              </div>
              <div className="lg:col-span-7">
                <RsvpForm
                  invitationId={invitation.id}
                  guestContext={guestContext}
                  isDemo={data.isDemo}
                  variant="minimalist"
                />
              </div>
            </div>
          </section>
        )}

        {/* I. WEDDING WISHES */}
        {invitation.show_wishes_section && (
          <section className="border-b border-neutral-200 bg-[#FAFAF8] px-5 py-20 sm:px-10">
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 flex items-end justify-between border-b border-neutral-200 pb-4">
                <h3 className="font-display text-3xl font-light sm:text-4xl">
                  Wishes &amp; Notes
                </h3>
                <span className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                  Guestbook
                </span>
              </div>
              <WishesSection
                invitationId={invitation.id}
                initialWishes={wishes}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="minimalist"
              />
            </div>
          </section>
        )}

        {/* J. WEDDING GIFT */}
        {invitation.show_gift_section && gifts.length > 0 && (
          <section className="border-b border-neutral-200 px-5 py-20 sm:px-10">
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 flex items-end justify-between border-b border-neutral-200 pb-4">
                <h3 className="font-display text-3xl font-light sm:text-4xl">
                  Wedding Registry &amp; Gift
                </h3>
                <span className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                  Digital Envelope
                </span>
              </div>
              <GiftSection gifts={gifts} variant="minimalist" />
            </div>
          </section>
        )}

        {/* K. CLOSING COLOPHON */}
        <section className="bg-[#1A1817] px-5 py-24 text-white sm:px-10">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
                With Gratitude
              </p>
              <p className="mt-5 font-serif text-xl font-light leading-relaxed text-neutral-200 sm:text-2xl">
                {invitation.closing_message ||
                  "Terima kasih atas kehadiran dan doa restu Anda di hari istimewa kami."}
              </p>
              <h3 className="mt-8 font-display text-4xl font-light sm:text-5xl">
                {couple.groom_name} &amp; {couple.bride_name}
              </h3>
              <p className="mt-10 text-[11px] uppercase tracking-[0.24em] text-neutral-500">
                {data.brandName || "Eternal Moments"} — Modern Editorial Edition
              </p>
            </div>
            <div className="md:col-span-5">
              {invitation.closing_image_url && (
                <div className="aspect-[4/3] overflow-hidden bg-neutral-800">
                  <img
                    src={invitation.closing_image_url}
                    alt="Closing photograph"
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90"
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {opened && (
        <FloatingMusicPlayer
          musicUrl={invitation.music_url}
          musicTitle={invitation.music_title}
          musicArtist={invitation.music_artist}
          shouldStart={opened}
          variant="minimalist"
        />
      )}
    </div>
  );
}
