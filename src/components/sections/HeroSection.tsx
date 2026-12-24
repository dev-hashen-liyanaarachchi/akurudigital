"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { BRAND_INFO, HERO_STATS, buildWhatsAppUrl } from "@/data/site-data";

type PreviewTab = "websites" | "systems" | "mobile" | "academic";

const STUDIO_TABS: {
  id: PreviewTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  headline: string;
  endpoint: string;
  metrics: { label: string; value: string; accent: string }[];
  codeLines: string[];
  stack: string[];
}[] = [
  {
    id: "websites",
    label: "Websites",
    icon: Layers,
    badge: "Global Edge • High Speed",
    headline: "High-Conversion Business Websites",
    endpoint: "Web Experience Architecture",
    metrics: [
      { label: "Performance", value: "99/100", accent: "text-emerald-400" },
      { label: "Global CDN", value: "Edge Active", accent: "text-cyan-400" },
      { label: "Security", value: "SSL / WAF", accent: "text-violet-400" },
    ],
    codeLines: [
      "const webPlatform = buildSolution({",
      '  stack: "Next.js + React + TypeScript",',
      '  hosting: "Global Edge Network",',
      '  database: "Cloud PostgreSQL",',
      '  optimization: "SEO & Core Web Vitals",',
      "});",
    ],
    stack: ["Next.js", "Tailwind CSS", "SEO Ready", "Enterprise SSL"],
  },
  {
    id: "systems",
    label: "Systems / POS",
    icon: Cpu,
    badge: "Real-Time Cloud Sync",
    headline: "Multi-Branch Cloud POS & ERP",
    endpoint: "Business Operations Engine",
    metrics: [
      { label: "Sync Latency", value: "Sub-50ms", accent: "text-cyan-400" },
      { label: "Scalability", value: "Multi-Branch", accent: "text-emerald-400" },
      { label: "Reliability", value: "99.9% SLA", accent: "text-violet-400" },
    ],
    codeLines: [
      "await cloudSystem.recordTransaction({",
      "  branch: 'Central-HQ',",
      "  inventorySync: 'real-time',",
      "  invoiceFormat: 'Thermal & PDF',",
      "  accessControl: 'Role-Based Security',",
      "});",
    ],
    stack: ["Cloud Database", "Role Security", "PDF Billing", "Analytics"],
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    icon: Smartphone,
    badge: "Android & iOS Ready",
    headline: "Cross-Platform Mobile Applications",
    endpoint: "Mobile Engineering Suite",
    metrics: [
      { label: "Smooth UI", value: "60 FPS", accent: "text-emerald-400" },
      { label: "Notifications", value: "Real-Time", accent: "text-cyan-400" },
      { label: "Platforms", value: "iOS & Android", accent: "text-violet-400" },
    ],
    codeLines: [
      "const mobileApp = engineerMobile({",
      '  platforms: ["Android", "iOS"],',
      '  authentication: "Secure OTP & OAuth",',
      "  offlineSupport: true,",
      "  cloudSync: 'Real-Time Stream',",
      "});",
    ],
    stack: ["Flutter", "React Native", "Cloud Sync", "Push API"],
  },
  {
    id: "academic",
    label: "FYP & IT",
    icon: GraduationCap,
    badge: "End-to-End Mentoring",
    headline: "Final Year Project & IT Guidance",
    endpoint: "Academic Engineering Support",
    metrics: [
      { label: "Architecture", value: "Clean MVC", accent: "text-cyan-400" },
      { label: "Reports", value: "IEEE Format", accent: "text-violet-400" },
      { label: "Coaching", value: "1-on-1 Viva", accent: "text-emerald-400" },
    ],
    codeLines: [
      "const academicProject = {",
      '  scope: "Full-Stack Web, Mobile & AI",',
      '  deliverables: ["SRS", "ERD", "UML", "Code"],',
      '  mentoring: "English & Sinhala Support",',
      '  commitment: "On-Time Milestone Delivery",',
      "};",
    ],
    stack: ["Full-Stack", "Python AI", "Java", "IEEE Docs"],
  },
];

