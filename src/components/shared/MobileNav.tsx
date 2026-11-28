"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#templates", label: "Koleksi Tema" },
  { href: "#features", label: "Fitur Platform" },
  { href: "#workflow", label: "Cara Kerja" },
  { href: "#pricing", label: "Harga Paket" },
  { href: "#faq", label: "FAQ" },
];

export function MobileNav({
  isLoggedIn,
  userName,
}: {
  isLoggedIn: boolean;
  userName?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Tutup menu" : "Buka menu"}
        aria-expanded={open}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-champagne text-dark-brown transition-colors hover:bg-champagne/40"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open ? (
        <div className="absolute inset-x-0 top-20 border-b border-champagne/70 bg-ivory px-6 py-6 shadow-editorial">
          <nav className="flex flex-col gap-4 text-sm text-dark-brown-light">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="transition-colors hover:text-dark-brown"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/demo/eternal-classic"
              onClick={() => setOpen(false)}
              className="transition-colors hover:text-dark-brown"
            >
              Live Demo
            </Link>
          </nav>

          <div className="mt-6 flex flex-col gap-3 border-t border-champagne/70 pt-5">
            {isLoggedIn ? (
              <>
                {userName ? (
                  <span className="truncate text-sm font-medium whitespace-nowrap text-dark-brown">
                    {userName}
                  </span>
                ) : null}
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="btn-luxury px-5 py-2.5 text-xs whitespace-nowrap"
                >
                  Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-full px-4 py-2 text-center text-sm font-medium whitespace-nowrap text-dark-brown-light transition-colors hover:text-dark-brown"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="btn-luxury px-5 py-2.5 text-xs whitespace-nowrap"
                >
                  Mulai Gratis
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
