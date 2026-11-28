import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  FilePlus2,
  FolderHeart,
  MessageSquareHeart,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";
import {
  getAuthenticatedDashboardContext,
  getDashboardOverviewData,
} from "@/lib/data/dashboard";
import { RsvpAnalyticsChart } from "@/components/dashboard/RsvpAnalyticsChart";
import { formatRelativeTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardOverviewPage() {
  const ctx = await getAuthenticatedDashboardContext();
  const invitationIds = ctx.invitations.map((i) => i.id);
  const { stats, recentRsvps, recentWishes } =
    await getDashboardOverviewData(invitationIds);

  const statCards = [
    {
      label: "Total Undangan",
      value: stats.totalInvitations,
      sub: `${stats.activeInvitations} aktif publik`,
      icon: FolderHeart,
    },
    {
      label: "Total Tamu",
      value: stats.totalGuests,
      sub: "Tamu personal terdaftar",
      icon: Users,
    },
    {
      label: "Total RSVP",
      value: stats.totalRsvps,
      sub: `${stats.totalAttendingHeadcount} estimasi kursi`,
      icon: CheckCircle2,
    },
    {
      label: "Hadir",
      value: stats.totalAttending,
      sub: "Konfirmasi menghadiri",
      icon: UserCheck,
    },
    {
      label: "Tidak Hadir",
      value: stats.totalNotAttending,
      sub: "Konfirmasi berhalangan",
      icon: UserX,
    },
    {
      label: "Total Ucapan",
      value: stats.totalWishes,
      sub: "Doa restu masuk",
      icon: MessageSquareHeart,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
            Studio Overview
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-dark-brown">
            Selamat Datang, {ctx.profile?.full_name || "Admin"}
          </h1>
          <p className="mt-1 text-sm text-dark-brown-light">
            Pantau performa undangan pernikahan, kehadiran tamu, dan ucapan terbaru Anda.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/demo/eternal-classic"
            target="_blank"
            className="btn-outline-luxury py-2.5 text-xs"
          >
            <Eye className="h-4 w-4" />
            Lihat Demo Tema
          </Link>
          <Link
            href="/dashboard/invitations/new"
            className="btn-luxury py-2.5 text-xs"
          >
            <FilePlus2 className="h-4 w-4" />
            Buat Undangan Baru
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="editorial-card p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-dark-brown-muted">
                  {card.label}
                </p>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-champagne/45 text-soft-gold-dark">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 font-display text-3xl font-semibold text-dark-brown">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-dark-brown-muted">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Analytics + Quick Invitations */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <RsvpAnalyticsChart
            attending={stats.totalAttending}
            notAttending={stats.totalNotAttending}
            totalGuests={stats.totalGuests}
            headcount={stats.totalAttendingHeadcount}
          />
        </div>

        <div className="editorial-card flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-medium text-dark-brown">
                Undangan Terbaru
              </h3>
              <Link
                href="/dashboard/invitations"
                className="text-xs font-medium text-soft-gold-dark hover:underline"
              >
                Lihat semua
              </Link>
            </div>

            {ctx.invitations.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-champagne-dark/70 p-6 text-center">
                <p className="text-sm text-dark-brown-light">
                  Belum ada undangan dibuat.
                </p>
                <Link
                  href="/dashboard/invitations/new"
                  className="btn-gold mt-4 py-2 text-xs"
                >
                  Buat Undangan Pertama
                </Link>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {ctx.invitations.slice(0, 4).map((inv) => (
                  <Link
                    key={inv.id}
                    href={`/dashboard/invitations/${inv.id}`}
                    className="flex items-center justify-between rounded-xl border border-champagne/80 bg-ivory/70 px-4 py-3 transition hover:border-soft-gold"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-dark-brown">
                        {inv.title}
                      </p>
                      <p className="truncate text-xs text-dark-brown-muted">
                        /{inv.slug} · {inv.status}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-soft-gold-dark" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity: RSVPs & Wishes */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="editorial-card p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-medium text-dark-brown">
              Konfirmasi RSVP Terbaru
            </h3>
            <Link
              href="/dashboard/rsvps"
              className="text-xs font-medium text-soft-gold-dark hover:underline"
            >
              Kelola RSVP
            </Link>
          </div>
          {recentRsvps.length === 0 ? (
            <p className="mt-6 text-sm text-dark-brown-muted">
              Belum ada konfirmasi RSVP yang masuk.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-champagne/60">
              {recentRsvps.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-dark-brown">
                      {r.guest_name}
                    </p>
                    <p className="text-xs text-dark-brown-muted">
                      {r.guest_count} orang · {formatRelativeTime(r.created_at)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                      r.attendance === "attending"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {r.attendance === "attending" ? "Hadir" : "Tidak Hadir"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="editorial-card p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-medium text-dark-brown">
              Ucapan &amp; Doa Terbaru
            </h3>
            <Link
              href="/dashboard/wishes"
              className="text-xs font-medium text-soft-gold-dark hover:underline"
            >
              Moderasi Ucapan
            </Link>
          </div>
          {recentWishes.length === 0 ? (
            <p className="mt-6 text-sm text-dark-brown-muted">
              Belum ada ucapan doa dari tamu.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-champagne/60">
              {recentWishes.map((w) => (
                <div key={w.id} className="py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-dark-brown">
                      {w.sender_name}
                    </p>
                    <span className="text-[11px] text-dark-brown-muted">
                      {formatRelativeTime(w.created_at)}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-dark-brown-light">
                    {w.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
