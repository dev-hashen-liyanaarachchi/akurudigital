"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Calculator,
  Check,
  Clock,
  Cloud,
  Database,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { BRAND_INFO, buildWhatsAppUrl } from "@/data/site-data";

const PROJECT_TYPES = [
  {
    id: "website",
    label: "Business Website",
    subtitle: "Corporate / Landing / Portfolio",
    baseMin: 35000,
    baseMax: 55000,
    baseWeeks: 2,
  },
  {
    id: "ecommerce",
    label: "E-Commerce Store",
    subtitle: "Products, Cart, COD & Orders",
    baseMin: 65000,
    baseMax: 95000,
    baseWeeks: 3,
  },
  {
    id: "system",
    label: "Custom Software / POS",
    subtitle: "POS, ERP, Clinic, Inventory",
    baseMin: 85000,
    baseMax: 145000,
    baseWeeks: 4,
  },
  {
    id: "mobile",
    label: "Mobile Application",
    subtitle: "Android & iOS Cross-Platform",
    baseMin: 95000,
    baseMax: 165000,
    baseWeeks: 5,
  },
  {
    id: "fyp",
    label: "Final Year Project (FYP)",
    subtitle: "Full-Stack + AI/IoT + Viva",
    baseMin: 30000,
    baseMax: 55000,
    baseWeeks: 3,
  },
] as const;

const SCALE_LEVELS = [
  { id: "essential", label: "Essential", multiplier: 1, extraWeeks: 0 },
  { id: "growth", label: "Growth Pro", multiplier: 1.35, extraWeeks: 1 },
  { id: "enterprise", label: "Enterprise / Advanced", multiplier: 1.75, extraWeeks: 2 },
] as const;

const ADDONS = [
  { id: "supabase", label: "Cloud Database & Authentication", cost: 15000, weeks: 0.5 },
  { id: "admin", label: "Custom Admin Dashboard / CMS", cost: 18000, weeks: 1 },
  { id: "payment", label: "PayHere / Card Payment Gateway", cost: 14000, weeks: 0.5 },
  { id: "whatsapp", label: "WhatsApp & Email Automation", cost: 9000, weeks: 0.5 },
  { id: "docs", label: "SRS, UML & Technical Docs", cost: 12000, weeks: 0.5 },
  { id: "seo", label: "Advanced SEO & Global Hosting", cost: 8000, weeks: 0 },
] as const;

function formatLkr(amount: number): string {
  return `Rs. ${Math.round(amount / 1000) * 1000}`.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );
}

