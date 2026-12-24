"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileText,
  Globe,
  GraduationCap,
  MessageCircle,
  Smartphone,
} from "lucide-react";
import { SERVICES_DATA, buildWhatsAppUrl } from "@/data/site-data";
import type { ServiceCategory, ServiceItem } from "@/types/database";

const ICON_MAP: Record<
  ServiceItem["icon"],
  React.ComponentType<{ className?: string }>
> = {
  Globe,
  Cpu,
  Smartphone,
  Database,
  Code2,
  GraduationCap,
  FileText,
  Cloud,
};

interface ServicesSectionProps {
  compact?: boolean;
}

export function ServicesSection({ compact = false }: ServicesSectionProps) {
  const [filter, setFilter] = useState<"all" | ServiceCategory>("all");

  const filteredServices = SERVICES_DATA.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  const visibleServices = compact
    ? filteredServices.slice(0, 6)
    : filteredServices;

  return (
    <section id="services" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-cyan-300">
              What We Engineer
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Full-Spectrum{" "}
              <span className="text-brand-gradient">Digital Solutions</span>
            </h2>
            <p className="mt-3 text-base text-slate-400">
              From revenue-driving business websites and cloud POS/ERP systems to
              university IT assignments and Final Year Project mentoring.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex w-fit rounded-full border border-white/10 bg-obsidian-900/80 p-1.5">
            {(
              [
                { id: "all", label: "All Solutions" },
                { id: "business", label: "Business & Systems" },
                { id: "academic", label: "Academic & FYP" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  filter === tab.id
                    ? "bg-gradient-to-r from-cyan-500/25 to-violet-500/30 text-white ring-1 ring-cyan-400/40"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const Icon = ICON_MAP[service.icon];
            const isAcademic = service.category === "academic";
            const waUrl = buildWhatsAppUrl(
              `Hi Akuru Digital Lanka! I would like to inquire about "${service.title}".`
            );

            return (
              <article
                key={service.id}
                className="glass-panel glass-panel-hover group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6"
              >
                {/* Top Corner Accent */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-3xl transition-opacity duration-300 opacity-30 group-hover:opacity-65 ${
                    isAcademic ? "bg-purple-500" : "bg-cyan-400"
                  }`}
                />

                <div>
                  {/* Icon + Category Pill */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${
                        isAcademic
                          ? "bg-violet-500/15 text-violet-300 ring-violet-400/35"
                          : "bg-cyan-500/15 text-cyan-300 ring-cyan-400/35"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        isAcademic
                          ? "border border-violet-400/30 bg-violet-500/10 text-violet-200"
                          : "border border-cyan-400/30 bg-cyan-500/10 text-cyan-200"
                      }`}
                    >
                      {isAcademic ? "Academic IT" : "Business Tech"}
                    </span>
                  </div>

                  {/* Title & Sinhala Subtitle */}
                  <h3 className="mt-5 font-display text-xl font-bold text-white group-hover:text-cyan-200 transition">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-cyan-300/85">
                    {service.sinhalaSubtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {service.shortDescription}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2">
                    {service.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs text-slate-300"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer */}
                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="text-slate-500">Starting from</span>
                      <p className="font-display text-base font-bold text-white">
                        {service.startingPriceLkr}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-500">Delivery</span>
                      <p className="font-mono text-xs font-medium text-slate-300">
                        {service.deliveryEstimate}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {service.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Inquire
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All CTA when compact */}
        {compact && (
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/45 hover:bg-cyan-500/10"
            >
              Explore All 8 Services & Tech Specifications
              <ArrowUpRight className="h-4 w-4 text-cyan-400" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
