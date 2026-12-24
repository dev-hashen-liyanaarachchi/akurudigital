import type { Metadata } from "next";
import React from "react";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Portfolio & Engineered Systems",
  description:
    "Inspect real-world websites, POS & ERP business systems, mobile apps, and AI/IoT research platforms engineered by Akuru Digital Lanka.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      <PortfolioSection />
      <TechMarquee />
      <ContactSection />
    </div>
  );
}
