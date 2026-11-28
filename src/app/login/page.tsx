"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { BrandLogo } from "@/components/shared/Logo";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/dashboard";
  const callbackError = searchParams.get("error");
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (authError) {
        setError(
          authError.message === "Invalid login credentials"
            ? "Email atau kata sandi tidak sesuai."
            : authError.message
        );
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch {
      setError("Terjadi kesalahan saat masuk. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setError(null);

    if (!configured) {
      setError(
        "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local lalu restart server."
      );
      return;
    }

    setGoogleLoading(true);
    try {
      const supabase = createClient();
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          // Preserves the ?redirect= destination through the callback route.
          queryParams: { next: redirectTo },
        },
      });

      if (oauthError) {
        setError(oauthError.message);
        setGoogleLoading(false);
      }
      // On success Supabase redirects the browser to Google, so the
      // loading state is intentionally left on until navigation happens.
    } catch {
      setError("Gagal menghubungkan ke Google. Silakan coba lagi.");
      setGoogleLoading(false);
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
            Selamat Datang Kembali
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium text-dark-brown">
            Masuk ke Dashboard
          </h1>
          <p className="mt-2 text-sm text-dark-brown-light">
            Kelola undangan pernikahan digital Anda dengan aman.
          </p>

          {!configured && (
            <div className="mt-6 rounded-2xl border border-soft-gold/50 bg-champagne/35 p-4 text-xs leading-relaxed text-dark-brown">
              <p className="font-semibold">Konfigurasi Supabase Diperlukan</p>
              <p className="mt-1 text-dark-brown-light">
                Salin <code>.env.example</code> menjadi <code>.env.local</code>, isi
                kredensial proyek Supabase Anda, lalu jalankan migrasi SQL di folder{" "}
                <code>supabase/migrations</code>. Sementara itu, Anda dapat mencoba{" "}
                <Link
                  href="/demo/eternal-classic"
                  className="font-medium text-soft-gold-dark underline"
                >
                  Live Demo Undangan
                </Link>
                .
              </p>
            </div>
          )}

          {callbackError === "auth_callback_failed" && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Sesi masuk gagal. Silakan coba lagi.</span>
            </div>
          )}

          {error && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading || googleLoading}
            className="btn-outline-luxury mt-7 w-full bg-white py-3"
          >
            {googleLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Menghubungkan ke Google...
              </>
            ) : (
              <>
                <GoogleIcon />
                Lanjutkan dengan Google
              </>
            )}
          </button>

          <div className="mt-6 flex items-center gap-3 text-xs text-dark-brown-muted">
            <span className="h-px flex-1 bg-dark-brown/15" />
            atau masuk dengan email
            <span className="h-px flex-1 bg-dark-brown/15" />
          </div>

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

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="label-luxury">
                  Kata Sandi
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-soft-gold-dark underline-offset-4 hover:underline"
                >
                  Lupa kata sandi?
                </Link>
              </div>
              <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-luxury pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-brown-muted hover:text-dark-brown"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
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
                  Memverifikasi...
                </>
              ) : (
                <>
                  Masuk ke Studio
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-dark-brown-light">
            Belum memiliki akun?{" "}
            <Link
              href="/register"
              className="font-medium text-soft-gold-dark underline-offset-4 hover:underline"
            >
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ivory">
          <Loader2 className="h-6 w-6 animate-spin text-soft-gold" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
