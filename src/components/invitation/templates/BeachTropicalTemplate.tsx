"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarPlus,
  Clock,
  Instagram,
  MailOpen,
  MapPin,
  Sun,
} from "lucide-react";
import type { PublicInvitationData } from "@/types/database";
import {
  buildGoogleCalendarUrl,
  formatIndonesianDate,
  safeExternalUrl,
} from "@/lib/utils";
import {
  FloralDivider,
  PalmLeafOrnament,
  WaveDivider,
} from "@/components/shared/FloralOrnaments";
import { CountdownTimer } from "@/components/invitation/shared/CountdownTimer";
import { FloatingMusicPlayer } from "@/components/invitation/shared/FloatingMusicPlayer";
import { GalleryLightbox } from "@/components/invitation/shared/GalleryLightbox";
import { RsvpForm } from "@/components/invitation/shared/RsvpForm";
import { WishesSection } from "@/components/invitation/shared/WishesSection";
import { GiftSection } from "@/components/invitation/shared/GiftSection";

/**
 * TEMPLATE 8: BEACH TROPICAL (Beach Wedding · Ocean Blue & Sandy Shores)
 * Coastal Celebration — palm frond opening, ocean wave dividers, airy sand
 * backdrop, seafoam accents, warm coral highlights, relaxed tropical feel.
 */
