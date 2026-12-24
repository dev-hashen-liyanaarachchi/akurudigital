"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { BRAND_INFO, buildWhatsAppUrl } from "@/data/site-data";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    "Hi Akuru Digital Lanka! I visited your website and want to discuss a website / software project."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND_INFO.name} on WhatsApp`}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-emerald-400/40 bg-emerald-500/95 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(16,185,129,0.45)] backdrop-blur-md transition-all hover:scale-105 hover:bg-emerald-400"
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-white" />
      </span>
      <MessageCircle className="h-5 w-5 fill-white/20" />
      <span className="hidden sm:inline">WhatsApp • {BRAND_INFO.phoneDisplay}</span>
    </a>
  );
}
