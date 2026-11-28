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
  Sparkles,
} from "lucide-react";
import type { PublicInvitationData } from "@/types/database";
import {
  buildGoogleCalendarUrl,
  formatIndonesianDate,
  safeExternalUrl,
} from "@/lib/utils";
import {
  BotanicalCorner,
  BotanicalWreath,
} from "@/components/shared/FloralOrnaments";
import { CountdownTimer } from "@/components/invitation/shared/CountdownTimer";
import { FloatingMusicPlayer } from "@/components/invitation/shared/FloatingMusicPlayer";
import { GalleryLightbox } from "@/components/invitation/shared/GalleryLightbox";
import { RsvpForm } from "@/components/invitation/shared/RsvpForm";
import { WishesSection } from "@/components/invitation/shared/WishesSection";
import { GiftSection } from "@/components/invitation/shared/GiftSection";

/**
 * TEMPLATE 2: ROMANTIC BLOSSOM (Dusty Rose & Botanical Floral)
 * Soft Garden Romance — Botanical petal veil opening, asymmetrical blush editorial hero,
 * overlapping polaroid-like couple profiles, ribbon storybook chapters, organic gallery.
 */
export function RomanticBlossomTemplate({
  data,
}: {
  data: PublicInvitationData;
}) {
  const [opened, setOpened] = useState(false);
  const { invitation, couple, events, stories, gallery, wishes, gifts, guestContext } =
    data;

  return (
    <div className="min-h-screen bg-[#FDF8F7] text-[#4F3B3B]">
      {/* A. OPENING INVITATION — Botanical Petal Veil */}
      <AnimatePresence>
        {!opened && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex min-h-[100dvh] items-center justify-center overflow-y-auto bg-[#F7ECEC] px-5 py-10"
          >
            {invitation.cover_image_url && (
              <img
                src={invitation.cover_image_url}
                alt="Blossom Wedding Cover"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
            )}
            <BotanicalCorner
              className="absolute left-0 top-0 h-44 w-44 rotate-90 sm:h-60 sm:w-60"
              color="#C99A9A"
            />
            <BotanicalCorner
              className="absolute bottom-0 right-0 h-44 w-44 -rotate-90 sm:h-60 sm:w-60"
              color="#C99A9A"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="relative z-10 w-full max-w-md rounded-[2.6rem] border border-[#C99A9A]/45 bg-white/85 px-8 py-12 text-center shadow-editorial backdrop-blur-md"
            >
              <BotanicalWreath className="h-10 w-28" color="#C99A9A" />

              <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-[#A37272]">
                You Are Cordially Invited
              </p>

              <h1 className="mt-4 font-display text-4xl font-medium italic text-[#4F3B3B] sm:text-5xl">
                {couple.groom_name} &amp; {couple.bride_name}
              </h1>

              <p className="mt-2 text-xs tracking-[0.2em] text-[#8E6F6F]">
                {formatIndonesianDate(invitation.wedding_date)}
              </p>

              <div className="mt-8 rounded-3xl bg-[#F7ECEC]/80 px-5 py-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#A37272]">
                  Special Invitation For
                </p>
                <p className="mt-1 font-serif text-2xl font-medium text-[#4F3B3B]">
                  {guestContext.display_name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#A37272] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white shadow-card transition-all hover:bg-[#8E5F5F] active:scale-95"
              >
                <MailOpen className="h-4 w-4" />
                Buka Undangan
              </button>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      <main className={opened ? "block" : "h-screen overflow-hidden"}>
        {/* B. HERO SECTION — Soft Asymmetrical Rose Editorial */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F7ECEC] via-[#FDF8F7] to-[#FDF8F7] px-5 pb-20 pt-16 sm:pt-24">
          <BotanicalCorner
            className="absolute right-0 top-0 h-52 w-52 opacity-70"
            color="#C99A9A"
          />
          <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={opened ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.75 }}
              className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#A37272] shadow-sm">
                <Sparkles className="h-3 w-3" />
                The Wedding Celebration
              </span>

              <h2 className="mt-5 font-display text-5xl font-medium italic leading-[1.08] text-[#4F3B3B] sm:text-6xl">
                {couple.groom_name}
                <span className="block font-serif text-3xl not-italic text-[#C99A9A] sm:my-1">
                  and
                </span>
                {couple.bride_name}
              </h2>

              <p className="mt-4 text-sm tracking-[0.18em] uppercase text-[#8E6F6F]">
                {formatIndonesianDate(invitation.wedding_date)}
              </p>

              <div className="mt-8 max-w-md mx-auto lg:mx-0">
                <CountdownTimer
                  targetDate={invitation.wedding_date}
                  variant="blossom"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={opened ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.85 }}
              className="order-1 lg:order-2 lg:col-span-6"
            >
              <div className="relative mx-auto max-w-md">
                <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[3rem] bg-[#E5C6C6]/45" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] border-4 border-white shadow-editorial">
                  {invitation.hero_image_url && (
                    <img
                      src={invitation.hero_image_url}
                      alt={invitation.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* C. OPENING GREETING */}
        {invitation.opening_quote && (
          <section className="px-5 py-16">
            <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-[#C99A9A]/30 bg-white/80 px-7 py-12 text-center shadow-card sm:px-14">
              <BotanicalWreath className="h-9 w-28" color="#C99A9A" />
              <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-[#4F3B3B] sm:text-2xl">
                &ldquo;{invitation.opening_quote}&rdquo;
              </blockquote>
              {invitation.opening_quote_source && (
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.22em] text-[#A37272]">
                  {invitation.opening_quote_source}
                </p>
              )}
            </div>
          </section>
        )}

        {/* D. COUPLE PROFILE — Editorial Cards with Rose Halo */}
        <section className="px-5 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.26em] text-[#A37272]">
                Two Hearts, One Soul
              </p>
              <h3 className="mt-2 font-display text-3xl italic sm:text-4xl">
                Mempelai Pria &amp; Wanita
              </h3>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {[
                {
                  label: "Mempelai Pria",
                  name: couple.groom_full_name,
                  parents: couple.groom_parents,
                  bio: couple.groom_bio,
                  photo:
                    couple.groom_photo_url ||
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
                  ig: couple.groom_instagram,
                },
                {
                  label: "Mempelai Wanita",
                  name: couple.bride_full_name,
                  parents: couple.bride_parents,
                  bio: couple.bride_bio,
                  photo:
                    couple.bride_photo_url ||
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
                  ig: couple.bride_instagram,
                },
              ].map((person) => (
                <div
                  key={person.label}
                  className="overflow-hidden rounded-[2.2rem] border border-[#C99A9A]/30 bg-white/90 p-6 shadow-card sm:p-8"
                >
                  <div className="aspect-[4/4] overflow-hidden rounded-[1.8rem] bg-[#F7ECEC]">
                    <img
                      src={person.photo}
                      alt={person.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-6 text-center">
                    <span className="rounded-full bg-[#F7ECEC] px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#A37272]">
                      {person.label}
                    </span>
                    <h4 className="mt-3 font-display text-2xl font-medium">
                      {person.name}
                    </h4>
                    {person.parents && (
                      <p className="mt-2 text-sm text-[#7B6262]">
                        {person.parents}
                      </p>
                    )}
                    {person.bio && (
                      <p className="mt-3 font-serif text-base italic text-[#6E5656]">
                        &ldquo;{person.bio}&rdquo;
                      </p>
                    )}
                    {person.ig && (
                      <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#A37272]">
                        <Instagram className="h-3.5 w-3.5" />
                        {person.ig}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* E. LOVE STORY — Storybook Cards */}
        {invitation.show_story_section && stories.length > 0 && (
          <section className="bg-[#F7ECEC]/60 px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.26em] text-[#A37272]">
                  Chapters of Love
                </p>
                <h3 className="mt-2 font-display text-3xl italic sm:text-4xl">
                  Kisah Cinta Kami
                </h3>
                <BotanicalWreath className="mt-4 h-8 w-24" color="#C99A9A" />
              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {stories.map((story, idx) => (
                  <article
                    key={story.id}
                    className="flex flex-col overflow-hidden rounded-[2rem] border border-[#C99A9A]/30 bg-white/95 shadow-card"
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
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#A37272]">
                        <span>
                          0{idx + 1} · {story.stage_label}
                        </span>
                        <span>{story.story_date}</span>
                      </div>
                      <h4 className="mt-2 font-display text-xl font-medium">
                        {story.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#7B6262]">
                        {story.description}
                      </p>
                    </div>
                  </article>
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
                <p className="text-xs uppercase tracking-[0.26em] text-[#A37272]">
                  Wedding Schedule
                </p>
                <h3 className="mt-2 font-display text-3xl italic sm:text-4xl">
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
                    details: `Perayaan pernikahan ${couple.groom_full_name} & ${couple.bride_full_name}`,
                  });

                  return (
                    <div
                      key={evt.id}
                      className="relative overflow-hidden rounded-[2.2rem] border border-[#C99A9A]/35 bg-white p-8 shadow-card"
                    >
                      <span className="inline-block rounded-full bg-[#F7ECEC] px-4 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A37272]">
                        {evt.event_type === "akad" ? "Akad Nikah" : "Resepsi"}
                      </span>
                      <h4 className="mt-4 font-display text-3xl font-medium">
                        {evt.title}
                      </h4>
                      <p className="mt-2 font-serif text-lg text-[#4F3B3B]">
                        {formatIndonesianDate(evt.event_date)}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#7B6262]">
                        <Clock className="h-4 w-4 text-[#C99A9A]" />
                        {evt.start_time}
                        {evt.end_time ? ` — ${evt.end_time}` : " — Selesai"}{" "}
                        {evt.timezone}
                      </p>

                      <div className="my-5 h-px bg-[#F7ECEC]" />

                      <p className="font-semibold text-[#4F3B3B]">
                        {evt.venue_name}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#7B6262]">
                        {evt.venue_address}
                      </p>

                      <div className="mt-7 flex flex-wrap gap-3">
                        {mapsUrl && (
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#A37272] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#8E5F5F]"
                          >
                            <MapPin className="h-3.5 w-3.5" />
                            Buka Peta
                          </a>
                        )}
                        <a
                          href={calendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#C99A9A]/50 px-5 py-2.5 text-xs font-medium text-[#4F3B3B] transition hover:bg-[#F7ECEC]"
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
          <section className="bg-[#F7ECEC]/55 px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.26em] text-[#A37272]">
                  Moments in Bloom
                </p>
                <h3 className="mt-2 font-display text-3xl italic sm:text-4xl">
                  Galeri Foto
                </h3>
              </div>
              <GalleryLightbox images={gallery} variant="blossom" />
            </div>
          </section>
        )}

        {/* H. RSVP */}
        {invitation.show_rsvp_section && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-xl">
              <div className="mb-10 text-center">
                <p className="text-xs uppercase tracking-[0.26em] text-[#A37272]">
                  RSVP
                </p>
                <h3 className="mt-2 font-display text-3xl italic sm:text-4xl">
                  Konfirmasi Kehadiran Anda
                </h3>
              </div>
              <RsvpForm
                invitationId={invitation.id}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="blossom"
              />
            </div>
          </section>
        )}

        {/* I. WEDDING WISHES */}
        {invitation.show_wishes_section && (
          <section className="bg-[#F7ECEC]/55 px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.26em] text-[#A37272]">
                  Guestbook
                </p>
                <h3 className="mt-2 font-display text-3xl italic sm:text-4xl">
                  Doa &amp; Ucapan Bahagia
                </h3>
              </div>
              <WishesSection
                invitationId={invitation.id}
                initialWishes={wishes}
                guestContext={guestContext}
                isDemo={data.isDemo}
                variant="blossom"
              />
            </div>
          </section>
        )}

        {/* J. WEDDING GIFT */}
        {invitation.show_gift_section && gifts.length > 0 && (
          <section className="px-5 py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <p className="text-xs uppercase tracking-[0.26em] text-[#A37272]">
                  Wedding Gift
                </p>
                <h3 className="mt-2 font-display text-3xl italic sm:text-4xl">
                  Kirim Tanda Kasih
                </h3>
              </div>
              <GiftSection gifts={gifts} variant="blossom" />
            </div>
          </section>
        )}

        {/* K. CLOSING */}
        <section className="relative overflow-hidden bg-[#4F3B3B] px-5 py-24 text-center text-[#FDF8F7]">
          {invitation.closing_image_url && (
            <img
              src={invitation.closing_image_url}
              alt="Closing couple portrait"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
          )}
          <div className="relative z-10 mx-auto max-w-2xl">
            <BotanicalWreath className="h-9 w-28" color="#E5C6C6" />
            <p className="mt-6 font-serif text-lg italic leading-relaxed text-[#FDF8F7]/90 sm:text-xl">
              {invitation.closing_message ||
                "Terima kasih telah menjadi bagian dari kisah indah kami."}
            </p>
            <h3 className="mt-7 font-display text-4xl italic sm:text-5xl">
              {couple.groom_name} &amp; {couple.bride_name}
            </h3>
            <p className="mt-12 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#E5C6C6]/75">
              <Heart className="h-3 w-3 fill-[#E5C6C6]" />
              {data.brandName || "Eternal Moments"}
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
          variant="blossom"
        />
      )}
    </div>
  );
}
