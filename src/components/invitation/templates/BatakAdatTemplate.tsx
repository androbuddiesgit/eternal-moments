"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarPlus,
  Clock,
  Instagram,
  MailOpen,
  MapPin,
  Music,
} from "lucide-react";
import type { PublicInvitationData } from "@/types/database";
import {
  buildGoogleCalendarUrl,
  formatEventTimeRange,
  formatIndonesianDate,
  safeExternalUrl,
} from "@/lib/utils";
import {
  FloralDivider,
  GorgaOrnament,
  UlosBandOrnament,
} from "@/components/shared/FloralOrnaments";
import { CountdownTimer } from "@/components/invitation/shared/CountdownTimer";
import { FloatingMusicPlayer } from "@/components/invitation/shared/FloatingMusicPlayer";
import { GalleryLightbox } from "@/components/invitation/shared/GalleryLightbox";
import { RsvpForm } from "@/components/invitation/shared/RsvpForm";
import { WishesSection } from "@/components/invitation/shared/WishesSection";
import { GiftSection } from "@/components/invitation/shared/GiftSection";

/**
 * TEMPLATE 11: BATAK ADAT (Batak Toba · Ulos Merah & Gorga Emas)
 * The grandeur of Batak Toba adat — red-black Ulos cloth, golden Gorga
 * carvings, Rumah Bolon warmth, and the "Horas!" greeting of the highlands.
 */
