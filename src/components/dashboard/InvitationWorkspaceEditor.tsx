"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookHeart,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  Gift,
  HeartHandshake,
  Images,
  Loader2,
  Plus,
  Save,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import type {
  CoupleProfile,
  GalleryImage,
  Invitation,
  InvitationTemplate,
  LoveStory,
  WeddingEvent,
  WeddingGift,
} from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { ImageUploadField } from "./ImageUploadField";
import { slugSchema } from "@/lib/validation";
import { cn, slugify } from "@/lib/utils";

interface WorkspaceProps {
  initialTab: string;
  workspace: {
    invitation: Invitation;
    couple: CoupleProfile | null;
    events: WeddingEvent[];
    stories: LoveStory[];
    gallery: GalleryImage[];
    gifts: WeddingGift[];
    templates: InvitationTemplate[];
  };
}

const TABS = [
  { key: "details", label: "Wedding Details", icon: SlidersHorizontal },
  { key: "couple", label: "Couple Profile", icon: HeartHandshake },
  { key: "story", label: "Love Story", icon: BookHeart },
  { key: "gallery", label: "Gallery", icon: Images },
  { key: "events", label: "Events", icon: CalendarClock },
  { key: "gifts", label: "Wedding Gift", icon: Gift },
];

export function InvitationWorkspaceEditor({
  initialTab,
  workspace,
}: WorkspaceProps) {
  const router = useRouter();
  const [tab, setTab] = useState(initialTab);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  // 1. Details state
  const [inv, setInv] = useState<Invitation>(workspace.invitation);

  // 2. Couple state
  const [couple, setCouple] = useState<Partial<CoupleProfile>>(
    workspace.couple ?? {
      invitation_id: workspace.invitation.id,
      groom_name: "",
      groom_full_name: "",
      groom_parents: "",
      groom_bio: "",
      groom_photo_url: "",
      groom_instagram: "",
      bride_name: "",
      bride_full_name: "",
      bride_parents: "",
      bride_bio: "",
      bride_photo_url: "",
      bride_instagram: "",
    }
  );

  // 3. Stories state
  const [stories, setStories] = useState<LoveStory[]>(workspace.stories);
  const [newStory, setNewStory] = useState({
    stage_label: "Relationship",
    title: "",
    story_date: "",
    description: "",
    photo_url: "",
  });

  // 4. Gallery state
  const [gallery, setGallery] = useState<GalleryImage[]>(workspace.gallery);
  const [newGallery, setNewGallery] = useState({
    image_url: "",
    caption: "",
  });

  // 5. Events state
  const [events, setEvents] = useState<WeddingEvent[]>(workspace.events);
  const [newEvent, setNewEvent] = useState({
    event_type: "akad" as "akad" | "resepsi" | "other",
    title: "",
    event_date: new Date().toISOString().split("T")[0],
    start_time: "09:00",
    end_time: "11:00",
    timezone: "WIB",
    venue_name: "",
    venue_address: "",
    maps_url: "",
    dress_code: "",
  });

  // 6. Gifts state
  const [gifts, setGifts] = useState<WeddingGift[]>(workspace.gifts);
  const [newGift, setNewGift] = useState({
    gift_type: "bank" as "bank" | "ewallet" | "qris" | "address",
    provider_name: "",
    account_number: "",
    account_holder: "",
    qris_image_url: "",
    shipping_address: "",
    notes: "",
    is_public: true,
  });

  function showToast(type: "ok" | "err", text: string) {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
  }

  // SAVE DETAILS
  async function saveDetails(e: React.FormEvent) {
    e.preventDefault();
    const slugCheck = slugSchema.safeParse(inv.slug);
    if (!slugCheck.success) {
      showToast("err", slugCheck.error.issues[0]?.message || "Slug tidak valid.");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("invitations")
        .update({
          title: inv.title,
          slug: inv.slug,
          status: inv.status,
          is_active: inv.is_active,
          wedding_date: inv.wedding_date,
          opening_quote: inv.opening_quote,
          opening_quote_source: inv.opening_quote_source,
          closing_message: inv.closing_message,
          hero_image_url: inv.hero_image_url || null,
          cover_image_url: inv.cover_image_url || null,
          closing_image_url: inv.closing_image_url || null,
          music_url: inv.music_url || null,
          music_title: inv.music_title || null,
          music_artist: inv.music_artist || null,
          show_gift_section: inv.show_gift_section,
          show_rsvp_section: inv.show_rsvp_section,
          show_wishes_section: inv.show_wishes_section,
          show_gallery_section: inv.show_gallery_section,
          show_story_section: inv.show_story_section,
          meta_title: inv.meta_title || null,
          meta_description: inv.meta_description || null,
          og_image_url: inv.og_image_url || null,
        })
        .eq("id", inv.id);

      if (error) {
        showToast(
          "err",
          error.code === "23505"
            ? "Slug sudah dipakai undangan lain."
            : error.message
        );
      } else {
        showToast("ok", "Detail undangan berhasil disimpan.");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  // SAVE COUPLE
  async function saveCouple(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("couple_profiles").upsert(
        {
          invitation_id: inv.id,
          groom_name: couple.groom_name || "Mempelai Pria",
          groom_full_name: couple.groom_full_name || "Mempelai Pria",
          groom_parents: couple.groom_parents || null,
          groom_bio: couple.groom_bio || null,
          groom_photo_url: couple.groom_photo_url || null,
          groom_instagram: couple.groom_instagram || null,
          bride_name: couple.bride_name || "Mempelai Wanita",
          bride_full_name: couple.bride_full_name || "Mempelai Wanita",
          bride_parents: couple.bride_parents || null,
          bride_bio: couple.bride_bio || null,
          bride_photo_url: couple.bride_photo_url || null,
          bride_instagram: couple.bride_instagram || null,
        },
        { onConflict: "invitation_id" }
      );

      if (error) {
        showToast("err", error.message);
      } else {
        showToast("ok", "Profil kedua mempelai berhasil disimpan.");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  // ADD / DELETE STORY
  async function addStory(e: React.FormEvent) {
    e.preventDefault();
    if (!newStory.title.trim() || !newStory.description.trim()) return;
    setSaving(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("love_stories")
        .insert({
          invitation_id: inv.id,
          stage_label: newStory.stage_label,
          title: newStory.title.trim(),
          story_date: newStory.story_date.trim() || null,
          description: newStory.description.trim(),
          photo_url: newStory.photo_url || null,
          sort_order: stories.length + 1,
        })
        .select("*")
        .single();

      if (error) {
        showToast("err", error.message);
      } else if (data) {
        setStories((prev) => [...prev, data as LoveStory]);
        setNewStory({
          stage_label: "Relationship",
          title: "",
          story_date: "",
          description: "",
          photo_url: "",
        });
        showToast("ok", "Bab kisah cinta berhasil ditambahkan.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function updateStory(story: LoveStory) {
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("love_stories")
        .update({
          stage_label: story.stage_label,
          title: story.title.trim(),
          story_date: story.story_date?.trim() || null,
          description: story.description.trim(),
          photo_url: story.photo_url || null,
        })
        .eq("id", story.id);

      if (error) showToast("err", error.message);
      else showToast("ok", `Bab "${story.title}" diperbarui.`);
    } finally {
      setSaving(false);
    }
  }

  async function deleteStory(id: string) {
    const supabase = createClient();
    const { error } = await supabase.from("love_stories").delete().eq("id", id);
    if (!error) {
      setStories((prev) => prev.filter((s) => s.id !== id));
      showToast("ok", "Kisah cinta dihapus.");
    }
  }

  // ADD / DELETE GALLERY
  async function addGalleryItem(e: React.FormEvent) {
    e.preventDefault();
    if (!newGallery.image_url.trim()) return;
    setSaving(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("gallery_images")
        .insert({
          invitation_id: inv.id,
          image_url: newGallery.image_url.trim(),
          caption: newGallery.caption.trim() || null,
          alt_text: newGallery.caption.trim() || inv.title,
          sort_order: gallery.length + 1,
        })
        .select("*")
        .single();

      if (error) {
        showToast("err", error.message);
      } else if (data) {
        setGallery((prev) => [...prev, data as GalleryImage]);
        setNewGallery({ image_url: "", caption: "" });
        showToast("ok", "Foto berhasil ditambahkan ke galeri.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteGalleryItem(id: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from("gallery_images")
      .delete()
      .eq("id", id);
    if (!error) {
      setGallery((prev) => prev.filter((g) => g.id !== id));
      showToast("ok", "Foto dihapus dari galeri.");
    }
  }

  // ADD / UPDATE / DELETE EVENTS
  async function addEvent(e: React.FormEvent) {
    e.preventDefault();
    if (!newEvent.title.trim() || !newEvent.venue_name.trim()) return;
    setSaving(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("wedding_events")
        .insert({
          invitation_id: inv.id,
          ...newEvent,
          end_time: newEvent.end_time || null,
          maps_url: newEvent.maps_url || null,
          dress_code: newEvent.dress_code || null,
          sort_order: events.length + 1,
        })
        .select("*")
        .single();

      if (error) {
        showToast("err", error.message);
      } else if (data) {
        setEvents((prev) => [...prev, data as WeddingEvent]);
        setNewEvent({
          event_type: "resepsi",
          title: "",
          event_date: new Date().toISOString().split("T")[0],
          start_time: "18:30",
          end_time: "21:30",
          timezone: "WIB",
          venue_name: "",
          venue_address: "",
          maps_url: "",
          dress_code: "",
        });
        showToast("ok", "Acara pernikahan ditambahkan.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function updateEvent(evt: WeddingEvent) {
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("wedding_events")
        .update({
          event_type: evt.event_type,
          title: evt.title,
          event_date: evt.event_date,
          start_time: evt.start_time,
          end_time: evt.end_time,
          timezone: evt.timezone,
          venue_name: evt.venue_name,
          venue_address: evt.venue_address,
          maps_url: evt.maps_url,
          dress_code: evt.dress_code,
        })
        .eq("id", evt.id);

      if (error) showToast("err", error.message);
      else showToast("ok", `Acara "${evt.title}" diperbarui.`);
    } finally {
      setSaving(false);
    }
  }

  async function deleteEvent(id: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from("wedding_events")
      .delete()
      .eq("id", id);
    if (!error) {
      setEvents((prev) => prev.filter((e) => e.id !== id));
      showToast("ok", "Acara dihapus.");
    }
  }

  // ADD / DELETE GIFTS
  async function addGift(e: React.FormEvent) {
    e.preventDefault();
    if (!newGift.provider_name.trim()) return;
    setSaving(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("wedding_gifts")
        .insert({
          invitation_id: inv.id,
          gift_type: newGift.gift_type,
          provider_name: newGift.provider_name.trim(),
          account_number: newGift.account_number.trim() || null,
          account_holder: newGift.account_holder.trim() || null,
          qris_image_url: newGift.qris_image_url.trim() || null,
          shipping_address: newGift.shipping_address.trim() || null,
          notes: newGift.notes.trim() || null,
          is_public: newGift.is_public,
          sort_order: gifts.length + 1,
        })
        .select("*")
        .single();

      if (error) {
        showToast("err", error.message);
      } else if (data) {
        setGifts((prev) => [...prev, data as WeddingGift]);
        setNewGift({
          gift_type: "bank",
          provider_name: "",
          account_number: "",
          account_holder: "",
          qris_image_url: "",
          shipping_address: "",
          notes: "",
          is_public: true,
        });
        showToast("ok", "Informasi Wedding Gift ditambahkan.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function toggleGiftPublic(gift: WeddingGift) {
    const supabase = createClient();
    const nextPublic = !gift.is_public;
    const { error } = await supabase
      .from("wedding_gifts")
      .update({ is_public: nextPublic })
      .eq("id", gift.id);

    if (!error) {
      setGifts((prev) =>
        prev.map((g) => (g.id === gift.id ? { ...g, is_public: nextPublic } : g))
      );
      showToast(
        "ok",
        nextPublic ? "Hadiah ditampilkan di publik." : "Hadiah disembunyikan dari publik."
      );
    }
  }

  async function deleteGift(id: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from("wedding_gifts")
      .delete()
      .eq("id", id);
    if (!error) {
      setGifts((prev) => prev.filter((g) => g.id !== id));
      showToast("ok", "Data hadiah dihapus.");
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
            Invitation Studio
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-dark-brown">
            {inv.title}
          </h1>
          <p className="mt-0.5 text-xs text-dark-brown-muted">
            URL Publik: /{inv.slug} · Status:{" "}
            <strong className="text-dark-brown">{inv.status}</strong>
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href={`/${inv.slug}`}
            target="_blank"
            className="btn-outline-luxury py-2 text-xs"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Buka Undangan Publik
          </Link>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={cn(
            "flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm",
            toast.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          )}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast.text}</span>
        </div>
      )}

      {/* Horizontal Tab Bar */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                setTab(t.key);
                router.replace(`/dashboard/invitations/${inv.id}?tab=${t.key}`);
              }}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition",
                active
                  ? "bg-dark-brown text-ivory shadow-sm"
                  : "border border-champagne bg-white text-dark-brown-light hover:border-soft-gold"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: WEDDING DETAILS */}
      {tab === "details" && (
        <form onSubmit={saveDetails} className="space-y-6">
          <div className="editorial-card space-y-5 p-6">
            <h2 className="font-display text-xl font-medium">
              Pengaturan Umum &amp; Publikasi
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-luxury">Judul Undangan</label>
                <input
                  type="text"
                  required
                  value={inv.title}
                  onChange={(e) => setInv({ ...inv, title: e.target.value })}
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Slug URL</label>
                <input
                  type="text"
                  required
                  value={inv.slug}
                  onChange={(e) =>
                    setInv({ ...inv, slug: slugify(e.target.value) })
                  }
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Status Publikasi</label>
                <select
                  value={inv.status}
                  onChange={(e) =>
                    setInv({
                      ...inv,
                      status: e.target.value as Invitation["status"],
                    })
                  }
                  className="input-luxury"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div>
                <label className="label-luxury">Tanggal Pernikahan</label>
                <input
                  type="date"
                  value={inv.wedding_date ? inv.wedding_date.slice(0, 10) : ""}
                  onChange={(e) =>
                    setInv({
                      ...inv,
                      wedding_date: e.target.value
                        ? new Date(`${e.target.value}T09:00:00+07:00`).toISOString()
                        : null,
                    })
                  }
                  className="input-luxury"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-5 pt-2">
              {[
                { key: "is_active", label: "Undangan Aktif (Dapat Diakses Publik)" },
                { key: "show_story_section", label: "Tampilkan Love Story" },
                { key: "show_gallery_section", label: "Tampilkan Galeri" },
                { key: "show_rsvp_section", label: "Tampilkan RSVP" },
                { key: "show_wishes_section", label: "Tampilkan Ucapan" },
                { key: "show_gift_section", label: "Tampilkan Wedding Gift" },
              ].map((toggle) => (
                <label
                  key={toggle.key}
                  className="inline-flex cursor-pointer items-center gap-2 text-xs text-dark-brown"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(inv[toggle.key as keyof Invitation])}
                    onChange={(e) =>
                      setInv({ ...inv, [toggle.key]: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-champagne-dark accent-soft-gold"
                  />
                  {toggle.label}
                </label>
              ))}
            </div>
          </div>

          <div className="editorial-card space-y-5 p-6">
            <h2 className="font-display text-xl font-medium">
              Kutipan Pembuka, Penutup &amp; Media Utama
            </h2>
            <div>
              <label className="label-luxury">Kutipan / Opening Greeting</label>
              <textarea
                rows={3}
                value={inv.opening_quote || ""}
                onChange={(e) =>
                  setInv({ ...inv, opening_quote: e.target.value })
                }
                className="input-luxury"
              />
            </div>
            <div>
              <label className="label-luxury">Sumber Kutipan</label>
              <input
                type="text"
                value={inv.opening_quote_source || ""}
                onChange={(e) =>
                  setInv({ ...inv, opening_quote_source: e.target.value })
                }
                placeholder="QS. Ar-Rum : 21"
                className="input-luxury"
              />
            </div>
            <div>
              <label className="label-luxury">Ucapan Penutup</label>
              <textarea
                rows={3}
                value={inv.closing_message || ""}
                onChange={(e) =>
                  setInv({ ...inv, closing_message: e.target.value })
                }
                className="input-luxury"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <ImageUploadField
                label="Foto Opening / Amplop"
                value={inv.cover_image_url || ""}
                onChange={(url) => setInv({ ...inv, cover_image_url: url })}
                folder="covers"
              />
              <ImageUploadField
                label="Foto Hero Utama"
                value={inv.hero_image_url || ""}
                onChange={(url) => setInv({ ...inv, hero_image_url: url })}
                folder="heroes"
              />
              <ImageUploadField
                label="Foto Penutup"
                value={inv.closing_image_url || ""}
                onChange={(url) => setInv({ ...inv, closing_image_url: url })}
                folder="closing"
              />
              <ImageUploadField
                label="Musik Latar (MP3 / Audio)"
                value={inv.music_url || ""}
                onChange={(url) => setInv({ ...inv, music_url: url })}
                folder="music"
                accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg"
                isAudio
                placeholder="Kosongkan untuk audio piano bawaan"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-luxury">Judul Lagu</label>
                <input
                  type="text"
                  value={inv.music_title || ""}
                  onChange={(e) =>
                    setInv({ ...inv, music_title: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">SEO Meta Title (WhatsApp Preview)</label>
                <input
                  type="text"
                  value={inv.meta_title || ""}
                  onChange={(e) =>
                    setInv({ ...inv, meta_title: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-luxury">SEO Meta Description</label>
                <textarea
                  rows={2}
                  value={inv.meta_description || ""}
                  onChange={(e) =>
                    setInv({ ...inv, meta_description: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <ImageUploadField
                label="Open Graph Share Image (WhatsApp)"
                value={inv.og_image_url || ""}
                onChange={(url) => setInv({ ...inv, og_image_url: url })}
                folder="og"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="btn-luxury px-7">
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Simpan Perubahan
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: COUPLE PROFILE */}
      {tab === "couple" && (
        <form onSubmit={saveCouple} className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Groom */}
            <div className="editorial-card space-y-4 p-6">
              <h2 className="font-display text-xl font-medium">
                Profil Mempelai Pria
              </h2>
              <ImageUploadField
                label="Foto Mempelai Pria"
                value={couple.groom_photo_url || ""}
                onChange={(url) => setCouple({ ...couple, groom_photo_url: url })}
                folder="couple"
              />
              <div>
                <label className="label-luxury">Nama Panggilan</label>
                <input
                  type="text"
                  required
                  value={couple.groom_name || ""}
                  onChange={(e) =>
                    setCouple({ ...couple, groom_name: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Nama Lengkap &amp; Gelar</label>
                <input
                  type="text"
                  required
                  value={couple.groom_full_name || ""}
                  onChange={(e) =>
                    setCouple({ ...couple, groom_full_name: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Nama Orang Tua</label>
                <input
                  type="text"
                  value={couple.groom_parents || ""}
                  onChange={(e) =>
                    setCouple({ ...couple, groom_parents: e.target.value })
                  }
                  placeholder="Putra Pertama dari Bapak ... & Ibu ..."
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Instagram</label>
                <input
                  type="text"
                  value={couple.groom_instagram || ""}
                  onChange={(e) =>
                    setCouple({ ...couple, groom_instagram: e.target.value })
                  }
                  placeholder="@andipratama"
                  className="input-luxury"
                />
              </div>
            </div>

            {/* Bride */}
            <div className="editorial-card space-y-4 p-6">
              <h2 className="font-display text-xl font-medium">
                Profil Mempelai Wanita
              </h2>
              <ImageUploadField
                label="Foto Mempelai Wanita"
                value={couple.bride_photo_url || ""}
                onChange={(url) => setCouple({ ...couple, bride_photo_url: url })}
                folder="couple"
              />
              <div>
                <label className="label-luxury">Nama Panggilan</label>
                <input
                  type="text"
                  required
                  value={couple.bride_name || ""}
                  onChange={(e) =>
                    setCouple({ ...couple, bride_name: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Nama Lengkap &amp; Gelar</label>
                <input
                  type="text"
                  required
                  value={couple.bride_full_name || ""}
                  onChange={(e) =>
                    setCouple({ ...couple, bride_full_name: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Nama Orang Tua</label>
                <input
                  type="text"
                  value={couple.bride_parents || ""}
                  onChange={(e) =>
                    setCouple({ ...couple, bride_parents: e.target.value })
                  }
                  placeholder="Putri Kedua dari Bapak ... & Ibu ..."
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Instagram</label>
                <input
                  type="text"
                  value={couple.bride_instagram || ""}
                  onChange={(e) =>
                    setCouple({ ...couple, bride_instagram: e.target.value })
                  }
                  placeholder="@sarahputri"
                  className="input-luxury"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="btn-luxury px-7">
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Simpan Profil Mempelai
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: LOVE STORY */}
      {tab === "story" && (
        <div className="space-y-6">
          <form onSubmit={addStory} className="editorial-card space-y-4 p-6">
            <h2 className="font-display text-xl font-medium">
              Tambah Bab Kisah Cinta
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label-luxury">Tahap</label>
                <select
                  value={newStory.stage_label}
                  onChange={(e) =>
                    setNewStory({ ...newStory, stage_label: e.target.value })
                  }
                  className="input-luxury"
                >
                  <option value="First Meeting">First Meeting</option>
                  <option value="First Date">First Date</option>
                  <option value="Relationship">Relationship</option>
                  <option value="Engagement">Engagement</option>
                  <option value="Wedding Day">Wedding Day</option>
                </select>
              </div>
              <div>
                <label className="label-luxury">Judul Momen *</label>
                <input
                  type="text"
                  required
                  value={newStory.title}
                  onChange={(e) =>
                    setNewStory({ ...newStory, title: e.target.value })
                  }
                  placeholder="Pertemuan Pertama"
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Waktu / Tahun</label>
                <input
                  type="text"
                  value={newStory.story_date}
                  onChange={(e) =>
                    setNewStory({ ...newStory, story_date: e.target.value })
                  }
                  placeholder="Oktober 2022"
                  className="input-luxury"
                />
              </div>
            </div>
            <div>
              <label className="label-luxury">Cerita *</label>
              <textarea
                rows={3}
                required
                value={newStory.description}
                onChange={(e) =>
                  setNewStory({ ...newStory, description: e.target.value })
                }
                placeholder="Ceritakan momen berkesan ini..."
                className="input-luxury"
              />
            </div>
            <ImageUploadField
              label="Foto Momen (Opsional)"
              value={newStory.photo_url}
              onChange={(url) => setNewStory({ ...newStory, photo_url: url })}
              folder="stories"
            />
            <button type="submit" disabled={saving} className="btn-gold text-xs">
              <Plus className="h-4 w-4" />
              Tambah ke Timeline
            </button>
          </form>

          <div className="space-y-4">
            {stories.map((story, idx) => (
              <div key={story.id} className="editorial-card space-y-3 p-5">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="label-luxury">Tahap</label>
                    <select
                      value={story.stage_label}
                      onChange={(e) => {
                        const next = [...stories];
                        next[idx] = { ...story, stage_label: e.target.value };
                        setStories(next);
                      }}
                      className="input-luxury"
                    >
                      <option value="First Meeting">First Meeting</option>
                      <option value="First Date">First Date</option>
                      <option value="Relationship">Relationship</option>
                      <option value="Engagement">Engagement</option>
                      <option value="Wedding Day">Wedding Day</option>
                    </select>
                  </div>
                  <div>
                    <label className="label-luxury">Judul Momen</label>
                    <input
                      type="text"
                      value={story.title}
                      onChange={(e) => {
                        const next = [...stories];
                        next[idx] = { ...story, title: e.target.value };
                        setStories(next);
                      }}
                      className="input-luxury"
                    />
                  </div>
                  <div>
                    <label className="label-luxury">Waktu / Tahun</label>
                    <input
                      type="text"
                      value={story.story_date || ""}
                      onChange={(e) => {
                        const next = [...stories];
                        next[idx] = { ...story, story_date: e.target.value };
                        setStories(next);
                      }}
                      className="input-luxury"
                    />
                  </div>
                </div>
                <div>
                  <label className="label-luxury">Cerita</label>
                  <textarea
                    rows={2}
                    value={story.description}
                    onChange={(e) => {
                      const next = [...stories];
                      next[idx] = { ...story, description: e.target.value };
                      setStories(next);
                    }}
                    className="input-luxury"
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => updateStory(story)}
                    className="btn-luxury py-1.5 text-xs"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Simpan Bab
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteStory(story.id)}
                    className="rounded-xl border border-red-200 p-2 text-red-600 hover:bg-red-50"
                    title="Hapus Bab"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: GALLERY */}
      {tab === "gallery" && (
        <div className="space-y-6">
          <form onSubmit={addGalleryItem} className="editorial-card space-y-4 p-6">
            <h2 className="font-display text-xl font-medium">
              Tambah Foto Galeri Prewedding
            </h2>
            <ImageUploadField
              label="Unggah Foto atau Masukkan URL *"
              value={newGallery.image_url}
              onChange={(url) => setNewGallery({ ...newGallery, image_url: url })}
              folder="gallery"
            />
            <div>
              <label className="label-luxury">Caption Foto (Opsional)</label>
              <input
                type="text"
                value={newGallery.caption}
                onChange={(e) =>
                  setNewGallery({ ...newGallery, caption: e.target.value })
                }
                placeholder="Senyum di penghujung senja..."
                className="input-luxury"
              />
            </div>
            <button type="submit" disabled={saving} className="btn-gold text-xs">
              <Plus className="h-4 w-4" />
              Tambahkan ke Galeri
            </button>
          </form>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {gallery.map((img) => (
              <div
                key={img.id}
                className="editorial-card overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-champagne/30">
                  <img
                    src={img.image_url}
                    alt={img.caption || "Gallery"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 p-3.5">
                  <p className="truncate text-xs text-dark-brown-light">
                    {img.caption || "Tanpa caption"}
                  </p>
                  <button
                    type="button"
                    onClick={() => deleteGalleryItem(img.id)}
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: EVENTS */}
      {tab === "events" && (
        <div className="space-y-6">
          {events.map((evt, index) => (
            <div key={evt.id} className="editorial-card space-y-4 p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-medium">
                  {evt.title} ({evt.event_type})
                </h3>
                <button
                  type="button"
                  onClick={() => deleteEvent(evt.id)}
                  className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="label-luxury">Jenis Acara</label>
                  <select
                    value={evt.event_type}
                    onChange={(e) => {
                      const next = [...events];
                      next[index] = {
                        ...evt,
                        event_type: e.target.value as WeddingEvent["event_type"],
                      };
                      setEvents(next);
                    }}
                    className="input-luxury"
                  >
                    <option value="akad">Akad Nikah</option>
                    <option value="resepsi">Resepsi</option>
                    <option value="other">Acara Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="label-luxury">Nama Acara</label>
                  <input
                    type="text"
                    value={evt.title}
                    onChange={(e) => {
                      const next = [...events];
                      next[index] = { ...evt, title: e.target.value };
                      setEvents(next);
                    }}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">Tanggal</label>
                  <input
                    type="date"
                    value={evt.event_date}
                    onChange={(e) => {
                      const next = [...events];
                      next[index] = { ...evt, event_date: e.target.value };
                      setEvents(next);
                    }}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">Jam Mulai</label>
                  <input
                    type="time"
                    value={evt.start_time}
                    onChange={(e) => {
                      const next = [...events];
                      next[index] = { ...evt, start_time: e.target.value };
                      setEvents(next);
                    }}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">Jam Selesai</label>
                  <input
                    type="time"
                    value={evt.end_time || ""}
                    onChange={(e) => {
                      const next = [...events];
                      next[index] = { ...evt, end_time: e.target.value };
                      setEvents(next);
                    }}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">Zona Waktu</label>
                  <select
                    value={evt.timezone}
                    onChange={(e) => {
                      const next = [...events];
                      next[index] = { ...evt, timezone: e.target.value };
                      setEvents(next);
                    }}
                    className="input-luxury"
                  >
                    <option value="WIB">WIB</option>
                    <option value="WITA">WITA</option>
                    <option value="WIT">WIT</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label-luxury">Nama Lokasi / Venue</label>
                  <input
                    type="text"
                    value={evt.venue_name}
                    onChange={(e) => {
                      const next = [...events];
                      next[index] = { ...evt, venue_name: e.target.value };
                      setEvents(next);
                    }}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">Tautan Google Maps</label>
                  <input
                    type="url"
                    value={evt.maps_url || ""}
                    onChange={(e) => {
                      const next = [...events];
                      next[index] = { ...evt, maps_url: e.target.value };
                      setEvents(next);
                    }}
                    placeholder="https://maps.google.com/..."
                    className="input-luxury"
                  />
                </div>
              </div>

              <div>
                <label className="label-luxury">Alamat Lengkap</label>
                <textarea
                  rows={2}
                  value={evt.venue_address}
                  onChange={(e) => {
                    const next = [...events];
                    next[index] = { ...evt, venue_address: e.target.value };
                    setEvents(next);
                  }}
                  className="input-luxury"
                />
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={() => updateEvent(evt)}
                className="btn-luxury py-2 text-xs"
              >
                <Save className="h-3.5 w-3.5" />
                Simpan Perubahan Acara
              </button>
            </div>
          ))}

          <form onSubmit={addEvent} className="editorial-card space-y-4 p-6">
            <h3 className="font-display text-xl font-medium">
              Tambah Rangkaian Acara Baru
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label-luxury">Jenis</label>
                <select
                  value={newEvent.event_type}
                  onChange={(e) =>
                    setNewEvent({
                      ...newEvent,
                      event_type: e.target.value as "akad" | "resepsi" | "other",
                    })
                  }
                  className="input-luxury"
                >
                  <option value="akad">Akad Nikah</option>
                  <option value="resepsi">Resepsi</option>
                  <option value="other">Lainnya</option>
                </select>
              </div>
              <div>
                <label className="label-luxury">Judul Acara *</label>
                <input
                  type="text"
                  required
                  value={newEvent.title}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, title: e.target.value })
                  }
                  placeholder="Ngunduh Mantu / Intimate Dinner"
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Tanggal *</label>
                <input
                  type="date"
                  required
                  value={newEvent.event_date}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, event_date: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Nama Venue *</label>
                <input
                  type="text"
                  required
                  value={newEvent.venue_name}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, venue_name: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label-luxury">Alamat Lengkap *</label>
                <input
                  type="text"
                  required
                  value={newEvent.venue_address}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, venue_address: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
            </div>
            <button type="submit" disabled={saving} className="btn-gold text-xs">
              <Plus className="h-4 w-4" />
              Tambah Acara
            </button>
          </form>
        </div>
      )}

      {/* TAB 6: WEDDING GIFT */}
      {tab === "gifts" && (
        <div className="space-y-6">
          <form onSubmit={addGift} className="editorial-card space-y-4 p-6">
            <h2 className="font-display text-xl font-medium">
              Tambah Rekening, QRIS, atau Alamat Kado
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label-luxury">Jenis Hadiah</label>
                <select
                  value={newGift.gift_type}
                  onChange={(e) =>
                    setNewGift({
                      ...newGift,
                      gift_type: e.target.value as WeddingGift["gift_type"],
                    })
                  }
                  className="input-luxury"
                >
                  <option value="bank">Rekening Bank</option>
                  <option value="ewallet">E-Wallet</option>
                  <option value="qris">QRIS</option>
                  <option value="address">Alamat Kado Fisik</option>
                </select>
              </div>
              <div>
                <label className="label-luxury">Nama Bank / Label *</label>
                <input
                  type="text"
                  required
                  value={newGift.provider_name}
                  onChange={(e) =>
                    setNewGift({ ...newGift, provider_name: e.target.value })
                  }
                  placeholder="Bank BCA / QRIS / Pengiriman Kado"
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Atas Nama</label>
                <input
                  type="text"
                  value={newGift.account_holder}
                  onChange={(e) =>
                    setNewGift({ ...newGift, account_holder: e.target.value })
                  }
                  placeholder="Andi Pratama Wijaya"
                  className="input-luxury"
                />
              </div>
            </div>

            {(newGift.gift_type === "bank" || newGift.gift_type === "ewallet") && (
              <div>
                <label className="label-luxury">Nomor Rekening / E-Wallet</label>
                <input
                  type="text"
                  value={newGift.account_number}
                  onChange={(e) =>
                    setNewGift({ ...newGift, account_number: e.target.value })
                  }
                  placeholder="8820 4519 3021"
                  className="input-luxury"
                />
              </div>
            )}

            {newGift.gift_type === "qris" && (
              <ImageUploadField
                label="Gambar QRIS"
                value={newGift.qris_image_url}
                onChange={(url) =>
                  setNewGift({ ...newGift, qris_image_url: url })
                }
                folder="qris"
              />
            )}

            {newGift.gift_type === "address" && (
              <div>
                <label className="label-luxury">Alamat Pengiriman Kado</label>
                <textarea
                  rows={2}
                  value={newGift.shipping_address}
                  onChange={(e) =>
                    setNewGift({ ...newGift, shipping_address: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
            )}

            <button type="submit" disabled={saving} className="btn-gold text-xs">
              <Plus className="h-4 w-4" />
              Simpan Wedding Gift
            </button>
          </form>

          <div className="grid gap-4 md:grid-cols-2">
            {gifts.map((g) => (
              <div
                key={g.id}
                className="editorial-card flex items-start justify-between gap-4 p-5"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-soft-gold-dark">
                    {g.gift_type}
                  </span>
                  <h4 className="mt-1 font-display text-lg font-medium">
                    {g.provider_name}
                  </h4>
                  {g.account_number && (
                    <p className="mt-1 font-mono text-sm font-semibold">
                      {g.account_number}
                    </p>
                  )}
                  {g.account_holder && (
                    <p className="text-xs text-dark-brown-muted">
                      a.n. {g.account_holder}
                    </p>
                  )}
                  {g.shipping_address && (
                    <p className="mt-1 text-xs text-dark-brown-light">
                      {g.shipping_address}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleGiftPublic(g)}
                    className={cn(
                      "rounded-full px-3 py-1 text-[11px] font-medium transition",
                      g.is_public
                        ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                    )}
                  >
                    {g.is_public ? "Publik" : "Disembunyikan"}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteGift(g.id)}
                    className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
