"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  BookHeart,
  CalendarClock,
  CheckSquare,
  Crown,
  FilePlus2,
  FolderHeart,
  Gift,
  HeartHandshake,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareHeart,
  Palette,
  Settings,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/Logo";
import { NotificationBell } from "@/components/dashboard/NotificationBell";
import { ToastProvider } from "@/components/dashboard/Toast";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  buildAdminWhatsAppUrl,
  getPlanLabel,
  getRemainingDays,
} from "@/lib/plans";
import type { Invitation, Profile } from "@/types/database";
import { cn } from "@/lib/utils";

export function DashboardShell({
  profile,
  invitations,
  configured,
  children,
}: {
  profile: Profile | null;
  invitations: Invitation[];
  configured: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Catch-all: tutup drawer mobile setiap kali rute berubah (navigasi
  // lewat switcher undangan, logo, link WA, atau sign-out tidak selalu
  // melewati onClick Link di atas).
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Detect active invitation ID from route or fallback to first invitation
  const match = pathname.match(/^\/dashboard\/invitations\/([^/]+)/);
  const routeInvId = match && match[1] !== "new" ? match[1] : null;
  const activeInvId = routeInvId || invitations[0]?.id || null;
  const activeTab = searchParams.get("tab") || "details";

  const invLink = (tab: string) =>
    activeInvId
      ? `/dashboard/invitations/${activeInvId}?tab=${tab}`
      : "/dashboard/invitations/new";

  const navGroups = [
    {
      label: "Utama",
      items: [
        {
          label: "Overview",
          href: "/dashboard",
          icon: LayoutDashboard,
          active: pathname === "/dashboard",
        },
        {
          label: "My Invitations",
          href: "/dashboard/invitations",
          icon: FolderHeart,
          active: pathname === "/dashboard/invitations",
        },
        {
          label: "Create Invitation",
          href: "/dashboard/invitations/new",
          icon: FilePlus2,
          active: pathname === "/dashboard/invitations/new",
        },
        {
          label: "Pesanan Saya",
          href: "/dashboard/orders",
          icon: ShoppingBag,
          active: pathname === "/dashboard/orders",
        },
      ],
    },
    {
      label: "Editor Undangan",
      items: [
        {
          label: "Wedding Details",
          href: invLink("details"),
          icon: SlidersHorizontal,
          active: Boolean(routeInvId && activeTab === "details"),
        },
        {
          label: "Couple Profile",
          href: invLink("couple"),
          icon: HeartHandshake,
          active: Boolean(routeInvId && activeTab === "couple"),
        },
        {
          label: "Love Story",
          href: invLink("story"),
          icon: BookHeart,
          active: Boolean(routeInvId && activeTab === "story"),
        },
        {
          label: "Gallery",
          href: invLink("gallery"),
          icon: Images,
          active: Boolean(routeInvId && activeTab === "gallery"),
        },
        {
          label: "Events",
          href: invLink("events"),
          icon: CalendarClock,
          active: Boolean(routeInvId && activeTab === "events"),
        },
        {
          label: "Wedding Gift",
          href: invLink("gifts"),
          icon: Gift,
          active: Boolean(routeInvId && activeTab === "gifts"),
        },
      ],
    },
    {
      label: "Tamu & Pengaturan",
      items: [
        {
          label: "Guest Management",
          href: "/dashboard/guests",
          icon: Users,
          active: pathname === "/dashboard/guests",
        },
        {
          label: "RSVP Management",
          href: "/dashboard/rsvps",
          icon: CheckSquare,
          active: pathname === "/dashboard/rsvps",
        },
        {
          label: "Wedding Wishes",
          href: "/dashboard/wishes",
          icon: MessageSquareHeart,
          active: pathname === "/dashboard/wishes",
        },
        {
          label: "Template Settings",
          href: "/dashboard/templates",
          icon: Palette,
          active: pathname === "/dashboard/templates",
        },
        {
          label: "Account Settings",
          href: "/dashboard/settings",
          icon: Settings,
          active: pathname === "/dashboard/settings",
        },
        ...(profile?.role === "super_admin"
          ? [
              {
                label: "Super Admin Panel",
                href: "/dashboard/admin",
                icon: ShieldCheck,
                active: pathname === "/dashboard/admin",
              },
            ]
          : []),
      ],
    },
  ];

  async function handleSignOut() {
    setMobileOpen(false);
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    router.push("/login");
    router.refresh();
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#FDFCFA] border-r border-champagne/80">
      <div className="flex h-20 items-center justify-between border-b border-champagne/70 px-5">
        <span onClick={() => setMobileOpen(false)}>
          <BrandLogo href="/dashboard" />
        </span>
        <div className="flex items-center gap-2">
          <NotificationBell />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-dark-brown-light hover:bg-champagne/40 lg:hidden"
            aria-label="Tutup menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Active Invitation Switcher */}
      {invitations.length > 0 && (
        <div className="border-b border-champagne/60 px-4 py-3">
          <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-dark-brown-muted">
            Undangan Aktif
          </label>
          <select
            value={activeInvId || ""}
            onChange={(e) => {
              const nextId = e.target.value;
              if (nextId) {
                router.push(`/dashboard/invitations/${nextId}?tab=${activeTab}`);
                setMobileOpen(false);
              }
            }}
            className="w-full rounded-xl border border-champagne-dark/70 bg-ivory px-3 py-2 text-xs font-medium text-dark-brown focus:border-soft-gold focus:outline-none"
          >
            {invitations.map((inv) => (
              <option key={inv.id} value={inv.id}>
                {inv.title} (/{inv.slug})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-dark-brown-muted">
              {group.label}
            </p>
            {group.label === "Editor Undangan" && invitations.length === 0 && (
              <p className="mb-1.5 px-3 text-[11px] leading-snug text-dark-brown-muted">
                Buat undangan dulu untuk mengedit
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    title={
                      group.label === "Editor Undangan" && invitations.length === 0
                        ? "Belum ada undangan — Anda akan diarahkan ke halaman buat undangan"
                        : undefined
                    }
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all",
                      item.active
                        ? "bg-dark-brown text-ivory font-medium shadow-sm"
                        : "text-dark-brown-light hover:bg-champagne/40 hover:text-dark-brown"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        item.active ? "text-soft-gold-light" : "text-dark-brown-muted"
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Plan & Quota Card */}
      <div className="mx-3 mb-2 rounded-2xl border border-champagne bg-ivory/90 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-dark-brown">
            <Crown className="h-3.5 w-3.5 text-soft-gold-dark" />
            {getPlanLabel(profile)}
          </span>
          <span className="text-[11px] text-dark-brown-muted">
            {invitations.length}/{profile?.role === "super_admin" ? "∞" : profile?.invitation_limit ?? 1}
          </span>
        </div>
        {profile?.subscription_ends_at && profile?.role !== "super_admin" && (
          <p className="mt-1 text-[10px] text-dark-brown-muted">
            {(() => {
              const d = getRemainingDays(profile.subscription_ends_at);
              return d !== null && d < 0
                ? "Masa aktif berakhir — perpanjang sekarang"
                : `Aktif ${d} hari lagi`;
            })()}
          </p>
        )}
        {profile?.plan_type === "free" && profile?.role !== "super_admin" && (
          <p className="mt-1 text-[10px] text-dark-brown-muted">
            Akun Trial — undangan hanya tersimpan sebagai draft.
          </p>
        )}
        {profile?.role !== "super_admin" && (
          <a
            href={buildAdminWhatsAppUrl(
              `Halo Admin Eternal Moments, saya (${profile?.email || "user"}) ingin upgrade/perpanjang paket akun saya.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2.5 block w-full rounded-full bg-soft-gold/15 py-1.5 text-center text-[11px] font-medium text-soft-gold-dark transition hover:bg-soft-gold/25"
          >
            {profile?.plan_type === "agency"
              ? "Perpanjang via WA"
              : "Upgrade ke Partner (Unlimited)"}
          </a>
        )}
      </div>

      {/* Account Footer */}
      <div className="border-t border-champagne/70 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-dark-brown">
              {profile?.full_name || "Studio Admin"}
            </p>
            <p className="truncate text-xs text-dark-brown-muted">
              {profile?.email || "Mode Setup Lokal"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            title="Keluar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-champagne text-dark-brown-light transition hover:bg-champagne/40 hover:text-dark-brown"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <ToastProvider>
      <div className="flex min-h-screen bg-ivory">
      {/* Desktop Sidebar */}
      <aside className="hidden shrink-0 lg:block lg:w-72">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-dark-brown-deep/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw]">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-champagne/80 bg-ivory/90 px-4 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-xl border border-champagne bg-white p-2 text-dark-brown"
            aria-label="Buka navigasi"
          >
            <Menu className="h-5 w-5" />
          </button>
          <BrandLogo href="/dashboard" />
          <div className="flex items-center gap-2">
            <NotificationBell />
            <Link
              href="/dashboard/invitations/new"
              className="rounded-full bg-dark-brown px-3 py-1.5 text-xs font-medium text-ivory"
            >
              + Baru
            </Link>
          </div>
        </header>

        {!configured && (
          <div className="border-b border-soft-gold/40 bg-champagne/45 px-5 py-3 text-xs text-dark-brown">
            <strong>Mode Konfigurasi Lokal:</strong> Kredensial Supabase belum diisi di{" "}
            <code>.env.local</code>. Isi <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, dan{" "}
            <code>SUPABASE_SERVICE_ROLE_KEY</code> untuk mengaktifkan penyimpanan database &amp; autentikasi nyata.
          </div>
        )}

        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
      </div>
    </ToastProvider>
  );
}
