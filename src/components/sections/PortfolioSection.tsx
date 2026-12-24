"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS_DATA, buildWhatsAppUrl } from "@/data/site-data";
import type { ProjectCategory, ProjectItem } from "@/types/database";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Web & E-Commerce",
  "Enterprise Systems",
  "Automation",
];

interface PortfolioSectionProps {
  limit?: number;
}

export function PortfolioSection({ limit }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered = PROJECTS_DATA.filter((project) =>
    selectedCategory === "All" ? true : project.category === selectedCategory
  );

  const items = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-violet-300">
              <Layers className="h-3.5 w-3.5" />
              Featured Case Studies
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Systems & Websites Built to{" "}
              <span className="text-brand-gradient">Perform</span>
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Click any project below to inspect the engineering challenge,
              architecture, and measurable business outcomes.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-cyan-500/25 to-violet-500/30 text-white ring-1 ring-cyan-400/45"
                    : "border border-white/10 bg-obsidian-900/70 text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {items.map((project) => (
            <article
              key={project.id}
              onClick={() => setActiveProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
              className="glass-panel glass-panel-hover group flex cursor-pointer flex-col overflow-hidden rounded-3xl focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              {/* Bespoke Synthesized Browser/App Mockup Preview */}
              <div
                className="relative h-48 overflow-hidden border-b border-white/10 p-4"
                style={{
                  background: `radial-gradient(circle at 20% 20%, ${project.accentFrom}33, transparent 58%), radial-gradient(circle at 85% 80%, ${project.accentTo}35, transparent 55%), #070d22`,
                }}
              >
                {/* Mini App Window Chrome */}
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-obsidian-950/85 p-3.5 shadow-2xl transition-transform duration-300 group-hover:scale-[1.03]">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400/75" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/75" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {project.livePreviewLabel}
                    </span>
                  </div>

                  {/* Stylized Metric Bars */}
                  <div className="my-2 grid grid-cols-3 gap-2">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5"
                      >
                        <p
                          className="font-display text-xs font-bold"
                          style={{ color: project.accentFrom }}
                        >
                          {m.value}
                        </p>
                        <p className="truncate text-[9px] text-slate-400">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Mockup Pulse Bar */}
                  <div className="flex items-center justify-between">
                    <div className="h-1.5 w-2/3 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full w-4/5 rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${project.accentFrom}, ${project.accentTo})`,
                        }}
                      />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 group-hover:text-cyan-300 transition">
                      Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-white group-hover:text-cyan-200 transition">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {project.client}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                    {project.tagline}
                  </p>
                </div>

                {/* Tech Stack Chips & Live Visit Link */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white"
                    >
                      Live Site
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {limit && (
          <div className="mt-10 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-violet-400/45 hover:bg-violet-500/10"
            >
              Browse Complete Portfolio ({PROJECTS_DATA.length} Projects)
              <ArrowUpRight className="h-4 w-4 text-violet-400" />
            </Link>
          </div>
        )}
      </div>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close case study"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <Sparkles className="h-3 w-3" />
              {activeProject.category} • {activeProject.year}
            </span>

            <h3
              id="case-study-title"
              className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {activeProject.title}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Client: <span className="text-slate-200">{activeProject.client}</span>
            </p>

            {/* Impact Metrics */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {activeProject.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/10 bg-obsidian-950/70 p-3.5 text-center"
                >
                  <p className="font-display text-xl font-bold text-brand-gradient">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Challenge & Solution */}
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-rose-300">
                  The Challenge
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {activeProject.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/[0.06] p-4">
                <h4 className="inline-flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-wider text-cyan-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Our Engineered Solution
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeProject.solution}
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Technologies Deployed
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white"
                >
                  Visit Live Website
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <a
                href={buildWhatsAppUrl(
                  `Hi Akuru Digital Lanka! I saw "${activeProject.title}" in your live portfolio and would like to build a similar solution.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
              >
                <MessageCircle className="h-4 w-4" />
                Request Similar Solution
              </a>
              <Link
                href="/estimator"
                onClick={() => setActiveProject(null)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
              >
                Estimate Cost <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
