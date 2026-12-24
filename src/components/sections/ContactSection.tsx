"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { BRAND_INFO, buildWhatsAppUrl } from "@/data/site-data";
import { submitInquiry } from "@/lib/data-service";
import type { InquiryResult } from "@/types/database";

const SERVICE_OPTIONS = [
  "Website Design & Development",
  "Custom Software / POS / ERP System",
  "E-Commerce Storefront",
  "Mobile App Development (Android / iOS)",
  "Database & Supabase Architecture",
  "Final Year Project (FYP) Support",
  "IT Assignment & Coding Guidance",
  "Documentation & Technical Reports",
];

const BUDGET_OPTIONS = [
  "Under Rs. 25,000 (Assignments / Modules)",
  "Rs. 35,000 – Rs. 60,000 (Business Website / FYP)",
  "Rs. 60,000 – Rs. 120,000 (E-Commerce / Web System)",
  "Rs. 120,000+ (Enterprise Software / Mobile App)",
  "Not sure yet — help me estimate",
];

export function ContactSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<InquiryResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !details.trim()
    ) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInquiry({
        full_name: fullName.trim(),
        phone_whatsapp: phone.trim(),
        email: email.trim(),
        service_type: serviceType,
        budget_range: budget,
        project_details: details.trim(),
        source: "contact_form",
      });
      setResult(response);
    } finally {
      setSubmitting(false);
    }
  };

  const prefilledWhatsappAfterSubmit = buildWhatsAppUrl(
    [
      `Hi Akuru Digital Lanka! (Ref: ${result?.referenceId ?? "NEW"})`,
      `Name: ${fullName}`,
      `Phone: ${phone}`,
      `Service: ${serviceType}`,
      `Budget: ${budget}`,
      `Project Details: ${details}`,
    ].join("\n")
  );

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Information Left */}
          <div className="space-y-6 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-cyan-300">
              Let&apos;s Build Together
            </span>

            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to Launch Your{" "}
              <span className="text-brand-gradient">Next Big Idea?</span>
            </h2>

            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              Tell us about your website, business software system, or academic
              project. We respond fast in English or Sinhala—usually within 30
              minutes on WhatsApp.
            </p>

            {/* Contact Cards */}
            <div className="space-y-3.5 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hi Akuru Digital Lanka! I'd like to discuss a new project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-400/35">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-emerald-300">
                    WhatsApp / Call Now • දැන්ම අමතන්න!
                  </p>
                  <p className="font-display text-lg font-bold text-white">
                    {BRAND_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <div className="glass-panel flex items-center gap-4 rounded-2xl p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400 ring-1 ring-cyan-400/35">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Location</p>
                  <p className="font-display text-base font-semibold text-white">
                    {BRAND_INFO.location} (Serving Islandwide & Global)
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400 ring-1 ring-violet-400/35">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Email</p>
                  <p className="font-display text-base font-semibold text-white">
                    {BRAND_INFO.email}
                  </p>
                </div>
              </a>

              <div className="glass-panel flex items-center gap-4 rounded-2xl p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 ring-1 ring-sky-400/35">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Support Hours
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {BRAND_INFO.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Form Right */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Start a Project Inquiry
                  </h3>
                  <p className="text-xs text-slate-400">
                    Free consultation & clear LKR proposal within 24 hours.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-medium text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  Free Consultation
                </span>
              </div>

              {result ? (
                <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                  <h4 className="mt-4 font-display text-2xl font-bold text-white">
                    Inquiry Received!
                  </h4>
                  <p className="mt-1 font-mono text-xs text-emerald-300">
                    Reference ID: {result.referenceId}
                  </p>
                  {result.emailSent && (
                    <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-200">
                      <Mail className="h-3 w-3" />
                      Thank You email sent from {BRAND_INFO.noreplyEmail}
                    </span>
                  )}
                  <p className="mx-auto mt-3 max-w-md text-sm text-slate-200">
                    {result.message}
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={prefilledWhatsappAfterSubmit}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Instantly on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setFullName("");
                        setPhone("");
                        setEmail("");
                        setDetails("");
                      }}
                      className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/10"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-300"
                      >
                        Your Name *
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Kasun Perera"
                        className="w-full rounded-xl border border-white/15 bg-obsidian-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone-whatsapp"
                        className="mb-1.5 block text-xs font-semibold text-slate-300"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
                        <input
                          id="phone-whatsapp"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="07X XXX XXXX"
                          className="w-full rounded-xl border border-white/15 bg-obsidian-950/80 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-xs font-semibold text-slate-300"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/15 bg-obsidian-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="service-type"
                        className="mb-1.5 block text-xs font-semibold text-slate-300"
                      >
                        Service Needed *
                      </label>
                      <select
                        id="service-type"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-obsidian-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-obsidian-950">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budget-range"
                      className="mb-1.5 block text-xs font-semibold text-slate-300"
                    >
                      Estimated Budget (LKR)
                    </label>
                    <select
                      id="budget-range"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-obsidian-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-obsidian-950">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="project-details"
                      className="mb-1.5 block text-xs font-semibold text-slate-300"
                    >
                      Project Vision / Requirements *
                    </label>
                    <textarea
                      id="project-details"
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Describe what you want to build, key features, or your target deadline..."
                      className="w-full rounded-xl border border-white/15 bg-obsidian-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting Project Request...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Project Inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
