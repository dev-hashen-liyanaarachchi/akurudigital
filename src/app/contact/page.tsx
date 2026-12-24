import type { Metadata } from "next";
import React from "react";
import { ContactSection } from "@/components/sections/ContactSection";
import { TestimonialsAndFaqSection } from "@/components/sections/TestimonialsAndFaqSection";

export const metadata: Metadata = {
  title: "Contact Us & Start a Project",
  description:
    "Contact Akuru Digital Lanka in Gampaha, Sri Lanka via WhatsApp (076 013 9326), email (support@akurudigital.com), or submit a project inquiry directly online.",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <ContactSection />
      <TestimonialsAndFaqSection />
    </div>
  );
}
