"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Globe,
  GraduationCap,
  HeartHandshake,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { BRAND_INFO, HERO_STATS, buildWhatsAppUrl } from "@/data/site-data";

type SolutionTab = "websites" | "systems" | "mobile" | "academic";

const CLIENT_SOLUTIONS: {
  id: SolutionTab;
  labelEn: string;
  labelSi: string;
  icon: React.ComponentType<{ className?: string }>;
  titleEn: string;
  titleSi: string;
  badge: string;
  accentGradient: string;
  highlights: { title: string; subtitleSi: string }[];
  quickStats: { label: string; value: string; color: string }[];
  priceLabel: string;
  deliveryLabel: string;
  whatsappText: string;
}[] = [
  {
    id: "websites",
    labelEn: "Websites",
    labelSi: "වෙබ් අඩවි",
    icon: Globe,
    titleEn: "Grow Your Business Online",
    titleSi: "ඔබේ ව්‍යාපාරයට ආකර්ෂණීය වෙබ් අඩවියක්",
    badge: "Most Popular",
    accentGradient: "from-cyan-400 to-blue-500",
    quickStats: [
      { label: "Mobile Friendly", value: "100%", color: "text-cyan-400" },
      { label: "Loading Speed", value: "Ultra Fast", color: "text-emerald-400" },
      { label: "Google Ready", value: "SEO Built-In", color: "text-violet-400" },
    ],
    highlights: [
      {
        title: "Modern, Professional Brand Identity",
        subtitleSi: "ඔබේ ව්‍යාපාරයට පාරිභෝගික විශ්වාසය දිනාගන්නා පෙනුමක්",
      },
      {
        title: "Direct WhatsApp Orders & Customer Leads",
        subtitleSi: "පාරිභෝගිකයින්ට කෙලින්ම WhatsApp හරහා ඇණවුම් කිරීමට",
      },
      {
        title: "Corporate, Shop, Hotel & E-Commerce Sites",
        subtitleSi: "ව්‍යාපාර, කඩසාප්පු, හෝටල් සහ Online Stores සඳහා",
      },
    ],
    priceLabel: "From Rs. 35,000",
    deliveryLabel: "7 – 14 Days",
    whatsappText:
      "Hi Akuru Digital Lanka! I want to build a professional website for my business. Can we discuss?",
  },
  {
    id: "systems",
    labelEn: "Systems",
    labelSi: "පද්ධති",
    icon: LayoutDashboard,
    titleEn: "Simplify Your Business Operations",
    titleSi: "POS, බිල්පත් සහ ව්‍යාපාර කළමනාකරණ පද්ධති",
    badge: "Business Growth",
    accentGradient: "from-emerald-400 to-cyan-500",
    quickStats: [
      { label: "Billing & POS", value: "Instant", color: "text-emerald-400" },
      { label: "Stock Control", value: "Real-Time", color: "text-cyan-400" },
      { label: "Profit Reports", value: "1-Click PDF", color: "text-violet-400" },
    ],
    highlights: [
      {
        title: "POS, Inventory, Clinic & Booking Systems",
        subtitleSi: "වෙළඳසැල්, ෆාමසි, හාඩ්වෙයාර්, ක්ලිනික් සහ ආයතන සඳහා",
      },
      {
        title: "Monitor Sales & Profit From Anywhere",
        subtitleSi: "ඔබේ Phone එකෙන් හෝ Laptop එකෙන් ඕනෑම තැනක සිට බලන්න",
      },
      {
        title: "No More Manual Book Errors",
        subtitleSi: "පොත්පත් වෙනුවට පහසු, වේගවත් සහ ආරක්ෂිත පද්ධතියක්",
      },
    ],
    priceLabel: "From Rs. 75,000",
    deliveryLabel: "2 – 5 Weeks",
    whatsappText:
      "Hi Akuru Digital Lanka! I need a custom business software / POS management system. Let's discuss!",
  },
  {
    id: "mobile",
    labelEn: "Mobile Apps",
    labelSi: "Mobile Apps",
    icon: Smartphone,
    titleEn: "Put Your Brand in Every Pocket",
    titleSi: "Android සහ iOS ජංගම යෙදුම් නිර්මාණය",
    badge: "Android + iOS",
    accentGradient: "from-violet-400 to-fuchsia-500",
    quickStats: [
      { label: "Platforms", value: "Android & iOS", color: "text-violet-400" },
      { label: "Experience", value: "Smooth UI", color: "text-cyan-400" },
      { label: "Alerts", value: "Push Ready", color: "text-emerald-400" },
    ],
    highlights: [
      {
        title: "Customer Ordering, Delivery & Booking Apps",
        subtitleSi: "පාරිභෝගිකයින්ට පහසුවෙන් ඇණවුම් හා වෙන්කරවා ගැනීමට",
      },
      {
        title: "Instant Offers & Order Status Notifications",
        subtitleSi: "අලුත් offers සහ updates කෙලින්ම Phone එකටම යවන්න",
      },
      {
        title: "Play Store & App Store Launch Support",
        subtitleSi: "App එක සම්පූර්ණයෙන්ම Publish කර දීම දක්වාම සහාය",
      },
    ],
    priceLabel: "From Rs. 95,000",
    deliveryLabel: "3 – 6 Weeks",
    whatsappText:
      "Hi Akuru Digital Lanka! I'd like to discuss building a mobile app (Android / iOS).",
  },
  {
    id: "academic",
    labelEn: "IT & FYP",
    labelSi: "IT / FYP",
    icon: GraduationCap,
    titleEn: "Your IT Project, Our Expert Support",
    titleSi: "IT පැවරුම් සහ Final Year Projects සඳහා පූර්ණ සහාය",
    badge: "Student Friendly",
    accentGradient: "from-sky-400 to-purple-500",
    quickStats: [
      { label: "Deadlines", value: "On-Time", color: "text-emerald-400" },
      { label: "Documents", value: "SRS & UML", color: "text-cyan-400" },
      { label: "Viva Prep", value: "1-on-1 Help", color: "text-violet-400" },
    ],
    highlights: [
      {
        title: "Final Year Projects & Coding Assignments",
        subtitleSi: "විශ්වවිද්‍යාල සහ ආයතනවල සියලුම IT ව්‍යාපෘති සඳහා",
      },
      {
        title: "Complete Reports, Diagrams & Documentation",
        subtitleSi: "වාර්තා, ER/UML රූපසටහන් සහ Presentation සූදානම් කිරීම",
      },
      {
        title: "Clear Sinhala & English Viva Guidance",
        subtitleSi: "සරලව තේරුම් ගෙන විශ්වාසයෙන් ඉදිරිපත් කිරීමට මඟපෙන්වීම",
      },
    ],
    priceLabel: "From Rs. 5,000",
    deliveryLabel: "Flexible Timeline",
    whatsappText:
      "Hi Akuru Digital Lanka! I need help with my IT assignment / Final Year Project.",
  },
];

