import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
    "Belajar struktur data dan ngoding Java langkah demi langkah lewat visualisasi pointer, studi kasus nyata, pseudocode, bank 40 soal, dan pengujian kode otomatis.",
};

const skripAntiKilatTema = `(function(){try{var d=document.documentElement,ls=window.localStorage;if(!ls)return;var t=ls.getItem('tg:theme');if(t==='dark')d.setAttribute('data-tg-theme','dark');var s=ls.getItem('tg:scheme');if(s)d.setAttribute('data-tg-scheme',s);var den=ls.getItem('tg:density');if(den==='compact')d.setAttribute('data-tg-density','compact');var isl=ls.getItem('tg:island');if(isl==='rail')d.setAttribute('data-tg-island','rail');}catch(e){}})();`;

export default function TataLetakUtama({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-tg-scheme="green"
      suppressHydrationWarning
      className={`${bricolageGrotesque.variable} ${figtree.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: skripAntiKilatTema }} />
      </head>
      <body className="min-h-screen bg-[var(--tg-bg)] font-sans text-[var(--tg-on-bg)] antialiased selection:bg-[var(--tg-accent)] selection:text-[#12241E]">
        {children}
      </body>
    </html>
  );
}
