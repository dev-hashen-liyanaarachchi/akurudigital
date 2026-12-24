import React from "react";
import { TECH_STACK } from "@/data/site-data";

export function TechMarquee() {
  const doubled = [...TECH_STACK, ...TECH_STACK];

  return (
    <section
      aria-label="Technologies we engineer with"
      className="relative border-y border-white/10 bg-obsidian-900/50 py-6 overflow-hidden"
    >
      {/* Left/Right Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-obsidian-950 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-obsidian-950 to-transparent"
      />

      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
        {doubled.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex items-center gap-3 rounded-full border border-white/10 bg-obsidian-950/80 px-5 py-2.5 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
            <span className="font-display text-sm font-semibold text-white">
              {item.name}
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {item.category}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
