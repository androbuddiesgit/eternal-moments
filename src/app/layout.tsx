import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Eternal Moments — Premium Digital Wedding Invitation Platform",
    template: "%s | Eternal Moments",
  },
  description:
    "Platform undangan pernikahan digital bergaya Luxury Editorial. Kelola tamu personal, QR Code, RSVP real-time, ucapan, amplop digital, dan template eksklusif dalam satu dashboard.",
  keywords: [
    "undangan digital",
    "undangan pernikahan digital",
    "luxury wedding invitation",
    "digital wedding platform",
    "RSVP pernikahan",
    "Eternal Moments",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Eternal Moments",
    title: "Eternal Moments — Premium Digital Wedding Invitation Platform",
    description:
      "Ciptakan undangan pernikahan digital berkelas editorial dengan manajemen tamu, RSVP real-time, QR Code, dan 3 tema mewah siap pakai.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eternal Moments — Premium Digital Wedding Invitation Platform",
    description:
      "Platform undangan pernikahan digital premium dengan konsep Luxury Editorial Wedding.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F5EF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-ivory font-sans text-dark-brown antialiased">
        {children}
      </body>
    </html>
  );
}
