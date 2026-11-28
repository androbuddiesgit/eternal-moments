"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Eye, Loader2, RefreshCw } from "lucide-react";
import type { Invitation, InvitationTemplate } from "@/types/database";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function TemplatesManager({
  invitations,
  templates,
  isAdmin = false,
}: {
  invitations: Invitation[];
  templates: InvitationTemplate[];
  isAdmin?: boolean;
}) {
  const router = useRouter();
  const [selectedInvId, setSelectedInvId] = useState(invitations[0]?.id || "");
  const [activeTemplateId, setActiveTemplateId] = useState(
    invitations[0]?.template_id || ""
  );
  const [savingSlug, setSavingSlug] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  function handleInvitationChange(id: string) {
    setSelectedInvId(id);
    const inv = invitations.find((i) => i.id === id);
    setActiveTemplateId(inv?.template_id || "");
    setFeedback(null);
  }

  async function applyTemplate(tpl: InvitationTemplate) {
    if (!selectedInvId || !isSupabaseConfigured()) return;
    setSavingSlug(tpl.slug);
    setFeedback(null);
    try {
      const supabase = createClient();
      const { data: dbTpl } = await supabase
        .from("invitation_templates")
        .select("id")
        .eq("slug", tpl.slug)
        .maybeSingle();

      // Never fall back to `tpl.id`: when the list comes from the local
      // catalog fallback, `tpl.id` is a fake "tpl-<slug>" string, not a
      // UUID — using it as `template_id` fails with an opaque Postgres
      // error. Abort with a clear message instead.
      if (!dbTpl?.id) {
        setFeedback(
          isAdmin
            ? `Template "${tpl.name}" belum tersinkron ke database. Klik "Sync Template" terlebih dahulu.`
            : `Template "${tpl.name}" belum tersinkron ke database. Minta admin untuk menyinkronkan template.`
        );
        return;
      }

      const targetTemplateId = dbTpl.id;
      const { error } = await supabase
        .from("invitations")
        .update({ template_id: targetTemplateId })
        .eq("id", selectedInvId);

      if (!error) {
        setActiveTemplateId(targetTemplateId);
        setFeedback(`Tema "${tpl.name}" berhasil diterapkan!`);
        router.refresh();
      } else {
        setFeedback("Gagal menerapkan tema. Coba lagi.");
      }
    } finally {
      setSavingSlug(null);
    }
  }

  async function syncTemplatesNow() {
    setSyncing(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/dashboard/admin/templates/sync", {
        method: "POST",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback(data?.error || "Gagal sinkronisasi template.");
      } else {
        setFeedback(
          `Template berhasil disinkronkan (${data.synced ?? 0} template).`
        );
        router.refresh();
      }
    } catch {
      setFeedback("Gagal sinkronisasi template.");
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
            Editorial Design System
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-dark-brown">
            Template Settings
          </h1>
          <p className="mt-1 text-sm text-dark-brown-light">
            Pratinjau dan ganti tema undangan Anda kapan saja tanpa mengubah konten data.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-end">
          {isAdmin && (
            <button
              type="button"
              disabled={syncing}
              onClick={syncTemplatesNow}
              className="btn-outline-luxury py-2 text-xs"
              title="Sinkronkan daftar template dari kode ke database (auto-seed)"
            >
              {syncing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" />
              )}
              Sync Template
            </button>
          )}
          {invitations.length > 0 && (
            <div className="w-full sm:w-72">
              <label className="label-luxury">Terapkan pada Undangan</label>
              <select
                value={selectedInvId}
                onChange={(e) => handleInvitationChange(e.target.value)}
                className="input-luxury"
              >
                {invitations.map((inv) => (
                  <option key={inv.id} value={inv.id}>
                    {inv.title}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {feedback && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {feedback}
        </div>
      )}

      {invitations.length === 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <span>Buat undangan dulu untuk menerapkan tema.</span>
          <Link
            href="/dashboard/invitations/new"
            className="rounded-full bg-dark-brown px-3.5 py-1.5 text-xs font-medium text-ivory"
          >
            Buat Undangan
          </Link>
        </div>
      )}

      {templates.length === 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Belum ada template di database.{" "}
          {isAdmin
            ? 'Klik "Sync Template" untuk menyinkronkan template dari kode.'
            : "Minta admin untuk menyinkronkan template."}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {templates.map((tpl) => {
          const isApplied =
            activeTemplateId === tpl.id ||
            invitations.find((i) => i.id === selectedInvId)?.template?.slug ===
              tpl.slug;

          return (
            <div
              key={tpl.slug}
              className={`editorial-card flex flex-col overflow-hidden transition ${
                isApplied ? "ring-2 ring-soft-gold" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-champagne/30">
                {tpl.preview_image_url && (
                  <img
                    src={tpl.preview_image_url}
                    alt={tpl.name}
                    className="h-full w-full object-cover"
                  />
                )}
                {isApplied && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-soft-gold px-3 py-1 text-[11px] font-medium text-white shadow">
                    <Check className="h-3 w-3" />
                    Aktif
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-soft-gold-dark">
                  {tpl.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-dark-brown">
                  {tpl.name}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-dark-brown-light">
                  {tpl.description}
                </p>

                <div className="mt-5 flex gap-2.5">
                  <Link
                    href={`/demo/${tpl.slug}`}
                    target="_blank"
                    className="btn-outline-luxury flex-1 py-2 text-xs"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </Link>
                  <button
                    type="button"
                    disabled={!selectedInvId || savingSlug === tpl.slug}
                    title={
                      !selectedInvId
                        ? "Buat undangan terlebih dahulu"
                        : undefined
                    }
                    onClick={() => applyTemplate(tpl)}
                    className="btn-luxury flex-1 py-2 text-xs"
                  >
                    {savingSlug === tpl.slug ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : isApplied ? (
                      "Terpasang"
                    ) : (
                      "Terapkan"
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
