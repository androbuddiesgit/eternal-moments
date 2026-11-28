"use client";

import React from "react";

export function RsvpAnalyticsChart({
  attending,
  notAttending,
  totalGuests,
  headcount,
}: {
  attending: number;
  notAttending: number;
  totalGuests: number;
  headcount: number;
}) {
  const totalRsvps = attending + notAttending;
  const attendingPct =
    totalRsvps > 0 ? Math.round((attending / totalRsvps) * 100) : 0;
  const notAttendingPct = totalRsvps > 0 ? 100 - attendingPct : 0;
  const responseRate =
    totalGuests > 0
      ? Math.min(100, Math.round((totalRsvps / totalGuests) * 100))
      : 0;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const attendingStroke = (attendingPct / 100) * circumference;

  return (
    <div className="editorial-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-soft-gold-dark">
            RSVP Analytics
          </p>
          <h3 className="mt-1 font-display text-xl font-medium text-dark-brown">
            Distribusi Konfirmasi Kehadiran
          </h3>
        </div>
        <span className="rounded-full bg-champagne/50 px-3 py-1 text-xs font-medium text-dark-brown">
          {responseRate}% Responded
        </span>
      </div>

      <div className="mt-6 grid items-center gap-6 sm:grid-cols-12">
        {/* Donut SVG */}
        <div className="flex justify-center sm:col-span-5">
          <div className="relative flex h-36 w-36 items-center justify-center">
            <svg className="h-36 w-36 -rotate-90" viewBox="0 0 128 128">
              <circle
                cx="64"
                cy="64"
                r={radius}
                fill="none"
                stroke="#EFE8DC"
                strokeWidth="12"
              />
              {totalRsvps > 0 && (
                <>
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke="#C99A9A"
                    strokeWidth="12"
                    strokeDasharray={`${circumference} ${circumference}`}
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke="#B99A63"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${attendingStroke} ${circumference}`}
                  />
                </>
              )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-2xl font-semibold text-dark-brown">
                {attendingPct}%
              </span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-dark-brown-muted">
                Hadir
              </span>
            </div>
          </div>
        </div>

        {/* Breakdown Bars */}
        <div className="space-y-4 sm:col-span-7">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 font-medium text-dark-brown">
                <span className="h-2.5 w-2.5 rounded-full bg-soft-gold" />
                Hadir ({attending} konfirmasi · {headcount} orang)
              </span>
              <span className="font-semibold text-dark-brown">
                {attendingPct}%
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-champagne/50">
              <div
                className="h-full rounded-full bg-soft-gold transition-all duration-700"
                style={{ width: `${attendingPct}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 font-medium text-dark-brown">
                <span className="h-2.5 w-2.5 rounded-full bg-dusty-rose" />
                Tidak Hadir ({notAttending} konfirmasi)
              </span>
              <span className="font-semibold text-dark-brown">
                {notAttendingPct}%
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-champagne/50">
              <div
                className="h-full rounded-full bg-dusty-rose transition-all duration-700"
                style={{ width: `${notAttendingPct}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-champagne/70 bg-ivory/80 px-4 py-2.5 text-xs text-dark-brown-light">
            Estimasi total kursi dibutuhkan:{" "}
            <strong className="text-dark-brown">{headcount} tamu</strong> dari{" "}
            <strong className="text-dark-brown">{totalGuests} undangan</strong>{" "}
            terdaftar.
          </div>
        </div>
      </div>
    </div>
  );
}
