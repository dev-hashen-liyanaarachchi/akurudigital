"use client";

import React, { useState } from "react";
import { ChevronDown, Quote, Star } from "lucide-react";
import { FAQ_DATA, TESTIMONIALS_DATA } from "@/data/site-data";

export function TestimonialsAndFaqSection() {
  const [openFaq, setOpenFaq] = useState<string>(FAQ_DATA[0]?.id ?? "");

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Testimonials */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
            Client Trust
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Trusted by Businesses &{" "}
            <span className="text-brand-gradient">IT Graduates</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS_DATA.map((item) => (
            <figure
              key={item.id}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-cyan-400/35" />
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-slate-300">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="font-display text-sm font-bold text-white">
                  {item.name}
                </p>
                <p className="text-xs text-slate-400">
                  {item.role} • {item.organization}
                </p>
                <span className="mt-2 inline-block rounded-md bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                  {item.projectType}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-300">
              Common Questions
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Everything You Need to{" "}
              <span className="text-brand-gradient">Know First</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Clear answers on global hosting performance, scalability, LKR
              pricing milestones, and post-launch technical support.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQ_DATA.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? "border-cyan-400/40 bg-obsidian-900/90"
                      : "border-white/10 bg-obsidian-900/45 hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? "" : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-semibold text-white sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-cyan-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-300">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