export function HeroSection() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<PreviewTab>("websites");

  const currentTab =
    STUDIO_TABS.find((tab) => tab.id === activeTab) ?? STUDIO_TABS[0];

  const whatsappUrl = buildWhatsAppUrl(
    "Hi Akuru Digital Lanka! I want to build a professional website / software system. Let's discuss!"
  );

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Background Architectural Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 h-[32rem] w-[32rem] rounded-full bg-violet-600/18 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span>{BRAND_INFO.motto}</span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="h-3 w-3 text-violet-400" />
                {BRAND_INFO.location}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.55rem] lg:leading-[1.08]"
            >
              {lang === "en" ? (
                <>
                  Smart Solutions.{" "}
                  <span className="text-brand-gradient block sm:inline">
                    Better Future.
                  </span>
                </>
              ) : (
                <>
                  ඔබේ ව්‍යාපාරයට{" "}
                  <span className="text-brand-gradient block">
                    නවීන Digital බලය.
                  </span>
                </>
              )}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {lang === "en" ? (
                <>
                  <strong className="text-white">Akuru Digital Lanka</strong>{" "}
                  engineers high-performance websites, bespoke business software
                  (POS, ERP & cloud portals), mobile applications, and
                  comprehensive IT project support designed to help organizations
                  and students succeed.
                </>
              ) : (
                <>
                  <strong className="text-white">Akuru Digital Lanka</strong> —
                  ව්‍යාපාරික වෙබ් අඩවි, POS/ERP මෘදුකාංග පද්ධති, Mobile Apps සහ
                  විශ්වවිද්‍යාල Final Year Projects & IT පැවරුම් සඳහා විශ්වාසවන්ත
                  තාක්ෂණික සහකරු.{" "}
                  <span className="text-cyan-300 font-semibold">
                    ඔබේ IT වැඩට අපේ සහය!
                  </span>
                </>
              )}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/estimator"
                className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
              >
                <Sparkles className="h-4 w-4" />
                {lang === "en" ? "Estimate Project Cost" : "මිල ගණනය කරන්න"}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-6 py-3.5 text-sm font-semibold text-emerald-200 backdrop-blur-md transition hover:border-emerald-400/70 hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>WhatsApp {BRAND_INFO.phoneDisplay}</span>
              </a>

              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10 hover:text-white"
              >
                {lang === "en" ? "View Portfolio" : "ව්‍යාපෘති බලන්න"}
              </Link>
            </motion.div>

            {/* Quick Trust Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                On-Time Delivery • නියමිත වේලාවට
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-violet-400" />
                Affordable LKR Pricing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cloud className="h-4 w-4 text-sky-400" />
                Cloudflare Global Edge
              </span>
            </motion.div>
          </div>

          {/* Right Interactive Engineering Studio Console */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="lg:col-span-6"
          >
            <div className="relative">
              {/* Outer Luminous Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-[28px] bg-gradient-to-br from-cyan-500/35 via-indigo-500/20 to-purple-600/35 blur-xl opacity-75"
              />

              <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-5">
                {/* Console Top Bar */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 inline-flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                      <Terminal className="h-3 w-3 text-cyan-400" />
                      Solution Architecture
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ENTERPRISE GRADE
                  </span>
                </div>

                {/* Interactive Mode Tabs */}
                <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-obsidian-950/75 p-1.5 sm:grid-cols-4">
                  {STUDIO_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
                          active
                            ? "bg-gradient-to-r from-cyan-500/25 to-violet-500/30 text-white ring-1 ring-cyan-400/45 shadow-sm"
                            : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Console Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-4 space-y-4"
                  >
                    {/* Header Banner */}
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-obsidian-950/60 px-4 py-3">
                      <div>
                        <p className="font-mono text-[11px] text-cyan-300">
                          {currentTab.endpoint}
                        </p>
                        <h2 className="mt-0.5 font-display text-base font-bold text-white">
                          {currentTab.headline}
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/15 px-2.5 py-1 text-[11px] font-medium text-violet-200 ring-1 ring-violet-400/30">
                        <Zap className="h-3 w-3 text-cyan-300" />
                        {currentTab.badge}
                      </span>
                    </div>

                    {/* Telemetry Metrics Grid */}
                    <div className="grid grid-cols-3 gap-2.5">
                      {currentTab.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                        >
                          <p className="text-[11px] text-slate-400">
                            {metric.label}
                          </p>
                          <p
                            className={`mt-1 font-display text-base font-bold sm:text-lg ${metric.accent}`}
                          >
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Code Architecture Window */}
                    <div className="rounded-2xl border border-cyan-500/15 bg-[#040817] p-4 font-mono text-xs leading-relaxed">
                      <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Code2 className="h-3.5 w-3.5 text-cyan-400" />
                          solution-spec.ts
                        </span>
                        <span className="inline-flex items-center gap-1 text-emerald-400">
                          <Database className="h-3 w-3" />
                          Cloud Architecture
                        </span>
                      </div>
                      <pre className="overflow-x-auto text-slate-200">
                        {currentTab.codeLines.map((line, idx) => (
                          <div key={idx} className="flex gap-3">
                            <span className="select-none text-slate-600">
                              0{idx + 1}
                            </span>
                            <span
                              className={
                                line.includes('"') || line.includes("'")
                                  ? "text-cyan-200"
                                  : "text-violet-200"
                              }
                            >
                              {line}
                            </span>
                          </div>
                        ))}
                      </pre>
                    </div>

                    {/* Bottom Stack Badges */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {currentTab.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                      >
                        Build this <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hero Bottom Stats Ribbon */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel rounded-2xl px-5 py-4 text-center sm:text-left"
            >
              <p className="font-display text-2xl font-bold text-brand-gradient sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