export function HeroSection() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<SolutionTab>("websites");

  const current =
    CLIENT_SOLUTIONS.find((tab) => tab.id === activeTab) ?? CLIENT_SOLUTIONS[0];

  const whatsappUrl = buildWhatsAppUrl(
    "Hi Akuru Digital Lanka! I visited your website and want to discuss a website / software project."
  );

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Background Atmospheric Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_55%,transparent_100%)]"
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

            {/* Warm Bilingual Companion Line */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-3 text-sm font-semibold text-cyan-300 sm:text-base"
            >
              {lang === "en"
                ? "Your IT Work, Our Support! • ඔබේ ව්‍යාපාරයට සහ IT වැඩට විශ්වාසවන්ත සහය!"
                : "Smart Solutions. Better Future. • ඔබේ IT වැඩට අපේ සහය!"}
            </motion.p>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {lang === "en" ? (
                <>
                  Whether you need a customer-attracting business website, an
                  easy-to-use POS &amp; management system, a mobile app, or
                  university IT project support —{" "}
                  <strong className="text-white">Akuru Digital Lanka</strong>{" "}
                  turns your ideas into real, reliable digital solutions.
                </>
              ) : (
                <>
                  ඔබේ ව්‍යාපාරය දියුණු කරන නවීන වෙබ් අඩවි, POS සහ ව්‍යාපාර
                  කළමනාකරණ පද්ධති, Mobile Apps මෙන්ම විශ්වවිද්‍යාල IT පැවරුම් සහ
                  Final Year Projects දක්වා සියලුම සේවාවන් එකම තැනකින් —{" "}
                  <strong className="text-white">Akuru Digital Lanka</strong>.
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
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {lang === "en"
                    ? `WhatsApp Us • ${BRAND_INFO.phoneDisplay}`
                    : `දැන්ම WhatsApp කරන්න • ${BRAND_INFO.phoneDisplay}`}
                </span>
              </a>

              <Link
                href="/estimator"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-5 py-3.5 text-sm font-semibold text-cyan-200 backdrop-blur-md transition hover:border-cyan-400/70 hover:bg-cyan-500/20 hover:text-white"
              >
                <Sparkles className="h-4 w-4 text-cyan-400" />
                {lang === "en" ? "Estimate Cost (LKR)" : "මිල ගණනය කරන්න"}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-slate-200 transition hover:border-violet-400/45 hover:bg-white/10 hover:text-white"
              >
                {lang === "en" ? "Our Live Work" : "අපේ ව්‍යාපෘති"}
              </Link>
            </motion.div>

            {/* Customer-Friendly Trust Highlights (English + Sinhala) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-300"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                On-Time Service • නියමිත වේලාවට
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-violet-400" />
                Affordable Prices • සාධාරණ මිල
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HeartHandshake className="h-4 w-4 text-emerald-400" />
                Friendly Support • සුහදශීලී සහය
              </span>
            </motion.div>
          </div>

          {/* Right Interactive Customer-Friendly Bilingual Solution Explorer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="lg:col-span-6"
          >
            <div className="relative">
              {/* Ambient Outer Luminous Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-br from-cyan-500/35 via-indigo-500/20 to-purple-600/35 blur-xl opacity-80"
              />

              <div className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-6">
                {/* Top Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      What Can We Build For You?
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      ඔබට අවශ්‍ය සේවාව තෝරා විස්තර බලන්න
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    Online Now
                  </span>
                </div>

                {/* 4 Simple Non-Technical Service Selector Tabs */}
                <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-obsidian-950/80 p-1.5 sm:grid-cols-4">
                  {CLIENT_SOLUTIONS.map((tab) => {
                    const Icon = tab.icon;
                    const active = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-center transition-all ${
                          active
                            ? "bg-gradient-to-br from-cyan-500/25 to-violet-500/30 text-white ring-1 ring-cyan-400/45 shadow-sm"
                            : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="text-[11px] font-semibold leading-tight">
                          {lang === "en" ? tab.labelEn : tab.labelSi}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Bilingual Solution Details */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5 space-y-4"
                  >
                    {/* Bilingual Headline Banner */}
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian-950/75 p-4">
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${current.accentGradient} opacity-20 blur-2xl`}
                      />
                      <div className="relative flex items-start justify-between gap-3">
                        <div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300 ring-1 ring-white/10">
                            <TrendingUp className="h-3 w-3" />
                            {current.badge}
                          </span>
                          <h2 className="mt-2 font-display text-lg font-bold text-white sm:text-xl">
                            {current.titleEn}
                          </h2>
                          <p className="mt-0.5 text-xs font-medium text-cyan-200/90 sm:text-sm">
                            {current.titleSi}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 3 Easy-to-Understand Outcome Chips */}
                    <div className="grid grid-cols-3 gap-2.5">
                      {current.quickStats.map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center"
                        >
                          <p
                            className={`font-display text-sm font-bold sm:text-base ${stat.color}`}
                          >
                            {stat.value}
                          </p>
                          <p className="mt-0.5 text-[10px] text-slate-400 sm:text-[11px]">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Bilingual Benefits Checklist (Zero Code!) */}
                    <div className="space-y-2.5 rounded-2xl border border-white/10 bg-obsidian-950/60 p-4">
                      {current.highlights.map((item) => (
                        <div
                          key={item.title}
                          className="flex items-start gap-2.5"
                        >
                          <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <div>
                            <p className="text-xs font-semibold text-white sm:text-sm">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {item.subtitleSi}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Pricing + Instant WhatsApp Action */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-slate-400">
                            Packages
                          </p>
                          <p className="font-display text-sm font-bold text-white">
                            {current.priceLabel}
                          </p>
                        </div>
                        <span className="h-7 w-px bg-white/10" />
                        <div className="flex items-center gap-1.5 text-xs text-slate-300">
                          <Clock className="h-3.5 w-3.5 text-violet-400" />
                          <span>{current.deliveryLabel}</span>
                        </div>
                      </div>

                      <a
                        href={buildWhatsAppUrl(current.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25 hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                        Discuss on WhatsApp
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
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
