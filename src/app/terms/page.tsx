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
  title: "Syarat & Ketentuan — Eternal Moments",
  description:
    "Syarat & Ketentuan Eternal Moments: aturan penggunaan layanan undangan pernikahan digital, paket, pembayaran, dan tanggung jawab pengguna.",
  alternates: {
    canonical: `${getSiteUrl()}/terms`,
  },
};

const SECTIONS: { id: string; title: string; body: string[] }[] = [
  {
    id: "pendahuluan",
    title: "1. Pendahuluan",
    body: [
      "Syarat & Ketentuan ini mengatur penggunaan layanan Eternal Moments (\"kami\"), platform undangan pernikahan digital yang memungkinkan pengguna membuat, mengelola, dan membagikan undangan pernikahan secara daring.",
      "Dengan membuat akun atau menggunakan layanan kami, Anda menyetujui seluruh ketentuan dalam dokumen ini. Apabila Anda tidak menyetujui ketentuan ini, mohon tidak menggunakan layanan kami.",
      "Pengelola layanan ini adalah Eternal Moments. Kami dapat memperbarui syarat ini dari waktu ke waktu; perubahan yang bersifat material akan kami umumkan melalui situs atau email.",
    ],
  },
  {
    id: "definisi-layanan",
    title: "2. Definisi Layanan",
    body: [
      "\"Layanan\" adalah platform undangan pernikahan digital Eternal Moments, termasuk situs web eternalmoments.web.id, dashboard pengguna, dan halaman undangan yang dibuat melalui platform kami.",
      "\"Pengguna\" adalah setiap orang yang membuat akun dan menggunakan layanan kami. \"Tamu\" adalah orang yang menerima dan membuka tautan undangan yang dibagikan oleh Pengguna.",
      "\"Paket\" adalah pilihan layanan berbayar yang kami sediakan: Paket Mempelai Mandiri, Paket VIP Terima Beres, dan Paket Partner Jasa / WO. Setiap paket memiliki masa aktif dan batasan kuota sebagaimana tercantum di halaman harga.",
    ],
  },
  {
    id: "akun-pendaftaran",
    title: "3. Akun & Pendaftaran",
    body: [
      "Untuk menggunakan layanan, Anda wajib membuat akun dengan alamat email yang valid dan informasi yang benar. Anda bertanggung jawab menjaga kerahasiaan kata sandi Anda dan seluruh aktivitas yang terjadi pada akun Anda.",
      "Coba gratis: setelah mendaftar, Anda dapat membuat 1 undangan sebagai draft untuk mencoba fitur dan tema yang tersedia. Publikasi undangan dan aktivasi tautan hanya berlaku setelah Anda mengaktifkan paket.",
      "Layanan ini ditujukan bagi pengguna dewasa (berusia 18 tahun ke atas). Kami berhak menonaktifkan akun yang dibuat dengan informasi palsu atau digunakan untuk tujuan yang melanggar hukum.",
    ],
  },
  {
    id: "paket-pembayaran",
    title: "4. Paket & Pembayaran",
    body: [
      "Pembayaran paket dilakukan secara manual melalui transfer bank, QRIS, e-wallet, atau Lynk.id. Kami belum menyediakan pembayaran otomatis (payment gateway) di dalam aplikasi — setelah membayar, Anda wajib mengonfirmasi pembayaran ke admin melalui WhatsApp, dan admin akan mengaktifkan paket di akun Anda.",
      "Masa aktif paket: Paket Mempelai Mandiri aktif 6 bulan sejak diaktifkan, Paket VIP Terima Beres aktif 12 bulan, dan Paket Partner Jasa / WO diperpanjang per bulan selama langganan aktif. Setelah masa aktif berakhir, undangan yang sudah dipublikasikan tidak lagi dapat diakses sampai paket diperpanjang.",
      "Tidak ada pengembalian dana (refund) otomatis. Apabila terjadi kendala pembayaran atau Anda merasa paket tidak sesuai, silakan hubungi admin melalui WhatsApp atau email — setiap pengaduan akan kami tinjau dan tangani secara manual.",
      "Harga paket dapat berubah sewaktu-waktu. Perubahan harga tidak memengaruhi paket yang sudah aktif; paket yang sudah dibayar tetap berlaku sesuai masa aktifnya.",
    ],
  },
  {
    id: "penggunaan-dilarang",
    title: "5. Penggunaan yang Dilarang",
    body: [
      "Anda dilarang menggunakan layanan untuk: menyebarkan konten yang melanggar hukum, mengandung ujaran kebencian, pornografi, penipuan, atau kekerasan; mengunggah konten yang melanggar hak cipta atau hak kekayaan intelektual pihak lain; mengirim spam atau menyalahgunakan fitur undangan dan RSVP; serta mencoba mengakses, merusak, atau mengganggu sistem dan data pengguna lain.",
      "Kami berhak menonaktifkan atau menghapus akun dan undangan yang melanggar ketentuan ini tanpa pemberitahuan terlebih dahulu apabila pelanggaran bersifat jelas dan merugikan pihak lain.",
    ],
  },
  {
    id: "konten-pengguna",
    title: "6. Konten Pengguna",
    body: [
      "Seluruh isi undangan yang Anda buat — termasuk nama, foto, jadwal acara, kisah cinta, dan galeri — adalah milik dan tanggung jawab Anda. Dengan mengunggah konten, Anda menyatakan bahwa Anda berhak menggunakan konten tersebut dan konten tersebut tidak melanggar hak pihak lain.",
      "Anda memberikan kami izin untuk menampilkan konten tersebut kepada tamu yang Anda undang, semata-mata untuk menjalankan layanan. Kami tidak mengklaim kepemilikan atas konten Anda dan tidak akan menggunakannya untuk keperluan lain tanpa persetujuan Anda.",
      "Apabila Anda mencantumkan data orang lain (misalnya nama tamu atau foto keluarga) di dalam undangan, Anda bertanggung jawab memastikan Anda berhak membagikan data tersebut.",
    ],
  },
  {
    id: "ketersediaan-layanan",
    title: "7. Ketersediaan Layanan",
    body: [
      "Kami berupaya menjaga layanan tetap tersedia dan berjalan dengan baik. Namun, layanan dapat mengalami gangguan sementara karena pemeliharaan, perbaikan, atau keadaan di luar kendali kami, termasuk gangguan pada penyedia hosting dan layanan pihak ketiga.",
      "Kami tidak menjamin layanan tersedia tanpa gangguan setiap saat. Pemeliharaan terjadwal akan kami usahakan dilakukan pada waktu yang seminimal mungkin mengganggu pengguna.",
    ],
  },
  {
    id: "pembatasan-tanggung-jawab",
    title: "8. Pembatasan Tanggung Jawab",
    body: [
      "Layanan disediakan \"sebagaimana adanya\". Kami tidak bertanggung jawab atas kerugian yang timbul dari: isi undangan yang Anda buat atau bagikan; kesalahan data yang Anda masukkan; gangguan layanan di luar kendali kami; maupun tindakan tamu atau pihak ketiga terhadap undangan Anda.",
      "Tanggung jawab kami, apabila ada, terbatas pada nilai paket yang Anda bayarkan untuk periode layanan yang bersangkutan.",
    ],
  },
  {
    id: "perubahan-syarat",
    title: "9. Perubahan Syarat",
    body: [
      "Kami dapat memperbarui Syarat & Ketentuan ini dari waktu ke waktu, misalnya ketika ada fitur baru, perubahan paket, atau perubahan regulasi. Tanggal pembaruan terakhir selalu tercantum di bawah.",
      "Perubahan yang bersifat material akan kami umumkan melalui situs atau email. Dengan terus menggunakan layanan setelah perubahan berlaku, Anda dianggap menyetujui syarat yang diperbarui.",
    ],
  },
  {
    id: "kontak",
    title: "10. Hubungi Kami",
    body: [
      "Apabila Anda memiliki pertanyaan tentang syarat ini, paket, atau layanan kami, silakan hubungi kami melalui email yogihermawan0721@gmail.com atau WhatsApp admin 0898-7678-564.",
    ],
  },
];

export default function TermsPage() {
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
          Syarat &amp; Ketentuan
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-dark-brown-light sm:text-base">
          Terakhir diperbarui: 28 November 2026. Syarat ini menjelaskan aturan
          penggunaan layanan Eternal Moments, paket, pembayaran, serta hak dan
          kewajiban Anda sebagai pengguna.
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
                "Halo Admin Eternal Moments, saya ingin bertanya tentang Syarat & Ketentuan."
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
