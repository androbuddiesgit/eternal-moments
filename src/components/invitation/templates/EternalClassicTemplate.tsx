"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarPlus,
  Clock,
  Heart,
  Instagram,
  MailOpen,
  MapPin,
} from "lucide-react";
import type { PublicInvitationData } from "@/types/database";
import {
  buildGoogleCalendarUrl,
  formatIndonesianDate,
  safeExternalUrl,
} from "@/lib/utils";
import {
  FloralDivider,
  WaxSealMonogram,
} from "@/components/shared/FloralOrnaments";
import { CountdownTimer } from "@/components/invitation/shared/CountdownTimer";
import { FloatingMusicPlayer } from "@/components/invitation/shared/FloatingMusicPlayer";
import { GalleryLightbox } from "@/components/invitation/shared/GalleryLightbox";
import { RsvpForm } from "@/components/invitation/shared/RsvpForm";
import { WishesSection } from "@/components/invitation/shared/WishesSection";
import { GiftSection } from "@/components/invitation/shared/GiftSection";

/**
 * TEMPLATE 1: ETERNAL CLASSIC (Ivory & Soft Gold)
 * Luxury European Stationery Aesthetic — Wax-seal envelope opening, arch portrait frame,
 * symmetrical oval couple cards, alternating gold-node love story timeline, double-border event cards.
 */
