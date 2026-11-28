"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import type { InvitationTemplate, PlanType, TemplateSlug } from "@/types/database";
import { TEMPLATE_SLUGS } from "@/lib/templates";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { buildAdminWhatsAppUrl, COMMERCIAL_PACKAGES } from "@/lib/plans";
import { createInvitationSchema } from "@/lib/validation";
import { getSiteUrl, slugify } from "@/lib/utils";

// Real site host for the slug preview (e.g. "www.eternalmoments.web.id").
// getSiteUrl() returns window.location.origin on the client, so new URL()
// is safe there; fall back to the production host if it ever returns a
// relative/invalid value.
function getSiteHost(): string {
  try {
    return new URL(getSiteUrl()).host;
  } catch {
    return "eternalmoments.web.id";
  }
}

function getPackageByPlanType(planType: PlanType) {
  return COMMERCIAL_PACKAGES.find((pkg) => pkg.planType === planType);
}

export function CreateInvitationWizard({
  templates,
  eligibility,
  planType,
  userEmail,
  initialTemplate,
}: {
  templates: InvitationTemplate[];
  eligibility?: { allowed: boolean; reason?: string; limit: number };
  planType?: PlanType;
  userEmail?: string;
  initialTemplate?: TemplateSlug;
}) {
  const router = useRouter();
  // Trial/Draft accounts may build an invitation but it stays a draft until
  // the admin activates a package (the DB trigger enforces the same rule).
  const isTrial = planType === "free";
  const [groomName, setGroomName] = useState("");
  const [groomFullName, setGroomFullName] = useState("");
  const [brideName, setBrideName] = useState("");
  const [brideFullName, setBrideFullName] = useState("");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [akadStartTime, setAkadStartTime] = useState("08:30");
  const [akadEndTime, setAkadEndTime] = useState("10:30");
  const [resepsiStartTime, setResepsiStartTime] = useState("18:30");
  const [resepsiEndTime, setResepsiEndTime] = useState("21:30");
  const [templateSlug, setTemplateSlug] = useState<TemplateSlug>(
    initialTemplate ?? "eternal-classic"
  );

  // Honor a template picked on the homepage ("Pilih Tema" →
  // /register?template=<slug>), stored by the register page in
  // sessionStorage. Invalid values are ignored (schema validates anyway).
  // Skipped when the template came from the URL (?template=) instead.
  useEffect(() => {
    if (initialTemplate) return;
    try {
      const stored = sessionStorage.getItem("eternal-moments-template");
      if (stored && (TEMPLATE_SLUGS as string[]).includes(stored)) {
        setTemplateSlug(stored as TemplateSlug);
        sessionStorage.removeItem("eternal-moments-template");
      }
    } catch {
      // sessionStorage unavailable — keep the default template.
    }
  }, [initialTemplate]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function autoFillSlug(nextGroom: string, nextBride: string) {
    if (!title && nextGroom && nextBride) {
      setTitle(`The Wedding of ${nextGroom} & ${nextBride}`);
    }
    if (nextGroom && nextBride) {
      setSlug(slugify(`${nextGroom}-${nextBride}`));
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured()) {
      setError(
        "Supabase belum dikonfigurasi di .env.local. Lengkapi kredensial Supabase untuk menyimpan undangan."
      );
      return;
    }

    const finalTitle =
      title.trim() || `The Wedding of ${groomName.trim()} & ${brideName.trim()}`;
    const finalSlug = slugify(slug || `${groomName}-${brideName}`);

    const parsed = createInvitationSchema.safeParse({
      title: finalTitle,
      slug: finalSlug,
      templateSlug,
      weddingDate: weddingDate || null,
      groomName,
      groomFullName: groomFullName || groomName,
      brideName,
      brideFullName: brideFullName || brideName,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Periksa kembali isian Anda.");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError("Sesi login Anda telah berakhir. Silakan masuk kembali.");
        return;
      }

      // Ensure owner profile row exists (self-healing for users created prior to trigger)
      const { error: profileUpsertErr } = await supabase
        .from("profiles")
        .upsert(
          {
            id: user.id,
            email: user.email || "",
            full_name:
              (user.user_metadata?.full_name as string | undefined) ||
              user.email?.split("@")[0] ||
              "Admin",
          },
          { onConflict: "id" }
        );

      if (profileUpsertErr) {
        setError(
          `Gagal menyiapkan profil akun: ${profileUpsertErr.message}`
        );
        return;
      }

      // Resolve template UUID from DB
      const { data: tplRow } = await supabase
        .from("invitation_templates")
        .select("id")
        .eq("slug", parsed.data.templateSlug)
        .maybeSingle();

      // The wedding day starts with the Akad Nikah; anchor the date to
      // the Akad start time chosen in the wizard (default 08:30 WIB).
      const akadStart = akadStartTime || "08:30";
      const weddingIso = parsed.data.weddingDate
        ? new Date(
            `${parsed.data.weddingDate}T${akadStart}:00+07:00`
          ).toISOString()
        : null;

      const { data: createdInv, error: invErr } = await supabase
        .from("invitations")
        .insert({
          owner_id: user.id,
          template_id: tplRow?.id ?? null,
          slug: parsed.data.slug,
          title: parsed.data.title,
          status: isTrial ? "draft" : "published",
          is_active: !isTrial,
          wedding_date: weddingIso,
          opening_quote:
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya.",
          opening_quote_source: "QS. Ar-Rum : 21",
          closing_message:
            "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.",
          hero_image_url:
            "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
          cover_image_url:
            "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=85",
          closing_image_url:
            "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
          meta_title: parsed.data.title,
          meta_description: `Undangan pernikahan digital ${parsed.data.groomFullName} & ${parsed.data.brideFullName}.`,
        })
        .select("id")
        .single();

      if (invErr || !createdInv) {
        setError(
          invErr?.code === "23505"
            ? "Slug URL ini sudah digunakan. Silakan pilih slug lain."
            : invErr?.message || "Gagal membuat undangan."
        );
        return;
      }

      const defaultDate =
        parsed.data.weddingDate ||
        new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0];

      // Seed couple profile, Akad + Resepsi events, and initial Love Story
      await Promise.all([
        supabase.from("couple_profiles").insert({
          invitation_id: createdInv.id,
          groom_name: parsed.data.groomName,
          groom_full_name: parsed.data.groomFullName,
          groom_parents: "Putra dari Bapak ... & Ibu ...",
          bride_name: parsed.data.brideName,
          bride_full_name: parsed.data.brideFullName,
          bride_parents: "Putri dari Bapak ... & Ibu ...",
        }),
        supabase.from("wedding_events").insert([
          {
            invitation_id: createdInv.id,
            event_type: "akad",
            title: "Akad Nikah",
            event_date: defaultDate,
            start_time: akadStartTime || "08:30",
            end_time: akadEndTime || "10:30",
            timezone: "WIB",
            venue_name: "Nama Gedung / Masjid",
            venue_address: "Alamat lengkap lokasi akad nikah",
            sort_order: 1,
          },
          {
            invitation_id: createdInv.id,
            event_type: "resepsi",
            title: "Resepsi Pernikahan",
            event_date: defaultDate,
            start_time: resepsiStartTime || "18:30",
            end_time: resepsiEndTime || "21:30",
            timezone: "WIB",
            venue_name: "Nama Ballroom / Venue Resepsi",
            venue_address: "Alamat lengkap lokasi resepsi pernikahan",
            sort_order: 2,
          },
        ]),
        supabase.from("love_stories").insert([
          {
            invitation_id: createdInv.id,
            stage_label: "First Meeting",
            title: "Pertemuan Pertama",
            story_date: "2022",
            description:
              "Awal kisah sederhana yang membawa kami menuju hari bahagia ini.",
            sort_order: 1,
          },
          {
            invitation_id: createdInv.id,
            stage_label: "Engagement",
            title: "Lamaran",
            story_date: "2025",
            description:
              "Dengan restu keluarga tercinta, kami mengikat janji untuk melangkah ke pelaminan.",
            sort_order: 2,
          },
        ]),
      ]);

      router.push(`/dashboard/invitations/${createdInv.id}?tab=details`);
      router.refresh();
    } catch {
      setError("Terjadi kesalahan saat membuat undangan.");
    } finally {
      setSaving(false);
    }
  }

  if (eligibility && !eligibility.allowed) {
    const partnerPkg = getPackageByPlanType("agency");
    const partnerPrice =
      partnerPkg?.priceLabel ?? "Rp 79.000";
    return (
      <div className="mx-auto max-w-2xl editorial-card space-y-4 p-8 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
          Batas Kuota Paket Tercapai
        </p>
        <h1 className="font-display text-3xl font-medium text-dark-brown">
          Upgrade atau Perpanjang Paket Anda
        </h1>
        <p className="text-sm leading-relaxed text-dark-brown-light">
          {eligibility.reason}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-3">
          <a
            href={buildAdminWhatsAppUrl(
              `Halo Admin Eternal Moments, akun saya (${userEmail || ""}) sudah mencapai batas kuota undangan. Saya ingin upgrade/perpanjang ke Paket Partner Jasa (${partnerPrice}/bulan).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            Hubungi Admin via WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
          New Wedding Site
        </p>
        <h1 className="mt-1 font-display text-3xl font-medium text-dark-brown">
          Buat Undangan Pernikahan Baru
        </h1>
        <p className="mt-1 text-sm text-dark-brown-light">
          Lengkapi informasi dasar mempelai, tentukan slug URL unik, dan pilih tema editorial.
        </p>
      </div>

      {isTrial && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Akun Trial — undangan yang Anda buat tersimpan sebagai{" "}
            <strong>draft</strong> dan belum bisa dipublikasikan. Hubungi Admin
            via{" "}
            <a
              href={buildAdminWhatsAppUrl(
                `Halo Admin Eternal Moments, saya (${userEmail || ""}) ingin mengaktifkan Paket Mempelai Mandiri (${getPackageByPlanType("personal")?.priceLabel ?? "Rp 49.000"}) agar undangan saya bisa dipublikasikan.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline"
            >
              WhatsApp
            </a>{" "}
            untuk mengaktifkan paket.
          </span>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleCreate} className="space-y-8">
        {/* Couple & Identity */}
        <div className="editorial-card space-y-5 p-6 sm:p-8">
          <h2 className="font-display text-xl font-medium text-dark-brown">
            1. Informasi Mempelai &amp; URL Undangan
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-luxury">Nama Panggilan Pria *</label>
              <input
                type="text"
                required
                value={groomName}
                onChange={(e) => {
                  setGroomName(e.target.value);
                  autoFillSlug(e.target.value, brideName);
                }}
                placeholder="Contoh: Andi"
                className="input-luxury"
              />
            </div>
            <div>
              <label className="label-luxury">Nama Lengkap Pria *</label>
              <input
                type="text"
                required
                value={groomFullName}
                onChange={(e) => setGroomFullName(e.target.value)}
                placeholder="Andi Pratama Wijaya, S.T."
                className="input-luxury"
              />
            </div>
            <div>
              <label className="label-luxury">Nama Panggilan Wanita *</label>
              <input
                type="text"
                required
                value={brideName}
                onChange={(e) => {
                  setBrideName(e.target.value);
                  autoFillSlug(groomName, e.target.value);
                }}
                placeholder="Contoh: Sarah"
                className="input-luxury"
              />
            </div>
            <div>
              <label className="label-luxury">Nama Lengkap Wanita *</label>
              <input
                type="text"
                required
                value={brideFullName}
                onChange={(e) => setBrideFullName(e.target.value)}
                placeholder="Sarah Ayuningtyas Putri, S.Ars."
                className="input-luxury"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-luxury">Judul Undangan *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="The Wedding of Andi & Sarah"
                className="input-luxury"
              />
            </div>
            <div>
              <label className="label-luxury">Tanggal Pernikahan</label>
              <input
                type="date"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
                className="input-luxury"
              />
              {weddingDate ? (
                <p className="mt-1.5 text-xs text-dark-brown-muted">
                  {new Intl.DateTimeFormat("id-ID", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "Asia/Jakarta",
                  }).format(
                    new Date(`${weddingDate}T00:00:00+07:00`)
                  )}
                </p>
              ) : (
                <p className="mt-1.5 text-xs text-dark-brown-muted">
                  Format tanggal mengikuti pengaturan browser Anda.
                </p>
              )}
            </div>
          </div>

          <div>
            <p className="label-luxury">Jam Acara (WIB)</p>
            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <label className="label-luxury">Akad Mulai</label>
                <input
                  type="time"
                  value={akadStartTime}
                  onChange={(e) => setAkadStartTime(e.target.value)}
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Akad Selesai</label>
                <input
                  type="time"
                  value={akadEndTime}
                  onChange={(e) => setAkadEndTime(e.target.value)}
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Resepsi Mulai</label>
                <input
                  type="time"
                  value={resepsiStartTime}
                  onChange={(e) => setResepsiStartTime(e.target.value)}
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Resepsi Selesai</label>
                <input
                  type="time"
                  value={resepsiEndTime}
                  onChange={(e) => setResepsiEndTime(e.target.value)}
                  className="input-luxury"
                />
              </div>
            </div>
            <p className="mt-1.5 text-xs text-dark-brown-muted">
              Jam default Akad 08:30–10:30 dan Resepsi 18:30–21:30. Masih
              bisa diubah lagi di editor.
            </p>
          </div>

          <div>
            <label className="label-luxury">URL Slug Unik *</label>
            <div className="flex items-center overflow-hidden rounded-xl border border-champagne-dark/70 bg-white">
              <span className="border-r border-champagne bg-ivory px-3.5 py-2.5 text-xs text-dark-brown-muted">
                {getSiteHost()}/
              </span>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
                placeholder="andi-sarah"
                className="flex-1 px-3.5 py-2.5 text-sm text-dark-brown focus:outline-none"
              />
            </div>
            <p className="mt-1.5 text-xs text-dark-brown-muted">
              Hanya huruf kecil, angka, dan tanda hubung (-). Otomatis terlindungi dari bentrok rute sistem.
            </p>
          </div>
        </div>

        {/* Template Picker */}
        <div className="editorial-card space-y-5 p-6 sm:p-8">
          <h2 className="font-display text-xl font-medium text-dark-brown">
            2. Pilih Tema Editorial
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            {templates.map((tpl) => {
              const selected = templateSlug === tpl.slug;
              return (
                <button
                  key={tpl.slug}
                  type="button"
                  onClick={() => setTemplateSlug(tpl.slug)}
                  className={`group relative overflow-hidden rounded-2xl border text-left transition-all ${
                    selected
                      ? "border-soft-gold ring-2 ring-soft-gold/30 shadow-card"
                      : "border-champagne hover:border-soft-gold/60"
                  }`}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-champagne/30">
                    {tpl.preview_image_url && (
                      <img
                        src={tpl.preview_image_url}
                        alt={tpl.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-lg font-medium text-dark-brown">
                        {tpl.name}
                      </p>
                      {selected && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-soft-gold text-white">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-dark-brown-muted">
                      {tpl.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Link
            href="/dashboard/invitations"
            className="text-sm font-medium text-dark-brown-muted underline-offset-4 transition hover:text-dark-brown hover:underline"
          >
            Batal
          </Link>
          <button type="submit" disabled={saving} className="btn-luxury px-8">
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Membuat Undangan...
              </>
            ) : (
              <>
                Buat &amp; Lanjut ke Editor
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
