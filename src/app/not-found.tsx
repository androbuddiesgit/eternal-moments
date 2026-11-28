import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/shared/Logo";
import { FloralDivider } from "@/components/shared/FloralOrnaments";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center text-dark-brown">
      <BrandLogo href="/" />
      <p className="mt-10 text-xs uppercase tracking-[0.28em] text-soft-gold-dark">
        404 — Halaman Tidak Ditemukan
      </p>
      <h1 className="mt-3 font-display text-4xl font-medium sm:text-5xl">
        Undangan Tidak Tersedia
      </h1>
      <FloralDivider className="my-6" />
      <p className="max-w-md text-sm leading-relaxed text-dark-brown-light">
        Tautan undangan yang Anda buka mungkin telah dinonaktifkan, diarsipkan, atau
        alamat URL tidak tepat.
      </p>
      <Link href="/" className="btn-luxury mt-8">
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Beranda
      </Link>
    </div>
  );
}
