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
  IslamicStarOrnament,
} from "@/components/shared/FloralOrnaments";
import { CountdownTimer } from "@/components/invitation/shared/CountdownTimer";
import { FloatingMusicPlayer } from "@/components/invitation/shared/FloatingMusicPlayer";
import { GalleryLightbox } from "@/components/invitation/shared/GalleryLightbox";
import { RsvpForm } from "@/components/invitation/shared/RsvpForm";
import { WishesSection } from "@/components/invitation/shared/WishesSection";
import { GiftSection } from "@/components/invitation/shared/GiftSection";

/**
 * TEMPLATE 5: ISLAMIC EMERALD (Islami Modern · Medina Emerald & Mihrab Arch)
 * Serene Islamic Contemporary — Bismillah calligraphy, Mihrab arch opening,
 * 8-point Rub el Hizb geometric stars, calm emerald & champagne gold accents.
 */
export function IslamicEmeraldTemplate({
  data,
}: {
  data: PublicInvitationData;
}) {
  const [opened, setOpened] = useState(false);
  const { invitation, couple, events, stories, gallery, wishes, gifts, guestContext } =
    data;

  return (
    <div className="min-h-screen bg-[#F4F8F6] text-[#14332B]">
      {/* A. OPENING INVITATION — Mihrab Arch Gate */}
      <AnimatePresence>
        {!opened && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-y-auto bg-[#14332B] px-5 py-10 text-center text-[#F4F8F6]"
          >
            {invitation.cover_image_url && (
              <img
                src={invitation.cover_image_url}
                alt="Islamic Wedding Cover"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E2620]/80 via-[#14332B]/75 to-[#0E2620]/95" />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 flex w-full max-w-md flex-col items-center rounded-t-[13rem] rounded-b-[2rem] border border-[#C7A562]/55 bg-[#14332B]/85 px-8 pb-10 pt-14 shadow-2xl backdrop-blur-md"
            >
              <IslamicStarOrnament className="h-12 w-12" color="#C7A562" />

              <p className="mt-4 font-serif text-xl text-[#E8D5A8]">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>

              <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-[#C7A562]">
                Walimatul Ursy
              </p>

              <h1 className="mt-3 font-display text-4xl font-medium text-white sm:text-5xl">
                {couple.groom_name}{" "}
                <span className="font-serif italic text-[#C7A562]">&amp;</span>{" "}
                {couple.bride_name}
              </h1>

              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#D7E6E0]">
                {formatIndonesianDate(invitation.wedding_date)}
              </p>

              <div className="mt-7 w-full rounded-2xl border border-[#C7A562]/30 bg-white/5 px-5 py-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C7A562]">
                  Kepada Yth. Bapak/Ibu/Saudara/i
                </p>
                <p className="mt-1.5 font-serif text-xl font-medium text-white">
                  {guestContext.display_name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C7A562] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#14332B] shadow-gold transition hover:bg-[#D8BA7D] active:scale-95"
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
        <section className="relative overflow-hidden bg-gradient-to-b from-[#14332B] via-[#1D473C] to-[#F4F8F6] px-5 pb-20 pt-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={opened ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mx-auto flex max-w-3xl flex-col items-center"
          >
            <p className="font-serif text-2xl text-[#E8D5A8]">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[#C7A562]">
              The Wedding Of
            </p>

            <div className="mt-7 w-full max-w-sm rounded-t-[13rem] rounded-b-3xl border-2 border-[#C7A562]/60 bg-[#14332B]/40 p-2.5 shadow-2xl">
              <div className="aspect-[3/4] overflow-hidden rounded-t-[12.2rem] rounded-b-2xl bg-[#14332B]">
                {invitation.hero_image_url && (
                  <img
                    src={invitation.hero_image_url}
                    alt={invitation.title}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>

            <h2 className="mt-8 font-display text-4xl font-medium text-[#14332B] sm:text-6xl">
              {couple.groom_name}{" "}
              <span className="font-serif italic text-[#C7A562]">&amp;</span>{" "}
              {couple.bride_name}
            </h2>
            <p className="mt-2 font-serif text-base text-[#355A50]">
              {couple.groom_full_name} &amp; {couple.bride_full_name}
            </p>

            <FloralDivider className="my-6" color="#C7A562" />

            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#1D473C]">
              {formatIndonesianDate(invitation.wedding_date)}
            </p>

            <div className="mt-8 w-full max-w-md">
              <CountdownTimer
                targetDate={invitation.wedding_date}
                variant="emerald"
              />
            </div>
          </motion.div>
        </section>

        {/* C. OPENING GREETING */}
        {invitation.opening_quote && (
          <section className="px-5 py-16">
            <div className="mx-auto max-w-3xl rounded-[2.2rem] border border-[#1D473C]/15 bg-white px-7 py-12 text-center shadow-card sm:px-14">
              <IslamicStarOrnament className="mx-auto h-10 w-10" color="#C7A562" />
              <p className="mt-4 text-xs uppercase tracking-[0.24em] text-[#1D473C]">
                Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
              </p>
              <blockquote className="mt-4 font-serif text-xl italic leading-relaxed text-[#14332B] sm:text-2xl">
                &ldquo;{invitation.opening_quote}&rdquo;
              </blockquote>
              {invitation.opening_quote_source && (
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A562]">
                  {invitation.opening_quote_source}
                </p>
              )}
            </div>
          </section>
        )}

        {/* D. COUPLE PROFILE */}
        <section className="px-5 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.28em] text-[#C7A562]">
                Dengan Memohon Rahmat Allah SWT
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                Mempelai Berbahagia
              </h3>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {[
                {
                  role: "Mempelai Pria",
                  name: couple.groom_full_name,
                  parents: couple.groom_parents,
                  photo:
                    couple.groom_photo_url ||
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
                  ig: couple.groom_instagram,
                },
                {
                  role: "Mempelai Wanita",
                  name: couple.bride_full_name,
                  parents: couple.bride_parents,
                  photo:
                    couple.bride_photo_url ||
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
                  ig: couple.bride_instagram,
                },
              ].map((person) => (
                <div
                  key={person.role}
                  className="flex flex-col items-center rounded-[2rem] border border-[#1D473C]/15 bg-white p-7 text-center shadow-card"
                >
                  <div className="h-64 w-52 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#C7A562]/50 p-1.5">
                    <img
                      src={person.photo}
                      alt={person.name}
                      loading="lazy"
                      className="h-full w-full rounded-t-full rounded-b-xl object-cover"
                    />
                  </div>
                  <span className="mt-5 rounded-full bg-[#F4F8F6] px-4 py-1 text-[11px] uppercase tracking-[0.2em] text-[#1D473C]">
                    {person.role}
                  </span>
                  <h4 className="mt-3 font-display text-2xl font-medium">
                    {person.name}
                  </h4>
                  {person.parents && (
                    <p className="mt-2 text-sm text-[#4A685F]">{person.parents}</p>
                  )}
                  {person.ig && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#C7A562]">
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
          <section className="bg-[#E8F1ED]/70 px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C7A562]">
                  Takdir Indah
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Perjalanan Cinta Kami
                </h3>
                <FloralDivider className="mt-5" color="#C7A562" />
              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2">
                {stories.map((story, idx) => (
                  <div
                    key={story.id}
                    className="rounded-3xl border border-[#1D473C]/15 bg-white p-6 shadow-card"
                  >
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#C7A562]">
                      <span>
                        0{idx + 1} · {story.stage_label}
                      </span>
                      <span>{story.story_date}</span>
                    </div>
                    <h4 className="mt-2 font-display text-xl font-medium">
                      {story.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A685F]">
                      {story.description}
                    </p>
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
                <p className="text-xs uppercase tracking-[0.28em] text-[#C7A562]">
                  InsyaAllah Dilaksanakan Pada
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Akad Nikah &amp; Walimatul Ursy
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
                    details: `Undangan ${couple.groom_full_name} & ${couple.bride_full_name}`,
                  });

                  return (
                    <div
                      key={evt.id}
                      className="flex flex-col justify-between rounded-t-[4rem] rounded-b-3xl border border-[#C7A562]/45 bg-white p-8 text-center shadow-card"
                    >
                      <div>
                        <IslamicStarOrnament
                          className="mx-auto h-9 w-9"
                          color="#C7A562"
                        />
                        <h4 className="mt-3 font-display text-3xl font-medium">
                          {evt.title}
                        </h4>
                        <p className="mt-2 font-serif text-lg font-medium text-[#1D473C]">
                          {formatIndonesianDate(evt.event_date)}
                        </p>
                        <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-sm text-[#4A685F]">
                          <Clock className="h-4 w-4 text-[#C7A562]" />
                          {evt.start_time}
                          {evt.end_time ? ` — ${evt.end_time}` : " — Selesai"}{" "}
                          {evt.timezone}
                        </p>
                        <div className="my-5 h-px bg-[#E8F1ED]" />
                        <p className="font-semibold text-[#14332B]">
                          {evt.venue_name}
                        </p>
                        <p className="mt-1.5 text-sm text-[#4A685F]">
                          {evt.venue_address}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        {mapsUrl && (
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#14332B] px-5 py-2.5 text-xs font-medium text-[#F4F8F6] transition hover:bg-[#1D473C]"
                          >
                            <MapPin className="h-3.5 w-3.5" />
                            Google Maps
                          </a>
                        )}
                        <a
                          href={calendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#14332B]/35 px-5 py-2.5 text-xs font-medium text-[#14332B] transition hover:bg-[#F4F8F6]"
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
          <section className="bg-[#E8F1ED]/70 px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C7A562]">
                  Momen Bahagia
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Galeri Foto
                </h3>
              </div>
              <GalleryLightbox images={gallery} variant="emerald" />
            </div>
          </section>
        )}

        {/* H. RSVP */}
        {invitation.show_rsvp_section && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-xl">
              <div className="mb-10 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C7A562]">
                  Konfirmasi Kehadiran
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  RSVP
                </h3>
              </div>
              <RsvpForm
                invitationId={invitation.id}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="emerald"
              />
            </div>
          </section>
        )}

        {/* I. WEDDING WISHES */}
        {invitation.show_wishes_section && (
          <section className="bg-[#E8F1ED]/70 px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C7A562]">
                  Barakallahu Lakuma
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Doa &amp; Ucapan Restu
                </h3>
              </div>
              <WishesSection
                invitationId={invitation.id}
                initialWishes={wishes}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="emerald"
              />
            </div>
          </section>
        )}

        {/* J. WEDDING GIFT */}
        {invitation.show_gift_section && gifts.length > 0 && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C7A562]">
                  Wedding Gift
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  Kirim Tanda Kasih
                </h3>
              </div>
              <GiftSection gifts={gifts} variant="emerald" />
            </div>
          </section>
        )}

        {/* K. CLOSING */}
        <section className="relative overflow-hidden bg-[#14332B] px-5 py-24 text-center text-[#F4F8F6]">
          {invitation.closing_image_url && (
            <img
              src={invitation.closing_image_url}
              alt="Closing Portrait"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
          )}
          <div className="relative z-10 mx-auto max-w-2xl">
            <IslamicStarOrnament className="mx-auto h-11 w-11" color="#C7A562" />
            <p className="mt-6 font-serif text-lg italic leading-relaxed text-[#E8F1ED] sm:text-xl">
              {invitation.closing_message ||
                "Jazakumullahu Khairan Katsiran atas kehadiran serta doa restu yang diberikan."}
            </p>
            <p className="mt-7 text-xs uppercase tracking-[0.24em] text-[#C7A562]">
              Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
            </p>
            <h3 className="mt-2 font-display text-4xl font-medium sm:text-5xl">
              {couple.groom_name} &amp; {couple.bride_name}
            </h3>
            <p className="mt-12 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#C7A562]/75">
              <Heart className="h-3 w-3 fill-[#C7A562]" />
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
          variant="emerald"
        />
      )}
    </div>
  );
}
