"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/Logo";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function UpdatePasswordForm() {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [hasSession, setHasSession] = useState<boolean | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // The reset link exchanges its code for a session in /auth/callback
  // before landing here — without that session there is nothing to update.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!configured) {
        setHasSession(false);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase.auth.getSession();
      if (!cancelled) setHasSession(!!data.session);
    })();
    return () => {
      cancelled = true;
    };
  }, [configured]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!configured) {
      setError(
        "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local lalu restart server."
      );
      return;
    }

    if (newPassword.length < 8) {
      setError("Kata sandi baru minimal 8 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Konfirmasi kata sandi tidak cocok dengan kata sandi baru Anda.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) {
        setError(updateError.message);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
        router.refresh();
      }, 1500);
    } catch {
      setError("Terjadi kesalahan saat memperbarui kata sandi. Silakan coba lagi.");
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
            Buat Kata Sandi Baru
          </h1>
          <p className="mt-2 text-sm text-dark-brown-light">
            Pilih kata sandi baru untuk akun Anda, minimal 8 karakter.
          </p>

          {hasSession === null ? (
            <div className="mt-7 flex items-center justify-center py-10">
              <Loader2 className="h-6 w-6 animate-spin text-soft-gold" />
            </div>
          ) : hasSession === false ? (
            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Tautan reset tidak valid atau sudah kedaluwarsa. Silakan minta
                  tautan reset baru.
                </span>
              </div>
              <Link
                href="/forgot-password"
                className="btn-luxury inline-flex w-full justify-center py-3"
              >
                Minta Tautan Reset Baru
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <>
              {error && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {success ? (
                <div className="mt-7 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Kata sandi berhasil diperbarui. Mengalihkan Anda ke dashboard...
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="newPassword" className="label-luxury">
                      Kata Sandi Baru (Minimal 8 Karakter)
                    </label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-brown-muted" />
                      <input
                        id="newPassword"
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={8}
                        autoComplete="new-password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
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

                  <div>
                    <label htmlFor="confirmPassword" className="label-luxury">
                      Konfirmasi Kata Sandi Baru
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
                        placeholder="Ulangi kata sandi baru Anda"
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
                        Memperbarui kata sandi...
                      </>
                    ) : (
                      <>
                        Perbarui Kata Sandi
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </>
          )}

          <p className="mt-7 text-center text-sm text-dark-brown-light">
            Kembali ke{" "}
            <Link
              href="/login"
              className="font-medium text-soft-gold-dark underline-offset-4 hover:underline"
            >
              Masuk
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function UpdatePasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ivory">
          <Loader2 className="h-6 w-6 animate-spin text-soft-gold" />
        </div>
      }
    >
      <UpdatePasswordForm />
    </Suspense>
  );
}
