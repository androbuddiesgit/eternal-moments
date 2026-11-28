"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { BrandLogo } from "@/components/shared/Logo";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function ForgotPasswordForm() {
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!configured) {
      setError(
        "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local lalu restart server."
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        {
          redirectTo: `${window.location.origin}/auth/callback?next=/update-password`,
        }
      );

      if (resetError) {
        setError(resetError.message);
        return;
      }

      setSent(true);
    } catch {
      setError("Terjadi kesalahan saat mengirim tautan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-12">
      {/* Editorial Left Column */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-dark-brown p-12 text-ivory lg:col-span-5 lg:flex">
        <img
          src="https://images.unsplash.com/photo-1761574043467-27b3d0e8aa57?auto=format&fit=crop&w=1200&q=80"
          alt="Pasangan pengantin editorial mewah"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative z-10">
          <BrandLogo href="/" light />
        </div>
        <div className="relative z-10 max-w-md">
          <p className="text-xs uppercase tracking-[0.26em] text-champagne">
            Eternal Moments Studio
          </p>
          <h2 className="mt-3 font-display text-3xl italic leading-snug">
            &ldquo;Setiap detail undangan adalah kesan pertama dari hari paling berharga.&rdquo;
          </h2>
          <p className="mt-4 text-sm text-ivory/75">
            Kelola daftar tamu, RSVP, ucapan doa, galeri prewedding, dan pilihan tema
            dari satu ruang kerja editorial.
          </p>
        </div>
        <p className="relative z-10 text-xs text-ivory/60">
          Secured by Supabase Auth &amp; Row Level Security
        </p>
      </div>

      {/* Form Column */}
      <div className="flex flex-col justify-center bg-ivory px-6 py-12 sm:px-12 lg:col-span-7">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <BrandLogo href="/" />
          </div>

          <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
            Atur Ulang Kata Sandi
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium text-dark-brown">
            Lupa Kata Sandi?
          </h1>
          <p className="mt-2 text-sm text-dark-brown-light">
            Masukkan alamat email akun Anda dan kami akan mengirim tautan untuk
            mengatur ulang kata sandi.
          </p>

          {error && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {sent ? (
            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Periksa inbox email Anda &mdash; kami mengirim tautan untuk
                  mengatur ulang kata sandi.
                </span>
              </div>
              <p className="text-sm text-dark-brown-light">
                Tidak menerima email? Periksa folder spam, atau kirim ulang
                tautan setelah beberapa menit.
              </p>
              <Link
                href="/login"
                className="btn-outline-luxury inline-flex w-full justify-center py-3"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Masuk
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label htmlFor="email" className="label-luxury">
                  Alamat Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="input-luxury pl-10"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-luxury w-full py-3"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Mengirim tautan...
                  </>
                ) : (
                  <>
                    Kirim Tautan Reset
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}

          <p className="mt-7 text-center text-sm text-dark-brown-light">
            Ingat kata sandi Anda?{" "}
            <Link
              href="/login"
              className="font-medium text-soft-gold-dark underline-offset-4 hover:underline"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ivory">
          <Loader2 className="h-6 w-6 animate-spin text-soft-gold" />
        </div>
      }
    >
      <ForgotPasswordForm />
    </Suspense>
  );
}
