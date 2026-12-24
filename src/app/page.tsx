import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ProjectEstimator } from "@/components/sections/ProjectEstimator";
import { PricingSection } from "@/components/sections/PricingSection";
import { TestimonialsAndFaqSection } from "@/components/sections/TestimonialsAndFaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechMarquee />
      <ServicesSection compact />
      <PortfolioSection limit={6} />
      <WhyChooseSection />
      <ProjectEstimator />
      <PricingSection />
      <TestimonialsAndFaqSection />
      <ContactSection />
    </>
  );
}
