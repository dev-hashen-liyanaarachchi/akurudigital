"use client";

import React, { useState } from "react";
import { Check, Clock, MessageCircle, Sparkles } from "lucide-react";
import { PRICING_PACKAGES, buildWhatsAppUrl } from "@/data/site-data";

export function PricingSection() {
  const [audience, setAudience] = useState<"business" | "academic">("business");

  const packages = PRICING_PACKAGES.filter((pkg) => pkg.audience === audience);

  return (
    <section id="pricing" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-violet-300">
            Transparent Sri Lankan Pricing
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Packages Built for{" "}
            <span className="text-brand-gradient">Real Value</span>
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Transparent, straightforward LKR pricing with zero hidden fees.
            Every solution is engineered for speed, security, and full client
            ownership.
          </p>

          {/* Audience Switcher */}
          <div className="mt-8 inline-flex rounded-full border border-white/10 bg-obsidian-900/90 p-1.5">
            <button
              type="button"
              onClick={() => setAudience("business")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                audience === "business"
                  ? "bg-gradient-to-r from-cyan-500/30 to-violet-500/35 text-white ring-1 ring-cyan-400/45"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Business & Systems
            </button>
            <button
              type="button"
              onClick={() => setAudience("academic")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                audience === "academic"
                  ? "bg-gradient-to-r from-cyan-500/30 to-violet-500/35 text-white ring-1 ring-violet-400/45"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Academic & FYP Support
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 ${
                pkg.popular
                  ? "border border-cyan-400/50 bg-gradient-to-b from-obsidian-800/95 via-obsidian-900/95 to-obsidian-950 shadow-[0_24px_70px_-20px_rgba(0,212,255,0.28)] lg:-translate-y-2"
                  : "glass-panel glass-panel-hover"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
                    <Sparkles className="h-3 w-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-cyan-300">
                  {pkg.sinhalaTag}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                  {pkg.name}
                </h3>
                <p className="mt-2 text-sm text-slate-400">{pkg.description}</p>

                <div className="mt-6 border-y border-white/10 py-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-white">
                      {pkg.priceLkr}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {pkg.billingNote}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-[11px] font-medium text-cyan-200">
                    <Clock className="h-3.5 w-3.5 text-cyan-400" />
                    Delivery: {pkg.deliveryTime}
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href={buildWhatsAppUrl(pkg.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition ${
                    pkg.popular
                      ? "btn-primary-glow text-white"
                      : "border border-white/15 bg-white/5 text-white hover:border-cyan-400/50 hover:bg-cyan-500/15"
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  Get Started on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
