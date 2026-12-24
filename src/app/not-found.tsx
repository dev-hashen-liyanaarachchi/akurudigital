import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 pt-28 pb-20">
      <div className="glass-panel max-w-lg rounded-3xl p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/35">
          <Compass className="h-7 w-7" />
        </div>
        <p className="mt-5 font-mono text-xs uppercase tracking-widest text-cyan-300">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          The route you are looking for does not exist. Let&apos;s get you back
          to Akuru Digital Lanka.
        </p>
        <Link
          href="/"
          className="btn-primary-glow mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
