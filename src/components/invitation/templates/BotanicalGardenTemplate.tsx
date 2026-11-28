"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarPlus,
  Clock,
  Instagram,
  Leaf,
  MailOpen,
  MapPin,
} from "lucide-react";
import type { PublicInvitationData } from "@/types/database";
import {
  buildGoogleCalendarUrl,
  formatIndonesianDate,
  safeExternalUrl,
} from "@/lib/utils";
import { OliveBranchOrnament } from "@/components/shared/FloralOrnaments";
import { CountdownTimer } from "@/components/invitation/shared/CountdownTimer";
import { FloatingMusicPlayer } from "@/components/invitation/shared/FloatingMusicPlayer";
import { GalleryLightbox } from "@/components/invitation/shared/GalleryLightbox";
import { RsvpForm } from "@/components/invitation/shared/RsvpForm";
import { WishesSection } from "@/components/invitation/shared/WishesSection";
import { GiftSection } from "@/components/invitation/shared/GiftSection";

/**
 * TEMPLATE 6: BOTANICAL SAGE GARDEN (Outdoor Rustic · Olive Linen & Terracotta)
 * Intimate Outdoor Aesthetic — Linen postcard opening, olive branch illustrations,
 * polaroid couple frames, warm terracotta accents, organic garden layout.
 */
