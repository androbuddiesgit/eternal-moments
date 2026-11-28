"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  CheckCheck,
  CheckSquare,
  MessageSquareHeart,
  ShoppingBag,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NotificationType = "rsvp" | "wish" | "order";

type DashboardNotification = {
  id: string;
  owner_id: string;
  invitation_id: string | null;
  type: NotificationType;
  title: string;
  body: string;
  link: string | null;
  is_read: boolean;
  created_at: string;
};

function formatRelativeTime(iso: string): string {
  const created = new Date(iso).getTime();
  if (Number.isNaN(created)) return "";
  const diffMs = Date.now() - created;
  if (diffMs < 0) return "baru saja";
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "baru saja";
  if (minutes < 60) return `${minutes} mnt lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  if (days <= 7) return `${days} hari lalu`;
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function TypeIcon({ type }: { type: NotificationType }) {
  const className = "h-4 w-4 shrink-0 text-soft-gold-dark";
  if (type === "rsvp") return <CheckSquare className={className} />;
  if (type === "wish") return <MessageSquareHeart className={className} />;
  return <ShoppingBag className={className} />;
}

export function NotificationBell() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<DashboardNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [tableMissing, setTableMissing] = useState(false);
  const [markingAll, setMarkingAll] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const fetchNotifications = useCallback(async () => {
    try {
      const res = await fetch("/api/dashboard/notifications", {
        credentials: "same-origin",
      });
      if (res.status === 503) {
        // Tabel notifikasi belum dibuat di Supabase — bell tetap tampil
        // tanpa badge, dropdown menjelaskan cara mengaktifkan.
        setTableMissing(true);
        setNotifications([]);
        setUnreadCount(0);
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data?.notifications)) {
        setNotifications(data.notifications);
      }
      if (typeof data?.unread_count === "number") {
        setUnreadCount(data.unread_count);
      }
      setTableMissing(false);
    } catch {
      // Gagal jaringan: diam saja, bell tetap tampil tanpa badge.
    }
  }, []);

  // Fetch saat mount + polling ringan tiap 60 detik.
  useEffect(() => {
    fetchNotifications();
    const timer = setInterval(fetchNotifications, 60_000);
    return () => clearInterval(timer);
  }, [fetchNotifications]);

  // Refetch setiap kali dropdown dibuka.
  useEffect(() => {
    if (open) fetchNotifications();
  }, [open, fetchNotifications]);

  // Tutup saat tekan Escape.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open ]);

  async function handleItemClick(item: DashboardNotification) {
    setOpen(false);
    if (!item.is_read) {
      // Optimistic: tandai dibaca di UI dulu.
      setNotifications((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, is_read: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
      try {
        await fetch("/api/dashboard/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ id: item.id }),
        });
      } catch {
        // Gagal POST: biarkan, refetch berikutnya akan sinkron ulang.
      }
    }
    if (item.link) router.push(item.link);
  }

  async function handleMarkAll() {
    if (markingAll || unreadCount === 0) return;
    setMarkingAll(true);
    try {
      const res = await fetch("/api/dashboard/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ markAll: true }),
      });
      if (res.ok) {
        setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
        setUnreadCount(0);
      }
    } catch {
      // Diam saja; state lokal tidak diubah.
    } finally {
      setMarkingAll(false);
    }
  }

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Notifikasi"
        aria-expanded={open}
        title="Notifikasi"
        className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-champagne text-dark-brown-light transition hover:bg-champagne/40 hover:text-dark-brown"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-soft-gold-dark px-1 text-[10px] font-semibold leading-none text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <>
          {/* Backdrop transparan: klik di luar menutup dropdown. */}
          <button
            type="button"
            aria-label="Tutup notifikasi"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default bg-transparent"
          />
          <div className="editorial-card absolute right-0 top-full z-50 mt-2 w-[340px] max-w-[calc(100vw-2rem)] overflow-hidden !p-0">
            <div className="flex items-center justify-between border-b border-champagne/70 px-4 py-3">
              <p className="text-sm font-semibold text-dark-brown">Notifikasi</p>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={handleMarkAll}
                  disabled={markingAll}
                  className="inline-flex items-center gap-1 text-xs font-medium text-soft-gold-dark transition hover:underline disabled:opacity-50"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Tandai semua dibaca
                </button>
              )}
            </div>

            {tableMissing ? (
              <p className="px-4 py-6 text-center text-xs leading-relaxed text-dark-brown-muted">
                Notifikasi belum aktif — jalankan migrasi 0012 di Supabase.
              </p>
            ) : notifications.length === 0 ? (
              <p className="px-4 py-6 text-center text-xs text-dark-brown-muted">
                Belum ada notifikasi.
              </p>
            ) : (
              <ul className="max-h-[400px] divide-y divide-champagne/60 overflow-y-auto">
                {notifications.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleItemClick(item)}
                      className={cn(
                        "flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-champagne/30",
                        !item.is_read && "bg-soft-gold/10"
                      )}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-champagne/50">
                        <TypeIcon type={item.type} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-2">
                          <span className="text-sm font-medium leading-snug text-dark-brown">
                            {item.title}
                          </span>
                          {!item.is_read && (
                            <span
                              aria-label="Belum dibaca"
                              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-soft-gold-dark"
                            />
                          )}
                        </span>
                        {item.body && (
                          <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-dark-brown-muted">
                            {item.body}
                          </span>
                        )}
                        <span className="mt-1 block text-[11px] text-dark-brown-muted">
                          {formatRelativeTime(item.created_at)}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
