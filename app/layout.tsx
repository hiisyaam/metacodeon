import type { Metadata } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const alamatUtama = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(alamatUtama),
  title: "Metacodeon | Latihan Interaktif Struktur Data & Java",
  description:
    "Belajar struktur data dan ngoding Java langkah demi langkah lewat visualisasi pointer, studi kasus nyata, pseudocode, dan pengujian kode otomatis.",
};

export default function TataLetakUtama({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#164435] font-sans text-[#11241E] antialiased selection:bg-[#F6D34B] selection:text-[#11241E]">
        {children}
      </body>
    </html>
  );
}