export function BeachTropicalTemplate({
  data,
}: {
  data: PublicInvitationData;
}) {
  const [opened, setOpened] = useState(false);
  const { invitation, couple, events, stories, gallery, wishes, gifts, guestContext } =
    data;

  return (
    <div className="min-h-screen bg-[#F7F1E5] text-[#23414A]">
      {/* A. OPENING INVITATION — Palm Frond Postcard */}
      <AnimatePresence>
        {!opened && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex min-h-[100dvh] items-center justify-center overflow-y-auto bg-[#E4EFEA] px-5 py-10"
          >
            {invitation.cover_image_url && (
              <img
                src={invitation.cover_image_url}
                alt="Beach Wedding Cover"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
            )}

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="relative z-10 w-full max-w-md rounded-[2rem] border border-[#1F5F6B]/25 bg-[#F7F1E5]/95 px-8 py-11 text-center shadow-editorial backdrop-blur-md"
            >
              <div className="flex items-end justify-center gap-1">
                <PalmLeafOrnament className="h-14 w-14 -scale-x-100" color="#1F5F6B" />
                <PalmLeafOrnament className="h-16 w-16" color="#1F5F6B" />
              </div>

              <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-[#1F5F6B]">
                Beach Wedding Celebration
              </p>

              <h1 className="mt-3 font-display text-4xl font-medium text-[#23414A] sm:text-5xl">
                {couple.groom_name}{" "}
                <span className="font-serif italic text-[#E07856]">&amp;</span>{" "}
                {couple.bride_name}
              </h1>

              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#1F5F6B]">
                {formatIndonesianDate(invitation.wedding_date)}
              </p>

              <div className="mt-7 rounded-2xl border border-dashed border-[#1F5F6B]/40 bg-white/80 px-5 py-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#E07856]">
                  Dear Our Beloved Guest
                </p>
                <p className="mt-1 font-serif text-2xl font-medium text-[#23414A]">
                  {guestContext.display_name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1F5F6B] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white shadow-card transition hover:bg-[#2E6E7E] active:scale-95"
              >
                <MailOpen className="h-4 w-4" />
                Buka Undangan
              </button>

              <WaveDivider className="mx-auto mt-8 h-4 w-48" color="#1F5F6B" />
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
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7F1E5]/70 via-[#F7F1E5]/45 to-[#F7F1E5]" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={opened ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center"
          >
            <PalmLeafOrnament className="h-16 w-16 opacity-90" color="#1F5F6B" />

            <p className="mt-4 text-xs uppercase tracking-[0.34em] text-[#1F5F6B]">
              The Wedding Of
            </p>

            <h2 className="mt-4 font-display text-5xl font-medium tracking-tight text-[#23414A] sm:text-7xl">
              {couple.groom_name}{" "}
              <span className="font-serif italic text-[#E07856]">&amp;</span>{" "}
              {couple.bride_name}
            </h2>

            <p className="mt-3 font-serif text-base text-[#1F5F6B]/85 sm:text-lg">
              {couple.groom_full_name} &amp; {couple.bride_full_name}
            </p>

            <WaveDivider className="my-6 h-4 w-56" color="#1F5F6B" />

            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#1F5F6B]">
              {formatIndonesianDate(invitation.wedding_date)}
            </p>

            <div className="mt-8 w-full max-w-md">
              <CountdownTimer
                targetDate={invitation.wedding_date}
                variant="beach"
              />
            </div>
          </motion.div>
        </section>

        {/* C. OPENING GREETING */}
        {invitation.opening_quote && (
          <section className="border-y border-[#1F5F6B]/20 bg-[#EAF2EE] px-5 py-20">
            <div className="relative mx-auto max-w-3xl rounded-3xl border border-[#1F5F6B]/25 bg-white/80 px-7 py-12 text-center sm:px-14">
              <WaveDivider className="mx-auto mb-6 h-4 w-48" color="#1F5F6B" />
              <p className="text-xs uppercase tracking-[0.28em] text-[#1F5F6B]">
                Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
              </p>
              <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-[#23414A] sm:text-2xl">
                &ldquo;{invitation.opening_quote}&rdquo;
              </blockquote>
              {invitation.opening_quote_source && (
                <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#E07856]">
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
              <p className="text-xs uppercase tracking-[0.3em] text-[#1F5F6B]">
                Our Happy Couple
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-[#23414A] sm:text-4xl">
                Mempelai Pria &amp; Wanita
              </h3>
              <FloralDivider className="mt-5" color="#1F5F6B" />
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
                    <PalmLeafOrnament className="h-16 w-16 opacity-75" color="#1F5F6B" />
                  </div>
                ) : (
                  <div
                    key={idx}
                    className="flex flex-col items-center rounded-[2rem] border border-[#1F5F6B]/25 bg-white/90 p-7 text-center shadow-card md:col-span-5"
                  >
                    <div className="h-60 w-48 overflow-hidden rounded-[2rem] border-2 border-[#1F5F6B]/30 p-1.5">
                      <img
                        src={person.photo}
                        alt={person.name}
                        loading="lazy"
                        className="h-full w-full rounded-[1.6rem] object-cover"
                      />
                    </div>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.24em] text-[#1F5F6B]">
                      {person.label}
                    </p>
                    <h4 className="mt-1.5 font-display text-2xl font-medium text-[#23414A]">
                      {person.name}
                    </h4>
                    {person.parents && (
                      <p className="mt-2 text-sm leading-relaxed text-[#23414A]/70">
                        {person.parents}
                      </p>
                    )}
                    {person.ig && (
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#1F5F6B]">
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
          <section className="border-y border-[#1F5F6B]/20 bg-[#EAF2EE] px-5 py-20">
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#1F5F6B]">
                  By The Sea
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Kisah Perjalanan Cinta
                </h3>
                <FloralDivider className="mt-5" color="#1F5F6B" />
              </div>

              <div className="mt-12 space-y-5">
                {stories.map((story, idx) => (
                  <div
                    key={story.id}
                    className="grid gap-5 rounded-3xl border border-[#1F5F6B]/20 bg-white/90 p-6 shadow-card md:grid-cols-12 md:items-center"
                  >
                    <div className="md:col-span-8">
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#E07856]">
                        0{idx + 1} · {story.stage_label}
                        {story.story_date ? ` · ${story.story_date}` : ""}
                      </span>
                      <h4 className="mt-1.5 font-display text-2xl font-medium text-[#23414A]">
                        {story.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#23414A]/75">
                        {story.description}
                      </p>
                    </div>
                    {story.photo_url && (
                      <div className="md:col-span-4">
                        <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#1F5F6B]/25">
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
                <p className="text-xs uppercase tracking-[0.28em] text-[#1F5F6B]">
                  Celebration By The Shore
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Rangkaian Acara Pernikahan
                </h3>
                <FloralDivider className="mt-5" color="#1F5F6B" />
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
                      className="relative flex flex-col justify-between rounded-[2rem] border border-[#1F5F6B]/25 bg-white/90 p-8 text-center shadow-card"
                    >
                      <div>
                        <span className="inline-block rounded-full border border-[#1F5F6B]/30 bg-[#EAF2EE] px-4 py-1 text-[11px] uppercase tracking-[0.22em] text-[#1F5F6B]">
                          {evt.event_type === "akad" ? "Akad Nikah" : "Resepsi"}
                        </span>
                        <h4 className="mt-4 font-display text-3xl font-medium text-[#23414A]">
                          {evt.title}
                        </h4>
                        <p className="mt-3 font-serif text-lg text-[#1F5F6B]">
                          {formatIndonesianDate(evt.event_date)}
                        </p>
                        <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-sm text-[#23414A]/80">
                          <Clock className="h-4 w-4 text-[#E07856]" />
                          {evt.start_time}
                          {evt.end_time ? ` — ${evt.end_time}` : " — Selesai"}{" "}
                          {evt.timezone}
                        </p>
                        <div className="my-5 h-px bg-[#1F5F6B]/20" />
                        <p className="font-serif text-lg font-semibold text-[#23414A]">
                          {evt.venue_name}
                        </p>
                        <p className="mt-1.5 text-sm text-[#23414A]/70">
                          {evt.venue_address}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        {mapsUrl && (
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#1F5F6B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2E6E7E]"
                          >
                            <MapPin className="h-3.5 w-3.5" />
                            Google Maps
                          </a>
                        )}
                        <a
                          href={calendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#1F5F6B]/50 px-5 py-2.5 text-xs font-medium text-[#23414A] transition hover:bg-[#1F5F6B]/10"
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
          <section className="border-y border-[#1F5F6B]/20 bg-[#EAF2EE] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#1F5F6B]">
                  Golden Hour Memories
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Galeri Foto Prewedding
                </h3>
                <FloralDivider className="mt-5" color="#1F5F6B" />
              </div>
              <GalleryLightbox images={gallery} variant="beach" />
            </div>
          </section>
        )}

        {/* H. RSVP */}
        {invitation.show_rsvp_section && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-xl">
              <div className="mb-10 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#1F5F6B]">
                  Konfirmasi
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Konfirmasi Kehadiran
                </h3>
                <FloralDivider className="mt-5" color="#1F5F6B" />
              </div>
              <RsvpForm
                invitationId={invitation.id}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="beach"
              />
            </div>
          </section>
        )}

        {/* I. WEDDING WISHES */}
        {invitation.show_wishes_section && (
          <section className="border-y border-[#1F5F6B]/20 bg-[#EAF2EE] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#1F5F6B]">
                  Doa &amp; Ucapan
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Ucapan &amp; Doa Restu
                </h3>
                <FloralDivider className="mt-5" color="#1F5F6B" />
              </div>
              <WishesSection
                invitationId={invitation.id}
                initialWishes={wishes}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="beach"
              />
            </div>
          </section>
        )}

        {/* J. WEDDING GIFT */}
        {invitation.show_gift_section && gifts.length > 0 && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#1F5F6B]">
                  Tali Asih
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Tanda Kasih
                </h3>
                <FloralDivider className="mt-5" color="#1F5F6B" />
              </div>
              <GiftSection gifts={gifts} variant="beach" />
            </div>
          </section>
        )}

        {/* K. CLOSING */}
        <section className="relative overflow-hidden bg-[#1F5F6B] px-5 py-24 text-center">
          {invitation.closing_image_url && (
            <img
              src={invitation.closing_image_url}
              alt="Closing Portrait"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
          )}
          <div className="relative z-10 mx-auto max-w-2xl">
            <PalmLeafOrnament className="mx-auto h-16 w-16" color="#F7F1E5" />
            <p className="mt-6 font-serif text-lg italic leading-relaxed text-white/90 sm:text-xl">
              {invitation.closing_message ||
                "Terima kasih atas kehadiran dan doa restu Bapak/Ibu/Saudara/i di hari bahagia kami di tepi pantai."}
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.28em] text-[#F7F1E5]/80">
              Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
            </p>
            <h3 className="mt-3 font-display text-4xl font-medium text-white sm:text-5xl">
              {couple.groom_name} &amp; {couple.bride_name}
            </h3>
            <p className="mt-12 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/60">
              <Sun className="h-3.5 w-3.5 text-[#E07856]" />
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
          variant="beach"
        />
      )}
    </div>
  );
}
