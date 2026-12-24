import type { Metadata } from "next";
import React from "react";
import { ProjectEstimator } from "@/components/sections/ProjectEstimator";
import { PricingSection } from "@/components/sections/PricingSection";

export const metadata: Metadata = {
  title: "Interactive Project Cost Estimator",
  description:
    "Configure your website, custom business software, mobile app, or Final Year Project and get an instant LKR investment estimate from Akuru Digital Lanka.",
};

export default function EstimatorPage() {
  return (
    <div className="pt-20">
      <ProjectEstimator />
      <PricingSection />
    </div>
  );
}
