"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Globe,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useLanguage } from "@/components/LanguageContext";
import { BRAND_INFO, buildWhatsAppUrl } from "@/data/site-data";

const NAV_LINKS = [
  { href: "/", en: "Home", si: "මුල් පිටුව" },
  { href: "/services", en: "Services", si: "සේවාවන්" },
  { href: "/projects", en: "Projects", si: "ව්‍යාපෘති" },
  { href: "/estimator", en: "Cost Estimator", si: "මිල ගණනය" },
  { href: "/contact", en: "Contact", si: "සම්බන්ධ වන්න" },
];

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(href);
  };

  const whatsappQuickLink = buildWhatsAppUrl(
    "Hi Akuru Digital Lanka! I visited your website and would like to discuss a project."
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-obsidian-950/85 py-3 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group focus:outline-none"
          aria-label="Akuru Digital Lanka Home"
        >
          <BrandLogo showTagline={!scrolled} />
        </Link>

        {/* Desktop Nav Pill */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-obsidian-900/75 p-1.5 backdrop-blur-md lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-cyan-500/20 to-violet-500/25 text-white ring-1 ring-cyan-400/35"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {lang === "en" ? item.en : item.si}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Bilingual Switcher */}
          <button
            type="button"
            onClick={toggleLang}
            title="Switch between English and Sinhala"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-white"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-400" />
            <span>{lang === "en" ? "සිංහල" : "EN"}</span>
          </button>

          <a
            href={whatsappQuickLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:border-emerald-400/60 hover:bg-emerald-500/20"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{BRAND_INFO.phoneDisplay}</span>
          </a>

          <Link
            href="/contact"
            className="btn-primary-glow inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{lang === "en" ? "Start Project" : "ව්‍යාපෘතිය අරඹන්න"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-400" />
            {lang === "en" ? "සිං" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-obsidian-900/90 text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-obsidian-950/95 px-4 pb-6 pt-3 backdrop-blur-2xl lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-gradient-to-r from-cyan-500/20 to-violet-500/25 text-white ring-1 ring-cyan-400/35"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {lang === "en" ? item.en : item.si}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
            <a
              href={whatsappQuickLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-300"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp {BRAND_INFO.phoneDisplay}
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-primary-glow inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