export function EternalClassicTemplate({
  data,
}: {
  data: PublicInvitationData;
}) {
  const [opened, setOpened] = useState(false);
  const { invitation, couple, events, stories, gallery, wishes, gifts, guestContext } =
    data;

  const initials = `${couple.groom_name.slice(0, 1).toUpperCase()}&${couple.bride_name
    .slice(0, 1)
    .toUpperCase()}`;

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#44382F]">
      {/* A. OPENING INVITATION — Wax Seal Interactive Envelope */}
      <AnimatePresence>
        {!opened && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-y-auto bg-[#2B221C] px-5 py-10 text-center text-[#F8F5EF]"
          >
            {invitation.cover_image_url && (
              <img
                src={invitation.cover_image_url}
                alt="Wedding Cover"
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-[#2B221C]/70 via-[#2B221C]/55 to-[#2B221C]/90" />

            {/* Decorative Inner Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 flex w-full max-w-md flex-col items-center rounded-[2rem] border border-[#B99A63]/50 bg-[#2B221C]/65 px-7 py-10 backdrop-blur-md shadow-2xl"
            >
              {/* Subtle Envelope Flap Line */}
              <div className="pointer-events-none absolute inset-x-6 top-4 h-px bg-gradient-to-r from-transparent via-[#B99A63]/60 to-transparent" />

              <p className="text-[11px] uppercase tracking-[0.32em] text-[#E8D9C5]">
                The Wedding Invitation
              </p>

              <WaxSealMonogram initials={initials} className="mt-5" />

              <h1 className="mt-6 font-display text-4xl font-medium tracking-tight text-[#F8F5EF] sm:text-5xl">
                {couple.groom_name}{" "}
                <span className="italic text-[#D1B886]">&amp;</span>{" "}
                {couple.bride_name}
              </h1>

              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#E8D9C5]/90">
                {formatIndonesianDate(invitation.wedding_date)}
              </p>

              <div className="mt-8 w-full rounded-2xl border border-[#E8D9C5]/25 bg-white/5 px-5 py-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8D9C5]/80">
                  Kepada Yth.
                </p>
                <p className="mt-1.5 font-serif text-xl font-medium text-white">
                  {guestContext.display_name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#D1B886] bg-[#B99A63] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white shadow-gold transition-all hover:bg-[#967947] active:scale-95"
              >
                <MailOpen className="h-4 w-4" />
                Buka Undangan
              </button>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={opened ? "block" : "h-screen overflow-hidden"}>
        {/* B. HERO SECTION — Arch Portrait Editorial */}
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-24 text-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(232,217,197,0.55),transparent_60%)]" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={opened ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85 }}
            className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center"
          >
            <p className="text-xs uppercase tracking-[0.34em] text-[#967947]">
              We Are Getting Married
            </p>

            {/* Arch Framed Prewedding Photo */}
            <div className="mt-7 w-full max-w-sm rounded-t-[13rem] rounded-b-3xl border border-[#B99A63]/50 bg-white/70 p-2.5 shadow-editorial">
              <div className="aspect-[3/4] overflow-hidden rounded-t-[12.2rem] rounded-b-2xl bg-[#E8D9C5]">
                {invitation.hero_image_url && (
                  <img
                    src={invitation.hero_image_url}
                    alt={invitation.title}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>

            <h2 className="mt-8 font-display text-4xl font-medium tracking-tight text-[#44382F] sm:text-6xl">
              {couple.groom_name}{" "}
              <span className="font-serif italic text-[#B99A63]">&amp;</span>{" "}
              {couple.bride_name}
            </h2>
            <p className="mt-2 font-serif text-base text-[#66574C] sm:text-lg">
              {couple.groom_full_name} &amp; {couple.bride_full_name}
            </p>

            <FloralDivider className="my-6" />

            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#66574C]">
              {formatIndonesianDate(invitation.wedding_date)}
            </p>

            <div className="mt-8 w-full max-w-md">
              <CountdownTimer
                targetDate={invitation.wedding_date}
                variant="classic"
              />
            </div>
          </motion.div>
        </section>

        {/* C. OPENING GREETING */}
        {invitation.opening_quote && (
          <section className="border-y border-[#E8D9C5] bg-white/55 px-5 py-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65 }}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-xs uppercase tracking-[0.26em] text-[#B99A63]">
                Bismillahirrahmanirrahim
              </p>
              <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-[#44382F] sm:text-2xl">
                &ldquo;{invitation.opening_quote}&rdquo;
              </blockquote>
              {invitation.opening_quote_source && (
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.22em] text-[#967947]">
                  — {invitation.opening_quote_source} —
                </p>
              )}
            </motion.div>
          </section>
        )}

        {/* D. COUPLE PROFILE */}
        <section className="px-5 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.28em] text-[#967947]">
                The Beloved Couple
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                Mempelai Berbahagia
              </h3>
              <FloralDivider className="mt-5" />
            </div>

            <div className="mt-14 grid items-center gap-10 md:grid-cols-11">
              {/* Groom */}
              <div className="flex flex-col items-center text-center md:col-span-5">
                <div className="h-64 w-52 overflow-hidden rounded-full border-2 border-[#B99A63]/50 bg-[#E8D9C5]/40 p-1.5 shadow-card">
                  <img
                    src={
                      couple.groom_photo_url ||
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80"
                    }
                    alt={couple.groom_full_name}
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-[#B99A63]">
                  The Groom
                </p>
                <h4 className="mt-1 font-display text-2xl font-medium">
                  {couple.groom_full_name}
                </h4>
                {couple.groom_parents && (
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#66574C]">
                    {couple.groom_parents}
                  </p>
                )}
                {couple.groom_instagram && (
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#967947]">
                    <Instagram className="h-3.5 w-3.5" />
                    {couple.groom_instagram}
                  </span>
                )}
              </div>

              {/* Center Ampersand */}
              <div className="flex justify-center md:col-span-1">
                <span className="font-display text-5xl italic text-[#B99A63]">
                  &amp;
                </span>
              </div>

              {/* Bride */}
              <div className="flex flex-col items-center text-center md:col-span-5">
                <div className="h-64 w-52 overflow-hidden rounded-full border-2 border-[#B99A63]/50 bg-[#E8D9C5]/40 p-1.5 shadow-card">
                  <img
                    src={
                      couple.bride_photo_url ||
                      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80"
                    }
                    alt={couple.bride_full_name}
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-[#B99A63]">
                  The Bride
                </p>
                <h4 className="mt-1 font-display text-2xl font-medium">
                  {couple.bride_full_name}
                </h4>
                {couple.bride_parents && (
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#66574C]">
                    {couple.bride_parents}
                  </p>
                )}
                {couple.bride_instagram && (
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#967947]">
                    <Instagram className="h-3.5 w-3.5" />
                    {couple.bride_instagram}
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* E. LOVE STORY TIMELINE */}
        {invitation.show_story_section && stories.length > 0 && (
          <section className="border-y border-[#E8D9C5] bg-white/50 px-5 py-20 sm:py-24">
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#967947]">
                  Our Journey
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Kisah Perjalanan Cinta
                </h3>
                <FloralDivider className="mt-5" />
              </div>

              <div className="relative mt-14 space-y-10 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-[#B99A63]/40 md:before:left-1/2">
                {stories.map((story, idx) => (
                  <motion.div
                    key={story.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5 }}
                    className={`relative flex flex-col gap-5 pl-12 md:flex-row md:items-center md:pl-0 ${
                      idx % 2 === 1 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <span className="absolute left-2.5 top-3 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#B99A63] bg-[#F8F5EF] md:left-1/2 md:-translate-x-1/2" />
                    <div className="md:w-1/2 md:px-8">
                      <div className="rounded-3xl border border-[#E8D9C5] bg-white/90 p-6 shadow-card">
                        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-[#B99A63]">
                          <span>{story.stage_label}</span>
                          {story.story_date && <span>{story.story_date}</span>}
                        </div>
                        <h4 className="mt-2 font-display text-xl font-medium">
                          {story.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#66574C]">
                          {story.description}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:block md:w-1/2 md:px-8">
                      {story.photo_url && (
                        <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#E8D9C5]">
                          <img
                            src={story.photo_url}
                            alt={story.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* F. WEDDING EVENTS (Akad Nikah & Resepsi) */}
        {events.length > 0 && (
          <section className="px-5 py-20 sm:py-24">
            <div className="mx-auto max-w-5xl">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#967947]">
                  Save The Date
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Rangkaian Acara Pernikahan
                </h3>
                <FloralDivider className="mt-5" />
              </div>

              <div className="mt-14 grid gap-7 md:grid-cols-2">
                {events.map((evt) => {
                  const mapsUrl = safeExternalUrl(evt.maps_url);
                  const calendarUrl = buildGoogleCalendarUrl({
                    title: `${evt.title} — ${couple.groom_name} & ${couple.bride_name}`,
                    date: evt.event_date,
                    startTime: evt.start_time,
                    endTime: evt.end_time,
                    location: `${evt.venue_name}, ${evt.venue_address}`,
                    details: `Undangan pernikahan ${couple.groom_full_name} & ${couple.bride_full_name}`,
                  });

                  return (
                    <div
                      key={evt.id}
                      className="rounded-[2rem] border border-[#B99A63]/45 bg-white/85 p-3 shadow-editorial"
                    >
                      <div className="flex h-full flex-col justify-between rounded-[1.5rem] border border-[#E8D9C5] px-6 py-8 text-center">
                        <div>
                          <span className="inline-block rounded-full bg-[#E8D9C5]/50 px-4 py-1 text-[11px] uppercase tracking-[0.2em] text-[#967947]">
                            {evt.event_type === "akad"
                              ? "Prosesi Sakral"
                              : evt.event_type === "resepsi"
                              ? "Perayaan Bahagia"
                              : "Acara"}
                          </span>
                          <h4 className="mt-4 font-display text-3xl font-medium">
                            {evt.title}
                          </h4>
                          <p className="mt-3 font-serif text-lg font-medium text-[#44382F]">
                            {formatIndonesianDate(evt.event_date)}
                          </p>
                          <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-sm text-[#66574C]">
                            <Clock className="h-4 w-4 text-[#B99A63]" />
                            {evt.start_time}
                            {evt.end_time ? ` — ${evt.end_time}` : " — Selesai"}{" "}
                            {evt.timezone}
                          </p>

                          <div className="my-6 h-px bg-[#E8D9C5]" />

                          <p className="font-serif text-lg font-semibold text-[#44382F]">
                            {evt.venue_name}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#66574C]">
                            {evt.venue_address}
                          </p>
                          {evt.dress_code && (
                            <p className="mt-3 text-xs italic text-[#967947]">
                              Dress code: {evt.dress_code}
                            </p>
                          )}
                        </div>

                        <div className="mt-7 flex flex-wrap justify-center gap-3">
                          {mapsUrl && (
                            <a
                              href={mapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-[#44382F] px-5 py-2.5 text-xs font-medium tracking-wider text-[#F8F5EF] transition hover:bg-[#2B221C]"
                            >
                              <MapPin className="h-3.5 w-3.5" />
                              Google Maps
                            </a>
                          )}
                          <a
                            href={calendarUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-[#B99A63]/60 px-5 py-2.5 text-xs font-medium tracking-wider text-[#44382F] transition hover:bg-[#E8D9C5]/40"
                          >
                            <CalendarPlus className="h-3.5 w-3.5" />
                            Add to Calendar
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* G. PHOTO GALLERY */}
        {invitation.show_gallery_section && gallery.length > 0 && (
          <section className="border-y border-[#E8D9C5] bg-white/55 px-5 py-20 sm:py-24">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#967947]">
                  Captured Moments
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Galeri Prewedding
                </h3>
                <FloralDivider className="mt-5" />
              </div>
              <GalleryLightbox images={gallery} variant="classic" />
            </div>
          </section>
        )}

        {/* H. RSVP */}
        {invitation.show_rsvp_section && (
          <section className="px-5 py-20 sm:py-24">
            <div className="mx-auto max-w-xl">
              <div className="mb-10 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#967947]">
                  Confirmation
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Konfirmasi Kehadiran
                </h3>
                <p className="mt-2.5 text-sm text-[#66574C]">
                  Kehadiran dan doa restu Anda merupakan kehormatan terbesar bagi kami.
                </p>
                <FloralDivider className="mt-5" />
              </div>
              <RsvpForm
                invitationId={invitation.id}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="classic"
              />
            </div>
          </section>
        )}

        {/* I. WEDDING WISHES */}
        {invitation.show_wishes_section && (
          <section className="border-y border-[#E8D9C5] bg-white/50 px-5 py-20 sm:py-24">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#967947]">
                  Warmest Prayers
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Ucapan &amp; Doa Restu
                </h3>
                <FloralDivider className="mt-5" />
              </div>
              <WishesSection
                invitationId={invitation.id}
                initialWishes={wishes}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="classic"
              />
            </div>
          </section>
        )}

        {/* J. WEDDING GIFT */}
        {invitation.show_gift_section && gifts.length > 0 && (
          <section className="px-5 py-20 sm:py-24">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#967947]">
                  Wedding Gift
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Tanda Kasih
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-sm text-[#66574C]">
                  Doa restu Anda adalah karunia yang sangat berarti. Namun apabila
                  berkenan memberikan tanda kasih, dapat disalurkan melalui informasi berikut.
                </p>
                <FloralDivider className="mt-5" />
              </div>
              <GiftSection gifts={gifts} variant="classic" />
            </div>
          </section>
        )}

        {/* K. CLOSING SECTION */}
        <section className="relative overflow-hidden bg-[#2B221C] px-5 py-24 text-center text-[#F8F5EF]">
          {invitation.closing_image_url && (
            <img
              src={invitation.closing_image_url}
              alt="Closing Portrait"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
          )}
          <div className="relative z-10 mx-auto max-w-2xl">
            <WaxSealMonogram initials={initials} className="mx-auto" />
            <p className="mt-7 font-serif text-lg italic leading-relaxed text-[#F8F5EF]/90 sm:text-xl">
              {invitation.closing_message ||
                "Terima kasih atas kehadiran, doa restu, dan kasih sayang yang telah mengiringi langkah awal kami."}
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.28em] text-[#E8D9C5]">
              Kami yang berbahagia
            </p>
            <h3 className="mt-2 font-display text-4xl font-medium sm:text-5xl">
              {couple.groom_name} &amp; {couple.bride_name}
            </h3>

            <div className="mt-14 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E8D9C5]/60">
              <Heart className="h-3 w-3 text-[#B99A63]" />
              <span>Crafted with {data.brandName || "Eternal Moments"}</span>
            </div>
          </div>
        </section>
      </main>

      {/* L. FLOATING MUSIC PLAYER */}
      {opened && (
        <FloatingMusicPlayer
          musicUrl={invitation.music_url}
          musicTitle={invitation.music_title}
          musicArtist={invitation.music_artist}
          shouldStart={opened}
          variant="classic"
        />
      )}
    </div>
  );
}
