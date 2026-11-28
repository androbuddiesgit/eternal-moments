"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/Logo";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { TEMPLATE_SLUGS } from "@/lib/templates";

/**
 * Captures a template picked on the homepage ("Pilih Tema" links to
 * /register?template=<slug>) and stores it for the invitation wizard.
 * Rendered inside <Suspense> because useSearchParams needs a boundary.
 */
function TemplateChoiceCapture() {
  const searchParams = useSearchParams();
  useEffect(() => {
    const tpl = searchParams.get("template");
    if (tpl && (TEMPLATE_SLUGS as string[]).includes(tpl)) {
      try {
        sessionStorage.setItem("eternal-moments-template", tpl);
      } catch {
        // sessionStorage unavailable — the wizard keeps its default.
      }
    }
  }, [searchParams]);
  return null;
}

export default function RegisterPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!configured) {
      setError(
        "Supabase belum dikonfigurasi. Lengkapi .env.local terlebih dahulu untuk mengaktifkan registrasi."
      );
      return;
    }

    if (password.length < 8) {
      setError("Kata sandi minimal 8 karakter untuk keamanan akun Anda.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi kata sandi tidak cocok dengan kata sandi Anda.");
      return;
    }

    if (!termsAccepted) {
      setError(
        "Anda harus menyetujui Syarat & Ketentuan dan Kebijakan Privasi untuk membuat akun."
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      if (data.session) {
        router.push("/dashboard");
        router.refresh();
      } else {
        setSuccessMessage(
          "Akun berhasil dibuat! Silakan periksa inbox email Anda untuk tautan konfirmasi sebelum masuk."
        );
      }
    } catch {
      setError("Gagal mendaftarkan akun. Silakan coba beberapa saat lagi.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setError(null);
    setSuccessMessage(null);

    if (!configured) {
      setError(
        "Supabase belum dikonfigurasi. Lengkapi .env.local terlebih dahulu untuk mengaktifkan registrasi."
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
      <Suspense>
        <TemplateChoiceCapture />
      </Suspense>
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
            Create Your Invitation Studio
          </p>
          <h2 className="mt-3 font-display text-3xl leading-snug">
            Bangun Undangan Digital Multi-Pasangan dengan Standar Luxury Editorial
          </h2>
          <ul className="mt-6 space-y-2.5 text-sm text-ivory/80">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-soft-gold-light" />
              URL unik per undangan &amp; tautan personal tiap tamu
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-soft-gold-light" />
              {TEMPLATE_SLUGS.length} tema eksklusif siap pakai &amp; live preview
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-soft-gold-light" />
              Ekspor CSV tamu &amp; RSVP, QR Code otomatis
            </li>
          </ul>
        </div>
        <p className="relative z-10 text-xs text-ivory/60">
          Eternal Moments Platform — Ready for Commercial Use
        </p>
      </div>

      <div className="flex flex-col justify-center bg-ivory px-6 py-12 sm:px-12 lg:col-span-7">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <BrandLogo href="/" />
          </div>

          <p className="text-xs font-medium uppercase tracking-[0.22em] text-soft-gold-dark">
            Pendaftaran Akun Baru
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium text-dark-brown">
            Mulai Bersama Eternal Moments
          </h1>
          <p className="mt-2 text-sm text-dark-brown-light">
            Buat akun studio untuk mengelola seluruh undangan pernikahan Anda.
          </p>

          {!configured && (
            <div className="mt-6 rounded-2xl border border-soft-gold/50 bg-champagne/35 p-4 text-xs leading-relaxed text-dark-brown">
              <p className="font-semibold">Konfigurasi Supabase Diperlukan</p>
              <p className="mt-1 text-dark-brown-light">
                Isi <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di <code>.env.local</code>{" "}
                untuk mengaktifkan registrasi nyata ke Supabase Auth.
              </p>
            </div>
          )}

          {error && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{successMessage}</span>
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
                Daftar dengan Google
              </>
            )}
          </button>

          <div className="mt-6 flex items-center gap-3 text-xs text-dark-brown-muted">
            <span className="h-px flex-1 bg-dark-brown/15" />
            atau daftar dengan email
            <span className="h-px flex-1 bg-dark-brown/15" />
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="fullName" className="label-luxury">
                Nama Lengkap / Studio
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
                <input
                  id="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Andi Pratama / Atelier Wedding"
                  className="input-luxury pl-10"
                />
              </div>
            </div>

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
              <label htmlFor="password" className="label-luxury">
                Kata Sandi (Minimal 8 Karakter)
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
                <input
                  id="password"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Buat kata sandi yang kuat"
                  className="input-luxury pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="label-luxury">
                Konfirmasi Kata Sandi
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
                <input
                  id="confirmPassword"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi kata sandi Anda"
                  className="input-luxury pl-10"
                />
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <input
                id="terms"
                type="checkbox"
                required
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-soft-gold-dark"
              />
              <label htmlFor="terms" className="text-sm text-dark-brown-light">
                Saya menyetujui{" "}
                <Link
                  href="/terms"
                  className="font-medium text-soft-gold-dark underline-offset-4 hover:underline"
                >
                  Syarat &amp; Ketentuan
                </Link>{" "}
                dan{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-soft-gold-dark underline-offset-4 hover:underline"
                >
                  Kebijakan Privasi
                </Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-luxury w-full py-3"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Membuat Akun...
                </>
              ) : (
                <>
                  Daftar Sekarang
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-dark-brown-light">
            Sudah punya akun?{" "}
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
