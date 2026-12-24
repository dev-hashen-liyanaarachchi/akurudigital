import type { Metadata } from "next";
import React from "react";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BRAND_INFO } from "@/data/site-data";

export const metadata: Metadata = {
  title: {
    default: `${BRAND_INFO.name} | Smart Solutions. Better Future.`,
    template: `%s | ${BRAND_INFO.name}`,
  },
  icons: {
    icon: "/favicon.svg",
  },
  description:
    "Akuru Digital Lanka (Gampaha, Sri Lanka) — Custom Software Systems, Next.js Web Development, Mobile Apps, Supabase Databases, Cloudflare Hosting & IT Final Year Project Support.",
  keywords: [
    "Akuru Digital Lanka",
    "Web Development Sri Lanka",
    "Software Company Gampaha",
    "POS System Sri Lanka",
    "Next.js Developers Sri Lanka",
    "Final Year Project Support Sri Lanka",
    "IT Assignment Help Sri Lanka",
    "Cloudflare Hosting Sri Lanka",
  ],
  openGraph: {
    title: `${BRAND_INFO.name} — ${BRAND_INFO.tagline}`,
    description:
      "Innovate • Develop • Grow. Custom software systems, high-performance websites, mobile applications & academic IT support.",
    type: "website",
    locale: "en_LK",
    siteName: BRAND_INFO.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-obsidian-950 text-slate-100 antialiased selection:bg-cyan-400/30 selection:text-white">
        <LanguageProvider>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