export function ProjectEstimator() {
  const [selectedType, setSelectedType] = useState<string>("website");
  const [selectedScale, setSelectedScale] = useState<string>("growth");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    "supabase",
    "seo",
  ]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(() => {
    const typeObj =
      PROJECT_TYPES.find((t) => t.id === selectedType) ?? PROJECT_TYPES[0];
    const scaleObj =
      SCALE_LEVELS.find((s) => s.id === selectedScale) ?? SCALE_LEVELS[0];

    const addonsCost = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
      (sum, item) => sum + item.cost,
      0
    );
    const addonsWeeks = ADDONS.filter((a) =>
      selectedAddons.includes(a.id)
    ).reduce((sum, item) => sum + item.weeks, 0);

    const minTotal = typeObj.baseMin * scaleObj.multiplier + addonsCost;
    const maxTotal = typeObj.baseMax * scaleObj.multiplier + addonsCost;
    const minWeeks = Math.max(1, Math.round(typeObj.baseWeeks + scaleObj.extraWeeks));
    const maxWeeks = Math.max(
      minWeeks + 1,
      Math.ceil(typeObj.baseWeeks + scaleObj.extraWeeks + addonsWeeks + 1)
    );

    const addonLabels = ADDONS.filter((a) => selectedAddons.includes(a.id)).map(
      (a) => a.label
    );

    const whatsappMessage = [
      "Hi Akuru Digital Lanka! I built a project blueprint on your website:",
      `• Project Type: ${typeObj.label}`,
      `• Scale: ${scaleObj.label}`,
      `• Add-ons: ${addonLabels.length ? addonLabels.join(", ") : "Standard"}`,
      `• Estimated Range: ${formatLkr(minTotal)} – ${formatLkr(maxTotal)}`,
      `• Timeline: ${minWeeks} – ${maxWeeks} Weeks`,
      "",
      "Can we discuss exact requirements?",
    ].join("\n");

    return {
      typeLabel: typeObj.label,
      scaleLabel: scaleObj.label,
      addonLabels,
      minTotal,
      maxTotal,
      minWeeks,
      maxWeeks,
      whatsappUrl: buildWhatsAppUrl(whatsappMessage),
    };
  }, [selectedType, selectedScale, selectedAddons]);

  return (
    <section id="estimator" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-cyan-300">
            <Calculator className="h-3.5 w-3.5" />
            Interactive Blueprint Estimator
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Instant <span className="text-brand-gradient">Project Estimate</span>{" "}
            in LKR
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Configure your ideal website, software system, or FYP below to get an
            instant transparent range—then send the blueprint directly to our
            engineers on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Configurator Left */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Project Type */}
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-white">
                1. What are we building?
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PROJECT_TYPES.map((type) => {
                  const active = selectedType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type.id)}
                      className={`rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? "border-cyan-400/60 bg-gradient-to-br from-cyan-500/15 to-violet-500/15 ring-1 ring-cyan-400/35"
                          : "border-white/10 bg-obsidian-950/60 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-bold text-white">
                          {type.label}
                        </span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            active
                              ? "border-cyan-400 bg-cyan-400 text-obsidian-950"
                              : "border-white/20"
                          }`}
                        >
                          {active && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        {type.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Complexity Scale */}
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-white">
                2. Choose project scale
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {SCALE_LEVELS.map((scale) => {
                  const active = selectedScale === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setSelectedScale(scale.id)}
                      className={`rounded-2xl border px-4 py-3.5 text-center text-sm font-semibold transition ${
                        active
                          ? "border-violet-400/60 bg-violet-500/20 text-white ring-1 ring-violet-400/35"
                          : "border-white/10 bg-obsidian-950/60 text-slate-300 hover:border-white/25"
                      }`}
                    >
                      {scale.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Add-ons */}
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-white">
                3. Power modules & integrations
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition ${
                        active
                          ? "border-cyan-400/50 bg-cyan-500/12 text-white"
                          : "border-white/10 bg-obsidian-950/60 text-slate-300 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            active
                              ? "border-cyan-400 bg-cyan-400 text-obsidian-950"
                              : "border-white/25"
                          }`}
                        >
                          {active && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        <span className="text-xs font-medium">{addon.label}</span>
                      </div>
                      <span className="font-mono text-[11px] text-cyan-300">
                        +{(addon.cost / 1000).toFixed(0)}k
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Estimate Summary Right */}
          <div className="lg:col-span-5">
            <div className="glass-panel sticky top-28 overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-cyan-500/20 blur-3xl"
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300 ring-1 ring-cyan-400/30">
                    <Sparkles className="h-3.5 w-3.5" />
                    PROJECT ESTIMATE
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    LKR • Sri Lanka
                  </span>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-obsidian-950/80 p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Estimated Investment Range
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-brand-gradient sm:text-4xl">
                    {formatLkr(calculation.minTotal)} –{" "}
                    {formatLkr(calculation.maxTotal)}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-300">
                    <Clock className="h-4 w-4 text-cyan-400" />
                    <span>
                      Estimated Delivery:{" "}
                      <strong className="text-white">
                        {calculation.minWeeks} – {calculation.maxWeeks} Weeks
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Selected Blueprint Recap */}
                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400">Solution</span>
                    <span className="font-semibold text-white">
                      {calculation.typeLabel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400">Scale Tier</span>
                    <span className="font-semibold text-white">
                      {calculation.scaleLabel}
                    </span>
                  </div>
                  <div className="border-b border-white/10 pb-3">
                    <span className="text-slate-400">Included Modules</span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {calculation.addonLabels.length > 0 ? (
                        calculation.addonLabels.map((item) => (
                          <span
                            key={item}
                            className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-cyan-200 ring-1 ring-white/10"
                          >
                            {item}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-500">
                          Core standard build
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Included Infrastructure Standards */}
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-200">
                    <Cloud className="h-3.5 w-3.5" /> High-Speed Global Hosting
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-200">
                    <Database className="h-3.5 w-3.5" /> Secure Cloud Database
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-7 space-y-3">
                  <a
                    href={calculation.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Blueprint via WhatsApp ({BRAND_INFO.phoneDisplay})
                  </a>

                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10 hover:text-white"
                  >
                    <Send className="h-4 w-4 text-cyan-400" />
                    Request Formal Written Quote
                  </Link>
                </div>

                <p className="mt-4 text-center text-[11px] text-slate-500">
                  * Final quote is confirmed after a free 15-minute scope review.
                  Flexible milestone installments available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