export function BotanicalGardenTemplate({
  data,
}: {
  data: PublicInvitationData;
}) {
  const [opened, setOpened] = useState(false);
  const { invitation, couple, events, stories, gallery, wishes, gifts, guestContext } =
    data;

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#2E352D]">
      {/* A. OPENING INVITATION — Linen Postcard */}
      <AnimatePresence>
        {!opened && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex min-h-[100dvh] items-center justify-center overflow-y-auto bg-[#E9EAE2] px-5 py-10"
          >
            {invitation.cover_image_url && (
              <img
                src={invitation.cover_image_url}
                alt="Garden Wedding Cover"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
            )}

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="relative z-10 w-full max-w-md rounded-[2rem] border border-[#5A6E58]/30 bg-[#F6F4EE]/95 px-8 py-11 text-center shadow-editorial backdrop-blur-md"
            >
              <OliveBranchOrnament className="mx-auto h-10 w-36" />

              <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-[#5A6E58]">
                Intimate Garden Wedding
              </p>

              <h1 className="mt-3 font-display text-4xl font-medium text-[#2E352D] sm:text-5xl">
                {couple.groom_name}{" "}
                <span className="font-serif italic text-[#C47D61]">&amp;</span>{" "}
                {couple.bride_name}
              </h1>

              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#5A6E58]">
                {formatIndonesianDate(invitation.wedding_date)}
              </p>

              <div className="mt-7 rounded-2xl border border-dashed border-[#5A6E58]/40 bg-white/80 px-5 py-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C47D61]">
                  Dear Our Beloved Guest
                </p>
                <p className="mt-1 font-serif text-2xl font-medium text-[#2E352D]">
                  {guestContext.display_name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#5A6E58] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F6F4EE] shadow-card transition hover:bg-[#465744] active:scale-95"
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
        <section className="px-5 pb-20 pt-16 sm:pt-24">
          <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={opened ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75 }}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto max-w-md rounded-3xl bg-white p-3.5 pb-12 shadow-editorial">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#E9EAE2]">
                  {invitation.hero_image_url && (
                    <img
                      src={invitation.hero_image_url}
                      alt={invitation.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <p className="mt-4 text-center font-serif text-lg italic text-[#5A6E58]">
                  {couple.groom_name} &amp; {couple.bride_name} ·{" "}
                  {formatIndonesianDate(invitation.wedding_date)}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={opened ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85 }}
              className="text-center lg:col-span-6 lg:text-left"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9EAE2] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#5A6E58]">
                <Leaf className="h-3.5 w-3.5 text-[#C47D61]" />
                Save The Date
              </span>

              <h2 className="mt-5 font-display text-5xl font-medium leading-[1.08] text-[#2E352D] sm:text-6xl">
                {couple.groom_name}
                <span className="mx-3 font-serif italic text-[#C47D61]">&amp;</span>
                {couple.bride_name}
              </h2>

              <p className="mt-4 text-sm text-[#5A6E58]">
                {couple.groom_full_name} &amp; {couple.bride_full_name}
              </p>

              <div className="mt-8 max-w-md mx-auto lg:mx-0">
                <CountdownTimer
                  targetDate={invitation.wedding_date}
                  variant="botanical"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* C. OPENING GREETING */}
        {invitation.opening_quote && (
          <section className="border-y border-[#5A6E58]/15 bg-[#EFECE3] px-5 py-16">
            <div className="mx-auto max-w-3xl text-center">
              <OliveBranchOrnament className="mx-auto h-9 w-32" />
              <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-[#2E352D] sm:text-2xl">
                &ldquo;{invitation.opening_quote}&rdquo;
              </blockquote>
              {invitation.opening_quote_source && (
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.22em] text-[#C47D61]">
                  — {invitation.opening_quote_source} —
                </p>
              )}
            </div>
          </section>
        )}

        {/* D. COUPLE PROFILE — Polaroid Rustic Cards */}
        <section className="px-5 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.26em] text-[#5A6E58]">
                Meet The Couple
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                Mempelai Berbahagia
              </h3>
            </div>

            <div className="mt-14 grid gap-10 md:grid-cols-2">
              {[
                {
                  role: "The Groom",
                  name: couple.groom_full_name,
                  parents: couple.groom_parents,
                  photo:
                    couple.groom_photo_url ||
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
                  ig: couple.groom_instagram,
                  tilt: "-rotate-1",
                },
                {
                  role: "The Bride",
                  name: couple.bride_full_name,
                  parents: couple.bride_parents,
                  photo:
                    couple.bride_photo_url ||
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
                  ig: couple.bride_instagram,
                  tilt: "rotate-1",
                },
              ].map((person) => (
                <div
                  key={person.role}
                  className={`rounded-3xl border border-[#5A6E58]/20 bg-white p-5 pb-8 text-center shadow-card transition-transform hover:rotate-0 ${person.tilt}`}
                >
                  <div className="aspect-[4/4] overflow-hidden rounded-2xl bg-[#E9EAE2]">
                    <img
                      src={person.photo}
                      alt={person.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.24em] text-[#C47D61]">
                    {person.role}
                  </p>
                  <h4 className="mt-1 font-display text-2xl font-medium">
                    {person.name}
                  </h4>
                  {person.parents && (
                    <p className="mt-2 text-sm text-[#5A6E58]">{person.parents}</p>
                  )}
                  {person.ig && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#5A6E58]">
                      <Instagram className="h-3.5 w-3.5" />
                      {person.ig}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* E. LOVE STORY */}
        {invitation.show_story_section && stories.length > 0 && (
          <section className="border-y border-[#5A6E58]/15 bg-[#EFECE3] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.26em] text-[#5A6E58]">
                  Our Story
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Kisah Cinta Kami
                </h3>
                <OliveBranchOrnament className="mx-auto mt-4 h-8 w-32" />
              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {stories.map((story, idx) => (
                  <div
                    key={story.id}
                    className="flex flex-col overflow-hidden rounded-3xl border border-[#5A6E58]/20 bg-white shadow-card"
                  >
                    {story.photo_url && (
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={story.photo_url}
                          alt={story.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#C47D61]">
                        0{idx + 1} · {story.stage_label}
                      </span>
                      <h4 className="mt-1.5 font-display text-xl font-medium">
                        {story.title}
                      </h4>
                      {story.story_date && (
                        <p className="text-xs text-[#5A6E58]">
                          {story.story_date}
                        </p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-[#4C584B]">
                        {story.description}
                      </p>
                    </div>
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
                <p className="text-xs uppercase tracking-[0.26em] text-[#5A6E58]">
                  Wedding Itinerary
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Jadwal &amp; Lokasi Acara
                </h3>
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
                    details: `Garden Wedding of ${couple.groom_full_name} & ${couple.bride_full_name}`,
                  });

                  return (
                    <div
                      key={evt.id}
                      className="flex flex-col justify-between rounded-3xl border border-[#5A6E58]/25 bg-white p-8 shadow-card"
                    >
                      <div>
                        <span className="inline-block rounded-full bg-[#EFECE3] px-4 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5A6E58]">
                          {evt.event_type === "akad" ? "Akad Nikah" : "Resepsi"}
                        </span>
                        <h4 className="mt-4 font-display text-3xl font-medium">
                          {evt.title}
                        </h4>
                        <p className="mt-2 font-serif text-lg text-[#2E352D]">
                          {formatIndonesianDate(evt.event_date)}
                        </p>
                        <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#5A6E58]">
                          <Clock className="h-4 w-4 text-[#C47D61]" />
                          {evt.start_time}
                          {evt.end_time ? ` — ${evt.end_time}` : " — Selesai"}{" "}
                          {evt.timezone}
                        </p>
                        <div className="my-5 h-px bg-[#EFECE3]" />
                        <p className="font-semibold text-[#2E352D]">
                          {evt.venue_name}
                        </p>
                        <p className="mt-1 text-sm text-[#4C584B]">
                          {evt.venue_address}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap gap-3">
                        {mapsUrl && (
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#5A6E58] px-5 py-2.5 text-xs font-medium text-[#F6F4EE] transition hover:bg-[#465744]"
                          >
                            <MapPin className="h-3.5 w-3.5" />
                            Google Maps
                          </a>
                        )}
                        <a
                          href={calendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#5A6E58]/40 px-5 py-2.5 text-xs font-medium text-[#2E352D] transition hover:bg-[#EFECE3]"
                        >
                          <CalendarPlus className="h-3.5 w-3.5" />
                          Simpan Tanggal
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
          <section className="border-y border-[#5A6E58]/15 bg-[#EFECE3] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.26em] text-[#5A6E58]">
                  Captured Memories
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Galeri Foto
                </h3>
              </div>
              <GalleryLightbox images={gallery} variant="botanical" />
            </div>
          </section>
        )}

        {/* H. RSVP */}
        {invitation.show_rsvp_section && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-xl">
              <div className="mb-10 text-center">
                <p className="text-xs uppercase tracking-[0.26em] text-[#5A6E58]">
                  RSVP
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Konfirmasi Kehadiran
                </h3>
              </div>
              <RsvpForm
                invitationId={invitation.id}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="botanical"
              />
            </div>
          </section>
        )}

        {/* I. WEDDING WISHES */}
        {invitation.show_wishes_section && (
          <section className="border-y border-[#5A6E58]/15 bg-[#EFECE3] px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.26em] text-[#5A6E58]">
                  Warm Wishes
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Ucapan &amp; Doa
                </h3>
              </div>
              <WishesSection
                invitationId={invitation.id}
                initialWishes={wishes}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="botanical"
              />
            </div>
          </section>
        )}

        {/* J. WEDDING GIFT */}
        {invitation.show_gift_section && gifts.length > 0 && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.26em] text-[#5A6E58]">
                  Wedding Gift
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Tanda Kasih
                </h3>
              </div>
              <GiftSection gifts={gifts} variant="botanical" />
            </div>
          </section>
        )}

        {/* K. CLOSING */}
        <section className="relative overflow-hidden bg-[#2E352D] px-5 py-24 text-center text-[#F6F4EE]">
          {invitation.closing_image_url && (
            <img
              src={invitation.closing_image_url}
              alt="Closing Portrait"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
          )}
          <div className="relative z-10 mx-auto max-w-2xl">
            <OliveBranchOrnament className="mx-auto h-9 w-32" color="#B5C4B2" />
            <p className="mt-6 font-serif text-lg italic leading-relaxed text-[#F6F4EE]/90 sm:text-xl">
              {invitation.closing_message ||
                "Terima kasih telah hadir dan merayakan awal perjalanan baru kami."}
            </p>
            <h3 className="mt-7 font-display text-4xl font-medium sm:text-5xl">
              {couple.groom_name} &amp; {couple.bride_name}
            </h3>
            <p className="mt-12 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#B5C4B2]/75">
              <Leaf className="h-3.5 w-3.5 text-[#C47D61]" />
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
          variant="botanical"
        />
      )}
    </div>
  );
}