export function BatakAdatTemplate({
  data,
}: {
  data: PublicInvitationData;
}) {
  const [opened, setOpened] = useState(false);
  const { invitation, couple, events, stories, gallery, wishes, gifts, guestContext } =
    data;

  return (
    <div className="min-h-screen bg-[#FBF5EC] text-[#1A1210]">
      {/* A. OPENING INVITATION — Gorga Gate */}
      <AnimatePresence>
        {!opened && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-y-auto bg-[#2A0E0E] px-5 py-10 text-center"
          >
            {invitation.cover_image_url && (
              <img
                src={invitation.cover_image_url}
                alt="Batak Adat Cover"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,30,30,0.35),rgba(42,14,14,0.96)_70%)]" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 flex w-full max-w-md flex-col items-center overflow-hidden rounded-[2rem] border border-[#C9A227]/50 bg-[#FBF5EC]/95 px-7 pb-10 pt-10 shadow-2xl backdrop-blur-md"
            >
              <GorgaOrnament className="h-24 w-24" color="#8B1E1E" />

              <p className="mt-3 text-[11px] uppercase tracking-[0.34em] text-[#8B1E1E]">
                Horas! · Adat Batak Toba
              </p>

              <h1 className="mt-3 font-display text-4xl font-medium text-[#1A1210] sm:text-5xl">
                {couple.groom_name}{" "}
                <span className="font-serif italic text-[#8B1E1E]">&amp;</span>{" "}
                {couple.bride_name}
              </h1>

              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#8B1E1E]">
                {formatIndonesianDate(invitation.wedding_date)}
              </p>

              <div className="mt-7 w-full rounded-2xl border border-[#8B1E1E]/30 bg-[#F3E6D3]/90 px-5 py-4">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#8B1E1E]">
                  Kepada Yth. Bapak/Ibu/Saudara/i
                </p>
                <p className="mt-1.5 font-serif text-xl font-medium text-[#1A1210]">
                  {guestContext.display_name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#5E1414] via-[#8B1E1E] to-[#B03A2A] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg transition hover:brightness-110 active:scale-95"
              >
                <MailOpen className="h-4 w-4" />
                Buka Undangan
              </button>

              <UlosBandOrnament className="mt-8 h-8 w-56 opacity-90" />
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
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FBF5EC]/80 via-[#FBF5EC]/60 to-[#FBF5EC]" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={opened ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center"
          >
            <GorgaOrnament className="h-20 w-20 opacity-90" color="#8B1E1E" />

            <p className="mt-4 text-xs uppercase tracking-[0.34em] text-[#8B1E1E]">
              The Wedding Of
            </p>

            <h2 className="mt-4 font-display text-5xl font-medium tracking-tight text-[#1A1210] sm:text-7xl">
              {couple.groom_name}{" "}
              <span className="font-serif italic text-[#8B1E1E]">&amp;</span>{" "}
              {couple.bride_name}
            </h2>

            <p className="mt-3 font-serif text-base text-[#6B5A4A] sm:text-lg">
              {couple.groom_full_name} &amp; {couple.bride_full_name}
            </p>

            <FloralDivider className="my-6" color="#8B1E1E" />

            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8B1E1E]">
              {formatIndonesianDate(invitation.wedding_date)}
            </p>

            <div className="mt-8 w-full max-w-md">
              <CountdownTimer
                targetDate={invitation.wedding_date}
                variant="batak"
              />
            </div>
          </motion.div>
        </section>

        {/* C. OPENING GREETING */}
        {invitation.opening_quote && (
          <section className="border-y border-[#8B1E1E]/25 bg-[#2A0E0E] px-5 py-20">
            <div className="relative mx-auto max-w-3xl rounded-3xl border border-[#C9A227]/40 bg-[#FBF5EC]/95 px-7 py-12 text-center shadow-sm sm:px-14">
              <GorgaOrnament className="mx-auto mb-6 h-14 w-14 opacity-80" color="#8B1E1E" />
              <p className="text-xs uppercase tracking-[0.28em] text-[#8B1E1E]">
                Horas!
              </p>
              <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-[#1A1210] sm:text-2xl">
                &ldquo;{invitation.opening_quote}&rdquo;
              </blockquote>
              {invitation.opening_quote_source && (
                <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#8B1E1E]">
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
              <p className="text-xs uppercase tracking-[0.3em] text-[#8B1E1E]">
                Dua Keluarga, Satu Marga
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-[#1A1210] sm:text-4xl">
                Mempelai Bahagia
              </h3>
              <FloralDivider className="mt-5" color="#8B1E1E" />
            </div>

            <div className="mt-14 grid items-center gap-10 md:grid-cols-11">
              {[
                {
                  label: "Mempelai Pria",
                  name: couple.groom_full_name,
                  parents: couple.groom_parents,
                  photo:
                    couple.groom_photo_url ||
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
                  ig: couple.groom_instagram,
                },
                null,
                {
                  label: "Mempelai Wanita",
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
                    <GorgaOrnament className="h-16 w-16 opacity-75" color="#8B1E1E" />
                  </div>
                ) : (
                  <div
                    key={idx}
                    className="flex flex-col items-center rounded-[2rem] border border-[#8B1E1E]/35 bg-white/80 p-7 text-center shadow-lg md:col-span-5"
                  >
                    <div className="h-60 w-48 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#C9A227]/60 p-1.5">
                      <img
                        src={person.photo}
                        alt={person.name}
                        loading="lazy"
                        className="h-full w-full rounded-t-full rounded-b-xl object-cover"
                      />
                    </div>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.24em] text-[#8B1E1E]">
                      {person.label}
                    </p>
                    <h4 className="mt-1.5 font-display text-2xl font-medium text-[#1A1210]">
                      {person.name}
                    </h4>
                    {person.parents && (
                      <p className="mt-2 text-sm leading-relaxed text-[#6B5A4A]">
                        {person.parents}
                      </p>
                    )}
                    {person.ig && (
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#8B1E1E]">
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
          <section className="border-y border-[#8B1E1E]/25 bg-[#F3E6D3] px-5 py-20">
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#8B1E1E]">
                  Our Journey
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Kisah Perjalanan Cinta
                </h3>
                <FloralDivider className="mt-5" color="#8B1E1E" />
              </div>

              <div className="mt-12 space-y-5">
                {stories.map((story, idx) => (
                  <div
                    key={story.id}
                    className="grid gap-5 rounded-3xl border border-[#8B1E1E]/30 bg-[#FBF5EC]/95 p-6 shadow-sm md:grid-cols-12 md:items-center"
                  >
                    <div className="md:col-span-8">
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E1E]">
                        0{idx + 1} · {story.stage_label}
                        {story.story_date ? ` · ${story.story_date}` : ""}
                      </span>
                      <h4 className="mt-1.5 font-display text-2xl font-medium text-[#1A1210]">
                        {story.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#6B5A4A]">
                        {story.description}
                      </p>
                    </div>
                    {story.photo_url && (
                      <div className="md:col-span-4">
                        <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#C9A227]/50">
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
                <p className="text-xs uppercase tracking-[0.28em] text-[#8B1E1E]">
                  Save The Date
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Rangkaian Acara Pernikahan
                </h3>
                <FloralDivider className="mt-5" color="#8B1E1E" />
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
                      className="relative flex flex-col justify-between rounded-[2rem] border border-[#8B1E1E]/40 bg-white/85 p-8 text-center shadow-lg"
                    >
                      <div>
                        <span className="inline-block rounded-full border border-[#8B1E1E]/40 bg-[#F3E6D3] px-4 py-1 text-[11px] uppercase tracking-[0.22em] text-[#8B1E1E]">
                          {evt.event_type === "akad" ? "Pemberkatan Nikah" : "Resepsi"}
                        </span>
                        <h4 className="mt-4 font-display text-3xl font-medium text-[#1A1210]">
                          {evt.title}
                        </h4>
                        <p className="mt-3 font-serif text-lg text-[#8B1E1E]">
                          {formatIndonesianDate(evt.event_date)}
                        </p>
                        <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-sm text-[#1A1210]/80">
                          <Clock className="h-4 w-4 text-[#8B1E1E]" />
                          {formatEventTimeRange(evt)}
                        </p>
                        <div className="my-5 h-px bg-[#8B1E1E]/25" />
                        <p className="font-serif text-lg font-semibold text-[#1A1210]">
                          {evt.venue_name}
                        </p>
                        <p className="mt-1.5 text-sm text-[#6B5A4A]">
                          {evt.venue_address}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        {mapsUrl && (
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#8B1E1E] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5E1414]"
                          >
                            <MapPin className="h-3.5 w-3.5" />
                            Google Maps
                          </a>
                        )}
                        <a
                          href={calendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#8B1E1E]/60 px-5 py-2.5 text-xs font-medium text-[#1A1210] transition hover:bg-[#8B1E1E]/10"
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
          <section className="border-y border-[#8B1E1E]/25 bg-[#F3E6D3] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#8B1E1E]">
                  Captured Moments
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Galeri Foto Prewedding
                </h3>
                <FloralDivider className="mt-5" color="#8B1E1E" />
              </div>
              <GalleryLightbox images={gallery} variant="batak" />
            </div>
          </section>
        )}

        {/* H. RSVP */}
        {invitation.show_rsvp_section && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-xl">
              <div className="mb-10 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#8B1E1E]">
                  Will You Be There?
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Konfirmasi Kehadiran
                </h3>
                <FloralDivider className="mt-5" color="#8B1E1E" />
              </div>
              <RsvpForm
                invitationId={invitation.id}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="batak"
              />
            </div>
          </section>
        )}

        {/* I. WEDDING WISHES */}
        {invitation.show_wishes_section && (
          <section className="border-y border-[#8B1E1E]/25 bg-[#F3E6D3] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#8B1E1E]">
                  Love Notes
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Ucapan &amp; Doa Restu
                </h3>
                <FloralDivider className="mt-5" color="#8B1E1E" />
              </div>
              <WishesSection
                invitationId={invitation.id}
                initialWishes={wishes}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="batak"
              />
            </div>
          </section>
        )}

        {/* J. WEDDING GIFT */}
        {invitation.show_gift_section && gifts.length > 0 && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#8B1E1E]">
                  With Gratitude
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Tanda Kasih
                </h3>
                <FloralDivider className="mt-5" color="#8B1E1E" />
              </div>
              <GiftSection gifts={gifts} variant="batak" />
            </div>
          </section>
        )}

        {/* K. CLOSING */}
        <section className="relative overflow-hidden bg-[#2A0E0E] px-5 py-24 text-center">
          {invitation.closing_image_url && (
            <img
              src={invitation.closing_image_url}
              alt="Closing Portrait"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
          )}
          <div className="relative z-10 mx-auto max-w-2xl">
            <GorgaOrnament className="mx-auto h-20 w-20" color="#C9A227" />
            <p className="mt-6 font-serif text-lg italic leading-relaxed text-[#FBF5EC]/90 sm:text-xl">
              {invitation.closing_message ||
                "Terima kasih atas doa dan kehadiran Anda — sampai jumpa di hari bahagia kami, diiringi gondang dan tarian Tortor bersama keluarga besar."}
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.28em] text-[#C9A227]">
              Horas! Mauliate Godang
            </p>
            <h3 className="mt-3 font-display text-4xl font-medium text-[#FBF5EC] sm:text-5xl">
              {couple.groom_name} &amp; {couple.bride_name}
            </h3>
            <p className="mt-12 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#FBF5EC]/70">
              <Music className="h-3.5 w-3.5 text-[#C9A227]" />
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
          variant="batak"
        />
      )}
    </div>
  );
}
