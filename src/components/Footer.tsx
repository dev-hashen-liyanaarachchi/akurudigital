import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Cloud,
  Database,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND_INFO, buildWhatsAppUrl } from "@/data/site-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-obsidian-950 pt-20 pb-10 overflow-hidden">
      {/* Ambient Footer Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-purple-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo showTagline />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Your trusted Sri Lankan technology partner for custom software
              systems, Next.js web applications, mobile apps, and university IT
              project guidance.{" "}
              <span className="text-cyan-300">{BRAND_INFO.sinhalaTagline}</span>
            </p>

            {/* Trust & Performance Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
                <Cloud className="h-3.5 w-3.5" />
                Global Edge Performance
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200">
                <Database className="h-3.5 w-3.5" />
                Enterprise Cloud Security
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <Link href="/" className="transition hover:text-cyan-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-cyan-300">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition hover:text-cyan-300">
                  Portfolio & Systems
                </Link>
              </li>
              <li>
                <Link href="/estimator" className="transition hover:text-cyan-300">
                  Cost Estimator
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-cyan-300">
                  Contact & Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Capabilities */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Core Solutions
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>Website Design & Development</li>
              <li>POS, ERP & Business Systems</li>
              <li>Android & iOS Mobile Apps</li>
              <li>Database & Supabase Cloud</li>
              <li>Final Year Project (FYP) Support</li>
              <li>IT Assignments & Documentation</li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <a
                  href={`tel:${BRAND_INFO.phoneIntl.replace(/\s+/g, "")}`}
                  className="hover:text-cyan-300 transition"
                >
                  {BRAND_INFO.phoneDisplay} / {BRAND_INFO.phoneIntl}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-cyan-300 transition"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>{BRAND_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                <span className="text-slate-400">{BRAND_INFO.hours}</span>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl(
                "Hi Akuru Digital Lanka! I'd like to start a conversation about a project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp Now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} <span className="text-slate-300 font-medium">{BRAND_INFO.name}</span>. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wider text-slate-400">
            {BRAND_INFO.motto} • {BRAND_INFO.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
