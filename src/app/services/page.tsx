import type { Metadata } from "next";
import React from "react";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Services & Software Solutions",
  description:
    "Explore Akuru Digital Lanka's complete service catalog: Next.js Web Development, Custom POS/ERP Systems, Mobile Apps, Supabase Databases, Cloudflare Hosting & Final Year Project Support.",
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <ServicesSection />
      <WhyChooseSection />
      <PricingSection />
      <ContactSection />
    </div>
  );
}
