"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarPlus,
  Clock,
  Gem,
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
  LuxeDiamondOrnament,
} from "@/components/shared/FloralOrnaments";
import { CountdownTimer } from "@/components/invitation/shared/CountdownTimer";
import { FloatingMusicPlayer } from "@/components/invitation/shared/FloatingMusicPlayer";
import { GalleryLightbox } from "@/components/invitation/shared/GalleryLightbox";
import { RsvpForm } from "@/components/invitation/shared/RsvpForm";
import { WishesSection } from "@/components/invitation/shared/WishesSection";
import { GiftSection } from "@/components/invitation/shared/GiftSection";

/**
 * TEMPLATE 9: DARK LUXURY (Black Tie · Near-Black & Champagne Gold)
 * Evening Elegance — art-deco diamond monogram, hairline gold rules,
 * near-black backdrop, champagne gold serif typography, intimate gala feel.
 */
export function DarkLuxuryTemplate({
  data,
}: {
  data: PublicInvitationData;
}) {
  const [opened, setOpened] = useState(false);
  const { invitation, couple, events, stories, gallery, wishes, gifts, guestContext } =
    data;

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#F2EDE3]">
      {/* A. OPENING INVITATION — Diamond Monogram Gate */}
      <AnimatePresence>
        {!opened && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-y-auto bg-[#08080A] px-5 py-10 text-center"
          >
            {invitation.cover_image_url && (
              <img
                src={invitation.cover_image_url}
                alt="Dark Luxury Cover"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.12),rgba(8,8,10,0.94)_70%)]" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 flex w-full max-w-md flex-col items-center border border-[#C6A15B]/40 bg-[#0D0D0F]/90 px-7 py-10 shadow-2xl backdrop-blur-md"
            >
              <LuxeDiamondOrnament className="h-16 w-16" color="#C6A15B" />

              <p className="mt-4 text-[11px] uppercase tracking-[0.4em] text-[#C6A15B]">
                Black Tie Celebration
              </p>

              <h1 className="mt-3 font-display text-4xl font-light tracking-wide text-[#F2EDE3] sm:text-5xl">
                {couple.groom_name}{" "}
                <span className="font-serif italic text-[#C6A15B]">&amp;</span>{" "}
                {couple.bride_name}
              </h1>

              <div className="mt-5 flex items-center gap-3">
                <span className="h-px w-10 bg-[#C6A15B]/60" />
                <Gem className="h-3.5 w-3.5 text-[#C6A15B]" />
                <span className="h-px w-10 bg-[#C6A15B]/60" />
              </div>

              <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#C6A15B]/85">
                {formatIndonesianDate(invitation.wedding_date)}
              </p>

              <div className="mt-7 w-full border border-[#C6A15B]/30 bg-[#17171B]/80 px-5 py-4">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6A15B]">
                  Kepada Yth.
                </p>
                <p className="mt-1.5 font-serif text-xl font-medium text-white">
                  {guestContext.display_name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className="mt-7 inline-flex items-center gap-2.5 bg-[#C6A15B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0D0D0F] transition hover:bg-[#D9BC7E] active:scale-95"
              >
                <MailOpen className="h-4 w-4" />
                Buka Undangan
              </button>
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
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D0D0F]/75 via-[#0D0D0F]/55 to-[#0D0D0F]" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={opened ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center"
          >
            <LuxeDiamondOrnament className="h-14 w-14 opacity-90" color="#C6A15B" />

            <p className="mt-4 text-xs uppercase tracking-[0.4em] text-[#C6A15B]">
              The Wedding Of
            </p>

            <h2 className="mt-4 font-display text-5xl font-light tracking-wide text-[#F2EDE3] sm:text-7xl">
              {couple.groom_name}{" "}
              <span className="font-serif italic text-[#C6A15B]">&amp;</span>{" "}
              {couple.bride_name}
            </h2>

            <p className="mt-3 font-serif text-base text-[#C6A15B]/85 sm:text-lg">
              {couple.groom_full_name} &amp; {couple.bride_full_name}
            </p>

            <FloralDivider className="my-6" color="#C6A15B" />

            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#C6A15B]">
              {formatIndonesianDate(invitation.wedding_date)}
            </p>

            <div className="mt-8 w-full max-w-md">
              <CountdownTimer
                targetDate={invitation.wedding_date}
                variant="luxury"
              />
            </div>
          </motion.div>
        </section>

        {/* C. OPENING GREETING */}
        {invitation.opening_quote && (
          <section className="border-y border-[#C6A15B]/25 bg-[#121214] px-5 py-20">
            <div className="relative mx-auto max-w-3xl border border-[#C6A15B]/30 bg-[#0D0D0F]/70 px-7 py-12 text-center sm:px-14">
              <LuxeDiamondOrnament className="mx-auto mb-6 h-10 w-10 opacity-80" color="#C6A15B" />
              <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">
                Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
              </p>
              <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-[#F2EDE3] sm:text-2xl">
                &ldquo;{invitation.opening_quote}&rdquo;
              </blockquote>
              {invitation.opening_quote_source && (
                <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#C6A15B]">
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
              <p className="text-xs uppercase tracking-[0.3em] text-[#C6A15B]">
                An Evening Of Elegance
              </p>
              <h3 className="mt-2 font-display text-3xl font-light tracking-wide text-[#F2EDE3] sm:text-4xl">
                Mempelai Pria &amp; Wanita
              </h3>
              <FloralDivider className="mt-5" color="#C6A15B" />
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
                    <LuxeDiamondOrnament className="h-12 w-12 opacity-75" color="#C6A15B" />
                  </div>
                ) : (
                  <div
                    key={idx}
                    className="flex flex-col items-center border border-[#C6A15B]/35 bg-[#121214]/80 p-7 text-center shadow-xl md:col-span-5"
                  >
                    <div className="h-60 w-48 overflow-hidden border-2 border-[#C6A15B]/60 p-1.5">
                      <img
                        src={person.photo}
                        alt={person.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.24em] text-[#C6A15B]">
                      {person.label}
                    </p>
                    <h4 className="mt-1.5 font-display text-2xl font-light tracking-wide text-[#F2EDE3]">
                      {person.name}
                    </h4>
                    {person.parents && (
                      <p className="mt-2 text-sm leading-relaxed text-[#F2EDE3]/70">
                        {person.parents}
                      </p>
                    )}
                    {person.ig && (
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#C6A15B]">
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
          <section className="border-y border-[#C6A15B]/25 bg-[#121214] px-5 py-20">
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">
                  Our Story
                </p>
                <h3 className="mt-2 font-display text-3xl font-light tracking-wide sm:text-4xl">
                  Kisah Perjalanan Cinta
                </h3>
                <FloralDivider className="mt-5" color="#C6A15B" />
              </div>

              <div className="mt-12 space-y-5">
                {stories.map((story, idx) => (
                  <div
                    key={story.id}
                    className="grid gap-5 border border-[#C6A15B]/30 bg-[#0D0D0F]/90 p-6 md:grid-cols-12 md:items-center"
                  >
                    <div className="md:col-span-8">
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#C6A15B]">
                        0{idx + 1} · {story.stage_label}
                        {story.story_date ? ` · ${story.story_date}` : ""}
                      </span>
                      <h4 className="mt-1.5 font-display text-2xl font-light tracking-wide text-[#F2EDE3]">
                        {story.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#F2EDE3]/75">
                        {story.description}
                      </p>
                    </div>
                    {story.photo_url && (
                      <div className="md:col-span-4">
                        <div className="aspect-[16/10] overflow-hidden border border-[#C6A15B]/35">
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
                <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">
                  The Celebration
                </p>
                <h3 className="mt-2 font-display text-3xl font-light tracking-wide sm:text-4xl">
                  Rangkaian Acara Pernikahan
                </h3>
                <FloralDivider className="mt-5" color="#C6A15B" />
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
                      className="relative flex flex-col justify-between border border-[#C6A15B]/45 bg-[#121214] p-8 text-center shadow-xl"
                    >
                      <div>
                        <span className="inline-block border border-[#C6A15B]/40 bg-[#0D0D0F] px-4 py-1 text-[11px] uppercase tracking-[0.22em] text-[#C6A15B]">
                          {evt.event_type === "akad" ? "Akad Nikah" : "Resepsi"}
                        </span>
                        <h4 className="mt-4 font-display text-3xl font-light tracking-wide text-[#F2EDE3]">
                          {evt.title}
                        </h4>
                        <p className="mt-3 font-serif text-lg text-[#C6A15B]">
                          {formatIndonesianDate(evt.event_date)}
                        </p>
                        <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-sm text-[#F2EDE3]/80">
                          <Clock className="h-4 w-4 text-[#C6A15B]" />
                          {evt.start_time}
                          {evt.end_time ? ` — ${evt.end_time}` : " — Selesai"}{" "}
                          {evt.timezone}
                        </p>
                        <div className="my-5 h-px bg-[#C6A15B]/25" />
                        <p className="font-serif text-lg font-semibold text-[#F2EDE3]">
                          {evt.venue_name}
                        </p>
                        <p className="mt-1.5 text-sm text-[#F2EDE3]/70">
                          {evt.venue_address}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        {mapsUrl && (
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-[#C6A15B] px-5 py-2.5 text-xs font-semibold text-[#0D0D0F] transition hover:bg-[#D9BC7E]"
                          >
                            <MapPin className="h-3.5 w-3.5" />
                            Google Maps
                          </a>
                        )}
                        <a
                          href={calendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-[#C6A15B]/60 px-5 py-2.5 text-xs font-medium text-[#F2EDE3] transition hover:bg-[#C6A15B]/15"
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
          <section className="border-y border-[#C6A15B]/25 bg-[#121214] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">
                  Captured In Gold
                </p>
                <h3 className="mt-2 font-display text-3xl font-light tracking-wide sm:text-4xl">
                  Galeri Foto Prewedding
                </h3>
                <FloralDivider className="mt-5" color="#C6A15B" />
              </div>
              <GalleryLightbox images={gallery} variant="luxury" />
            </div>
          </section>
        )}

        {/* H. RSVP */}
        {invitation.show_rsvp_section && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-xl">
              <div className="mb-10 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">
                  Konfirmasi
                </p>
                <h3 className="mt-2 font-display text-3xl font-light tracking-wide sm:text-4xl">
                  Konfirmasi Kehadiran
                </h3>
                <FloralDivider className="mt-5" color="#C6A15B" />
              </div>
              <RsvpForm
                invitationId={invitation.id}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="luxury"
              />
            </div>
          </section>
        )}

        {/* I. WEDDING WISHES */}
        {invitation.show_wishes_section && (
          <section className="border-y border-[#C6A15B]/25 bg-[#121214] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">
                  With Love
                </p>
                <h3 className="mt-2 font-display text-3xl font-light tracking-wide sm:text-4xl">
                  Ucapan &amp; Doa Restu
                </h3>
                <FloralDivider className="mt-5" color="#C6A15B" />
              </div>
              <WishesSection
                invitationId={invitation.id}
                initialWishes={wishes}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="luxury"
              />
            </div>
          </section>
        )}

        {/* J. WEDDING GIFT */}
        {invitation.show_gift_section && gifts.length > 0 && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">
                  Tali Asih
                </p>
                <h3 className="mt-2 font-display text-3xl font-light tracking-wide sm:text-4xl">
                  Tanda Kasih
                </h3>
                <FloralDivider className="mt-5" color="#C6A15B" />
              </div>
              <GiftSection gifts={gifts} variant="luxury" />
            </div>
          </section>
        )}

        {/* K. CLOSING */}
        <section className="relative overflow-hidden bg-[#08080A] px-5 py-24 text-center">
          {invitation.closing_image_url && (
            <img
              src={invitation.closing_image_url}
              alt="Closing Portrait"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
          )}
          <div className="relative z-10 mx-auto max-w-2xl">
            <LuxeDiamondOrnament className="mx-auto h-14 w-14" color="#C6A15B" />
            <p className="mt-6 font-serif text-lg italic leading-relaxed text-[#F2EDE3]/90 sm:text-xl">
              {invitation.closing_message ||
                "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai."}
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.28em] text-[#C6A15B]">
              Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
            </p>
            <h3 className="mt-3 font-display text-4xl font-light tracking-wide sm:text-5xl">
              {couple.groom_name} &amp; {couple.bride_name}
            </h3>
            <p className="mt-12 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#C6A15B]/60">
              <Gem className="h-3.5 w-3.5 text-[#C6A15B]" />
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
          variant="luxury"
        />
      )}
    </div>
  );
}
