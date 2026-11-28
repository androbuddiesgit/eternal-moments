import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/shared/Logo";
import { FloralDivider } from "@/components/shared/FloralOrnaments";
import { getSiteUrl } from "@/lib/utils";
import {
  ADMIN_WHATSAPP_DISPLAY,
  buildAdminWhatsAppUrl,
} from "@/lib/plans";

export const metadata: Metadata = {
  title: "Kebijakan Privasi — Eternal Moments",
  description:
    "Kebijakan Privasi Eternal Moments: data apa yang kami kumpulkan, bagaimana data digunakan dan dilindungi, serta hak Anda atas data pribadi Anda.",
  alternates: {
    canonical: `${getSiteUrl()}/privacy-policy`,
  },
};

const SECTIONS: { id: string; title: string; body: string[] }[] = [
  {
    id: "pendahuluan",
    title: "1. Pendahuluan",
    body: [
      "Eternal Moments (\"kami\") adalah platform undangan pernikahan digital yang memungkinkan pengguna membuat, mengelola, dan membagikan undangan pernikahan secara daring. Kebijakan Privasi ini menjelaskan data pribadi apa yang kami kumpulkan, bagaimana kami menggunakannya, kepada siapa data dapat dibagikan, dan hak-hak Anda atas data tersebut.",
      "Kebijakan ini berlaku untuk situs web eternalmoments.web.id, dashboard pengguna, serta halaman undangan yang dibuat melalui platform kami. Dengan membuat akun atau menggunakan layanan kami, Anda menyetujui pengumpulan dan pemrosesan data sebagaimana dijelaskan di sini.",
      "Pengelola layanan ini adalah Eternal Moments. Kebijakan ini disusun dengan mengacu pada Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) yang berlaku di Indonesia.",
    ],
  },
  {
    id: "data-yang-dikumpulkan",
    title: "2. Data yang Kami Kumpulkan",
    body: [
      "Data akun: ketika Anda mendaftar atau masuk, kami mengumpulkan nama lengkap, alamat email, nomor telepon (jika Anda berikan), dan foto profil (jika Anda unggah). Kata sandi Anda dikelola oleh sistem autentikasi kami dan tidak pernah disimpan dalam bentuk yang dapat kami baca.",
      "Data undangan: isi undangan yang Anda buat, termasuk nama dan biodata mempelai, nama orang tua, foto, jadwal acara (akad dan resepsi), lokasi dan tautan peta, kisah cinta, galeri foto, musik latar, serta pengaturan tampilan undangan.",
      "Data tamu dan RSVP: daftar tamu yang Anda impor atau tambahkan (nama, nomor telepon, alamat email, dan kelompok tamu), beserta respons RSVP dari tamu (nama, status kehadiran, jumlah tamu yang hadir, dan pesan). Kami juga mencatat kapan tautan undangan dibuka oleh tamu.",
      "Ucapan dan amplop digital: nama pengirim dan isi ucapan yang dikirim tamu melalui undangan Anda, serta informasi amplop digital yang Anda tampilkan (nama bank atau e-wallet, nomor rekening, gambar QRIS, atau alamat pengiriman kado).",
      "Data penggunaan dan keamanan: alamat IP dan waktu akses yang diproses untuk keamanan dan pembatasan laju (rate limiting) guna mencegah penyalahgunaan, serta jumlah kunjungan pada setiap undangan. Kami tidak menggunakan pelacak analitik pihak ketiga.",
    ],
  },
  {
    id: "tujuan-penggunaan",
    title: "3. Tujuan Penggunaan Data",
    body: [
      "Kami menggunakan data Anda untuk: menyediakan dan mengoperasikan layanan undangan digital; menampilkan undangan kepada tamu yang Anda undang; memproses RSVP, ucapan, dan interaksi tamu; mengelola akun, paket langganan, dan batasan kuota Anda; menjaga keamanan platform, termasuk mencegah spam dan penyalahgunaan; serta memberikan dukungan pelanggan, misalnya melalui WhatsApp admin.",
      "Kami tidak menjual data pribadi Anda kepada pihak mana pun dan tidak menggunakan data Anda untuk iklan bertarget.",
    ],
  },
  {
    id: "dasar-hukum-hak",
    title: "4. Dasar Hukum dan Hak Anda",
    body: [
      "Pemrosesan data dilakukan atas dasar persetujuan Anda saat mendaftar dan menggunakan layanan, serta untuk melaksanakan layanan yang Anda minta (kontrak layanan). Sesuai UU PDP, Anda memiliki hak untuk: mengakses data pribadi Anda; meminta koreksi atas data yang tidak akurat; meminta penghapusan data Anda; menarik persetujuan pemrosesan data; meminta salinan data Anda dalam format yang dapat dibaca; dan mengajukan keberatan atas pemrosesan tertentu.",
      "Untuk menggunakan hak-hak tersebut, hubungi kami melalui kontak pada bagian 10. Kami akan memproses permintaan Anda dalam waktu yang wajar dan dapat meminta verifikasi identitas untuk melindungi akun Anda. Anda juga berhak menyampaikan pengaduan kepada otoritas pelindungan data pribadi yang berwenang di Indonesia.",
    ],
  },
  {
    id: "pihak-ketiga",
    title: "5. Berbagi Data dengan Pihak Ketiga",
    body: [
      "Kami membagikan data hanya sejauh diperlukan untuk menjalankan layanan, kepada penyedia berikut: Supabase — penyedia basis data, autentikasi, dan penyimpanan file (foto undangan dan galeri) kami; Vercel — penyedia hosting situs web kami; dan Google — apabila Anda masuk menggunakan akun Google, Google membagikan nama, alamat email, dan foto profil Anda kepada kami untuk keperluan autentikasi.",
      "Beberapa tautan di dalam undangan mengarah ke layanan pihak ketiga dan hanya diaktifkan ketika Anda atau tamu mengekliknya, misalnya Google Maps dan Google Kalender untuk detail lokasi dan jadwal acara. Foto pada halaman demo dimuat dari Unsplash. Layanan pihak ketiga tersebut memiliki kebijakan privasinya masing-masing.",
      "Kami tidak membagikan data Anda kepada pihak lain, kecuali apabila diwajibkan oleh hukum yang berlaku atau untuk melindungi keamanan platform dan pengguna.",
    ],
  },
  {
    id: "penyimpanan-keamanan",
    title: "6. Penyimpanan dan Keamanan Data",
    body: [
      "Data Anda disimpan pada basis data Supabase (PostgreSQL) dengan Row Level Security, sehingga data setiap pengguna terisolasi dan hanya dapat diakses oleh pemiliknya serta pihak yang diberi akses. Seluruh lalu lintas situs menggunakan enkripsi HTTPS.",
      "Kami menyimpan data Anda selama akun Anda aktif atau selama diperlukan untuk menyediakan layanan. Apabila Anda meminta penghapusan akun atau data Anda, kami akan menghapus data dari sistem aktif kami. Salinan pada cadangan sistem, apabila ada, akan terhapus mengikuti siklus pencadangan.",
      "Meskipun kami menerapkan langkah keamanan yang wajar, tidak ada sistem yang sepenuhnya kebal terhadap risiko. Apabila terjadi pelanggaran keamanan yang memengaruhi data Anda, kami akan memberi tahu Anda sesuai kewajiban hukum yang berlaku.",
    ],
  },
  {
    id: "cookie",
    title: "7. Cookie dan Penyimpanan Lokal",
    body: [
      "Kami menggunakan cookie sesi yang penting agar Anda tetap masuk (autentikasi Supabase) dan untuk keamanan. Kami juga menggunakan penyimpanan sesi browser (sessionStorage) untuk mengingat pilihan tema sementara saat Anda mendaftar.",
      "Kami tidak menggunakan cookie iklan atau pelacak analitik pihak ketiga. Anda dapat menghapus cookie melalui pengaturan browser Anda, namun hal tersebut akan membuat Anda keluar dari akun.",
    ],
  },
  {
    id: "data-anak",
    title: "8. Data Anak",
    body: [
      "Layanan kami ditujukan bagi pengguna dewasa (berusia 18 tahun ke atas) yang merencanakan pernikahan. Kami tidak secara sadar mengumpulkan data pribadi anak. Apabila Anda mencantumkan nama anak sebagai tamu dalam daftar undangan, Anda bertanggung jawab untuk memastikan Anda berhak membagikan data tersebut.",
    ],
  },
  {
    id: "perubahan",
    title: "9. Perubahan Kebijakan",
    body: [
      "Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu, misalnya ketika ada fitur baru atau perubahan regulasi. Tanggal pembaruan terakhir selalu tercantum di bawah. Perubahan yang bersifat material akan kami umumkan melalui situs atau email. Dengan terus menggunakan layanan setelah perubahan berlaku, Anda dianggap menyetujui kebijakan yang diperbarui.",
    ],
  },
  {
    id: "kontak",
    title: "10. Hubungi Kami",
    body: [
      "Apabila Anda memiliki pertanyaan tentang kebijakan ini, ingin menggunakan hak atas data pribadi Anda, atau ingin meminta penghapusan data, silakan hubungi kami melalui email yogihermawan0721@gmail.com atau WhatsApp admin 0898-7678-564.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-ivory text-dark-brown">
      {/* Header */}
      <header className="border-b border-champagne/70 bg-ivory/85">
        <div className="editorial-container flex h-20 items-center justify-between">
          <BrandLogo href="/" />
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-dark-brown-light transition-colors hover:text-dark-brown"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Link>
        </div>
      </header>

      <main className="editorial-container max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-soft-gold-dark">
          Legal
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">
          Kebijakan Privasi
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-dark-brown-light sm:text-base">
          Terakhir diperbarui: 28 November 2026. Kebijakan ini menjelaskan data apa
          yang dikumpulkan Eternal Moments, bagaimana data tersebut digunakan dan
          dilindungi, serta hak Anda atas data pribadi Anda.
        </p>
        <FloralDivider className="mt-8" />

        <div className="mt-10 space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-medium text-dark-brown">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-dark-brown-light sm:text-base">
                {section.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-champagne bg-white/80 p-6 text-center shadow-card">
          <p className="font-display text-xl font-medium">Masih ada pertanyaan?</p>
          <p className="mt-2 text-sm leading-relaxed text-dark-brown-light">
            Hubungi kami melalui email{" "}
            <a
              href="mailto:yogihermawan0721@gmail.com"
              className="font-semibold text-soft-gold-dark hover:underline"
            >
              yogihermawan0721@gmail.com
            </a>{" "}
            atau WhatsApp{" "}
            <a
              href={buildAdminWhatsAppUrl(
                "Halo Admin Eternal Moments, saya ingin bertanya tentang Kebijakan Privasi."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-soft-gold-dark hover:underline"
            >
              {ADMIN_WHATSAPP_DISPLAY}
            </a>
            .
          </p>
          <Link href="/" className="btn-luxury mt-6 px-7 py-3 text-xs">
            Kembali ke Beranda
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-champagne/80 bg-ivory py-12">
        <div className="editorial-container flex flex-col items-center justify-between gap-6 sm:flex-row">
          <BrandLogo href="/" />
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-dark-brown-muted">
            <Link href="/privacy-policy" className="hover:text-dark-brown">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="hover:text-dark-brown">
              Syarat &amp; Ketentuan
            </Link>
            <Link href="/login" className="hover:text-dark-brown">
              Admin Login
            </Link>
          </div>
          <p className="text-xs text-dark-brown-muted">
            © {new Date().getFullYear()} Eternal Moments. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
