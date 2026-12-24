"use client";

import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

/**
 * Custom Vector Brand Logo faithfully crafted for Akuru Digital Lanka:
 * Stylized metallic 'A', electric cyan-to-violet orbital swoosh, and digital pixel burst.
 */
export function BrandLogo({
  compact = false,
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-obsidian-800 to-obsidian-950 p-1.5 ring-1 ring-cyan-400/35 shadow-[0_0_24px_rgba(0,212,255,0.22)]">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-label="Akuru Digital Logo Mark"
        >
          <defs>
            <linearGradient id="akuruSwoosh" x1="6" y1="48" x2="58" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00d4ff" />
              <stop offset="55%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <linearGradient id="akuruLetter" x1="18" y1="12" x2="46" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="70%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>

          {/* Subtle glowing ring */}
          <circle
            cx="32"
            cy="32"
            r="29"
            stroke="url(#akuruSwoosh)"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />

          {/* Stylized A Letterform */}
          <path
            d="M16 50L28.5 15.5C29.4 13.1 32.8 13.1 33.7 15.5L46.5 50H38.8L31.1 27.6L23.5 50H16Z"
            fill="url(#akuruLetter)"
          />

          {/* Inner accent triangle */}
          <path
            d="M27.8 41.5L31.1 33L34.4 41.5H27.8Z"
            fill="url(#akuruSwoosh)"
          />

          {/* Cyan-to-Violet Orbital Swoosh */}
          <path
            d="M9 44.5C15.5 52 38 44 53.5 26.5C44.5 34.5 22 44.5 13 40.5C10.8 39.5 10.5 36.2 13.2 33.2C8.5 36.2 6.8 41.8 9 44.5Z"
            fill="url(#akuruSwoosh)"
          />

          {/* Digital Pixel Burst Top-Right */}
          <rect x="44" y="13" width="4.5" height="4.5" rx="1" fill="#00d4ff" />
          <rect x="50.5" y="9" width="3.8" height="3.8" rx="0.8" fill="#6366f1" />
          <rect x="50.5" y="16" width="4.2" height="4.2" rx="1" fill="#a855f7" />
          <rect x="43" y="20.5" width="3.2" height="3.2" rx="0.7" fill="#38bdf8" />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <div className="flex items-baseline gap-1.5 font-display text-lg font-bold tracking-tight">
            <span className="text-white">Akuru</span>
            <span className="text-brand-gradient">Digital</span>
            <span className="hidden rounded border border-cyan-400/25 bg-cyan-400/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-300 sm:inline-block">
              Lanka
            </span>
          </div>
          {showTagline && (
            <span className="mt-1 text-[11px] font-medium tracking-wide text-slate-400">
              Smart Solutions. Better Future.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
