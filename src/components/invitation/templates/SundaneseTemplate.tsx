"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarPlus,
  Clock,
  Crown,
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
  MegaMendungOrnament,
  SigerOrnament,
} from "@/components/shared/FloralOrnaments";
import { CountdownTimer } from "@/components/invitation/shared/CountdownTimer";
import { FloatingMusicPlayer } from "@/components/invitation/shared/FloatingMusicPlayer";
import { GalleryLightbox } from "@/components/invitation/shared/GalleryLightbox";
import { RsvpForm } from "@/components/invitation/shared/RsvpForm";
import { WishesSection } from "@/components/invitation/shared/WishesSection";
import { GiftSection } from "@/components/invitation/shared/GiftSection";

/**
 * TEMPLATE 7: SUNDANESE ADAT (Adat Sunda · Siger Gold & Mega Mendung)
 * Sundanese Heritage — Siger crown gold opening, Mega Mendung batik cloud bands,
 * deep maroon velvet backdrop, antique gold typography, warm ceremonial feel.
 */
export function SundaneseTemplate({
  data,
}: {
  data: PublicInvitationData;
}) {
  const [opened, setOpened] = useState(false);
  const { invitation, couple, events, stories, gallery, wishes, gifts, guestContext } =
    data;

  return (
    <div className="min-h-screen bg-[#2E0D0D] text-[#F7EFE3]">
      {/* A. OPENING INVITATION — Siger Crown Gate */}
      <AnimatePresence>
        {!opened && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-y-auto bg-[#1F0707] px-5 py-10 text-center"
          >
            {invitation.cover_image_url && (
              <img
                src={invitation.cover_image_url}
                alt="Sundanese Cover"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,162,39,0.14),rgba(31,7,7,0.92)_70%)]" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 flex w-full max-w-md flex-col items-center overflow-hidden rounded-[2rem] border border-[#C9A227]/45 bg-[#2E0D0D]/90 px-7 pb-10 pt-10 shadow-2xl backdrop-blur-md"
            >
              <SigerOrnament className="h-24 w-28" color="#C9A227" />

              <p className="mt-3 text-[11px] uppercase tracking-[0.34em] text-[#C9A227]">
                Panganten Sunda
              </p>

              <h1 className="mt-3 font-display text-4xl font-medium text-[#F7EFE3] sm:text-5xl">
                {couple.groom_name}{" "}
                <span className="font-serif italic text-[#C9A227]">&amp;</span>{" "}
                {couple.bride_name}
              </h1>

              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#E3C766]/80">
                {formatIndonesianDate(invitation.wedding_date)}
              </p>

              <div className="mt-7 w-full rounded-2xl border border-[#C9A227]/30 bg-[#451515]/80 px-5 py-4">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C9A227]">
                  Katur Dhumateng / Kepada Yth.
                </p>
                <p className="mt-1.5 font-serif text-xl font-medium text-white">
                  {guestContext.display_name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#A8861F] via-[#C9A227] to-[#E3C766] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#2E0D0D] shadow-gold transition hover:brightness-110 active:scale-95"
              >
                <MailOpen className="h-4 w-4" />
                Buka Undangan
              </button>

              <MegaMendungOrnament className="mt-8 h-8 w-full opacity-70" color="#C9A227" />
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      <main className={opened ? "block" : "h-screen overflow-hidden"}>
        {/* B. HERO SECTION */}
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-24 text-center">
          {invitation.hero_image_url && (
            <img
              src={invitation.hero_image_url}
              alt={invitation.title}
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2E0D0D]/75 via-[#2E0D0D]/55 to-[#2E0D0D]" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={opened ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center"
          >
            <SigerOrnament className="h-20 w-24 opacity-90" color="#C9A227" />

            <p className="mt-4 text-xs uppercase tracking-[0.34em] text-[#C9A227]">
              The Wedding Of
            </p>

            <h2 className="mt-4 font-display text-5xl font-medium tracking-tight text-[#F7EFE3] sm:text-7xl">
              {couple.groom_name}{" "}
              <span className="font-serif italic text-[#C9A227]">&amp;</span>{" "}
              {couple.bride_name}
            </h2>

            <p className="mt-3 font-serif text-base text-[#E3C766]/85 sm:text-lg">
              {couple.groom_full_name} &amp; {couple.bride_full_name}
            </p>

            <FloralDivider className="my-6" color="#C9A227" />

            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#E3C766]">
              {formatIndonesianDate(invitation.wedding_date)}
            </p>

            <div className="mt-8 w-full max-w-md">
              <CountdownTimer
                targetDate={invitation.wedding_date}
                variant="sundanese"
              />
            </div>
          </motion.div>
        </section>

        {/* C. OPENING GREETING */}
        {invitation.opening_quote && (
          <section className="border-y border-[#C9A227]/25 bg-[#3A0B0B] px-5 py-20">
            <div className="relative mx-auto max-w-3xl rounded-3xl border border-[#C9A227]/30 bg-[#2E0D0D]/70 px-7 py-12 text-center sm:px-14">
              <MegaMendungOrnament className="mx-auto mb-6 h-7 w-56 opacity-70" color="#C9A227" />
              <p className="text-xs uppercase tracking-[0.28em] text-[#C9A227]">
                Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
              </p>
              <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-[#F7EFE3] sm:text-2xl">
                &ldquo;{invitation.opening_quote}&rdquo;
              </blockquote>
              {invitation.opening_quote_source && (
                <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#C9A227]">
                  — {invitation.opening_quote_source} —
                </p>
              )}
            </div>
          </section>
        )}

        {/* D. COUPLE PROFILE */}
        <section className="px-5 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-[#C9A227]">
                Panganten Bahagia
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-[#F7EFE3] sm:text-4xl">
                Mempelai Pameget &amp; Istri
              </h3>
              <FloralDivider className="mt-5" color="#C9A227" />
            </div>

            <div className="mt-14 grid items-center gap-10 md:grid-cols-11">
              {[
                {
                  label: "Mempelai Pameget",
                  name: couple.groom_full_name,
                  parents: couple.groom_parents,
                  photo:
                    couple.groom_photo_url ||
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
                  ig: couple.groom_instagram,
                },
                null,
                {
                  label: "Mempelai Istri",
                  name: couple.bride_full_name,
                  parents: couple.bride_parents,
                  photo:
                    couple.bride_photo_url ||
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
                  ig: couple.bride_instagram,
                },
              ].map((person, idx) =>
                person === null ? (
                  <div key="amp" className="flex justify-center md:col-span-1">
                    <SigerOrnament className="h-16 w-20 opacity-75" color="#C9A227" />
                  </div>
                ) : (
                  <div
                    key={idx}
                    className="flex flex-col items-center rounded-[2rem] border border-[#C9A227]/35 bg-[#3A0B0B]/80 p-7 text-center shadow-xl md:col-span-5"
                  >
                    <div className="h-60 w-48 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#C9A227]/60 p-1.5">
                      <img
                        src={person.photo}
                        alt={person.name}
                        loading="lazy"
                        className="h-full w-full rounded-t-full rounded-b-xl object-cover"
                      />
                    </div>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.24em] text-[#C9A227]">
                      {person.label}
                    </p>
                    <h4 className="mt-1.5 font-display text-2xl font-medium text-[#F7EFE3]">
                      {person.name}
                    </h4>
                    {person.parents && (
                      <p className="mt-2 text-sm leading-relaxed text-[#E3C766]/75">
                        {person.parents}
                      </p>
                    )}
                    {person.ig && (
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#C9A227]">
                        <Instagram className="h-3.5 w-3.5" />
                        {person.ig}
                      </span>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* E. LOVE STORY */}
        {invitation.show_story_section && stories.length > 0 && (
          <section className="border-y border-[#C9A227]/25 bg-[#3A0B0B] px-5 py-20">
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C9A227]">
                  Lalakon Cinta
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Kisah Perjalanan Cinta
                </h3>
                <FloralDivider className="mt-5" color="#C9A227" />
              </div>

              <div className="mt-12 space-y-5">
                {stories.map((story, idx) => (
                  <div
                    key={story.id}
                    className="grid gap-5 rounded-3xl border border-[#C9A227]/30 bg-[#2E0D0D]/90 p-6 md:grid-cols-12 md:items-center"
                  >
                    <div className="md:col-span-8">
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#C9A227]">
                        0{idx + 1} · {story.stage_label}
                        {story.story_date ? ` · ${story.story_date}` : ""}
                      </span>
                      <h4 className="mt-1.5 font-display text-2xl font-medium text-[#F7EFE3]">
                        {story.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#E3C766]/80">
                        {story.description}
                      </p>
                    </div>
                    {story.photo_url && (
                      <div className="md:col-span-4">
                        <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#C9A227]/35">
                          <img
                            src={story.photo_url}
                            alt={story.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* F. WEDDING EVENTS */}
        {events.length > 0 && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C9A227]">
                  Runtuyan Acara
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Rangkaian Acara Pernikahan
                </h3>
                <FloralDivider className="mt-5" color="#C9A227" />
              </div>

              <div className="mt-12 grid gap-7 md:grid-cols-2">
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
                      className="relative flex flex-col justify-between rounded-[2rem] border border-[#C9A227]/45 bg-[#3A0B0B] p-8 text-center shadow-xl"
                    >
                      <div>
                        <span className="inline-block rounded-full border border-[#C9A227]/40 bg-[#2E0D0D] px-4 py-1 text-[11px] uppercase tracking-[0.22em] text-[#C9A227]">
                          {evt.event_type === "akad" ? "Akad Nikah" : "Resepsi"}
                        </span>
                        <h4 className="mt-4 font-display text-3xl font-medium text-[#F7EFE3]">
                          {evt.title}
                        </h4>
                        <p className="mt-3 font-serif text-lg text-[#E3C766]">
                          {formatIndonesianDate(evt.event_date)}
                        </p>
                        <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-sm text-[#F7EFE3]/80">
                          <Clock className="h-4 w-4 text-[#C9A227]" />
                          {evt.start_time}
                          {evt.end_time ? ` — ${evt.end_time}` : " — Selesai"}{" "}
                          {evt.timezone}
                        </p>
                        <div className="my-5 h-px bg-[#C9A227]/25" />
                        <p className="font-serif text-lg font-semibold text-[#F7EFE3]">
                          {evt.venue_name}
                        </p>
                        <p className="mt-1.5 text-sm text-[#E3C766]/75">
                          {evt.venue_address}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        {mapsUrl && (
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#C9A227] px-5 py-2.5 text-xs font-semibold text-[#2E0D0D] transition hover:bg-[#E3C766]"
                          >
                            <MapPin className="h-3.5 w-3.5" />
                            Google Maps
                          </a>
                        )}
                        <a
                          href={calendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/60 px-5 py-2.5 text-xs font-medium text-[#F7EFE3] transition hover:bg-[#C9A227]/15"
                        >
                          <CalendarPlus className="h-3.5 w-3.5" />
                          Add to Calendar
                        </a>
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
          <section className="border-y border-[#C9A227]/25 bg-[#3A0B0B] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C9A227]">
                  Momen Indah
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Galeri Foto Prewedding
                </h3>
                <FloralDivider className="mt-5" color="#C9A227" />
              </div>
              <GalleryLightbox images={gallery} variant="sundanese" />
            </div>
          </section>
        )}

        {/* H. RSVP */}
        {invitation.show_rsvp_section && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-xl">
              <div className="mb-10 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C9A227]">
                  Konfirmasi
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Konfirmasi Kehadiran
                </h3>
                <FloralDivider className="mt-5" color="#C9A227" />
              </div>
              <RsvpForm
                invitationId={invitation.id}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="sundanese"
              />
            </div>
          </section>
        )}

        {/* I. WEDDING WISHES */}
        {invitation.show_wishes_section && (
          <section className="border-y border-[#C9A227]/25 bg-[#3A0B0B] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C9A227]">
                  Doa &amp; Pangestu
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Ucapan &amp; Doa Restu
                </h3>
                <FloralDivider className="mt-5" color="#C9A227" />
              </div>
              <WishesSection
                invitationId={invitation.id}
                initialWishes={wishes}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="sundanese"
              />
            </div>
          </section>
        )}

        {/* J. WEDDING GIFT */}
        {invitation.show_gift_section && gifts.length > 0 && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C9A227]">
                  Tali Asih
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Tanda Kasih
                </h3>
                <FloralDivider className="mt-5" color="#C9A227" />
              </div>
              <GiftSection gifts={gifts} variant="sundanese" />
            </div>
          </section>
        )}

        {/* K. CLOSING */}
        <section className="relative overflow-hidden bg-[#1F0707] px-5 py-24 text-center">
          {invitation.closing_image_url && (
            <img
              src={invitation.closing_image_url}
              alt="Closing Portrait"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
          )}
          <div className="relative z-10 mx-auto max-w-2xl">
            <SigerOrnament className="mx-auto h-20 w-24" color="#C9A227" />
            <p className="mt-6 font-serif text-lg italic leading-relaxed text-[#F7EFE3]/90 sm:text-xl">
              {invitation.closing_message ||
                "Hatur nuhun kana sagala doa sareng pangrojong ti Bapak/Ibu/Saderek sadaya."}
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.28em] text-[#C9A227]">
              Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
            </p>
            <h3 className="mt-3 font-display text-4xl font-medium sm:text-5xl">
              {couple.groom_name} &amp; {couple.bride_name}
            </h3>
            <p className="mt-12 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#E3C766]/60">
              <Crown className="h-3.5 w-3.5 text-[#C9A227]" />
              Crafted with {data.brandName || "Eternal Moments"}
            </p>
          </div>
        </section>
      </main>

      {opened && (
        <FloatingMusicPlayer
          musicUrl={invitation.music_url}
          musicTitle={invitation.music_title}
          musicArtist={invitation.music_artist}
          shouldStart={opened}
          variant="sundanese"
        />
      )}
    </div>
  );
}
