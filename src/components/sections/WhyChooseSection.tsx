import React from "react";
import {
  CheckCircle2,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { BRAND_INFO, CORE_VALUES, PROCESS_STEPS } from "@/data/site-data";

const VALUE_ICONS = [ShieldCheck, Clock, Wallet, HeartHandshake];

export function WhyChooseSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Core Values Pillar Banner */}
        <div className="glass-panel rounded-[32px] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                Why Akuru Digital Lanka
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                {BRAND_INFO.englishSupportTagline}{" "}
                <span className="text-brand-gradient block sm:inline">
                  {BRAND_INFO.sinhalaTagline}
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Engineered in Gampaha for Sri Lankan businesses, global brands, and
              IT undergraduates who demand real reliability—not templates.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[idx] ?? CheckCircle2;
              return (
                <div
                  key={val.en}
                  className="rounded-2xl border border-white/10 bg-obsidian-950/70 p-5 transition hover:border-cyan-400/35"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/25 text-cyan-300 ring-1 ring-cyan-400/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {val.en}
                  </h3>
                  <p className="text-xs font-semibold text-violet-300">
                    {val.si}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Engineering Pipeline */}
        <div className="mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-300">
              How We Work
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              From Concept to{" "}
              <span className="text-brand-gradient">Launch</span> in 4 Steps
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="glass-panel glass-panel-hover relative rounded-3xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-bold text-brand-gradient">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 mx-4 bg-gradient-to-r from-cyan-400/40 to-transparent" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-cyan-300/85">
                  {item.sinhala}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
