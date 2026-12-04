import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ImpactMetrics } from "@/components/sections/ImpactMetrics";
import { BentoServices } from "@/components/sections/BentoServices";
import { HowItWorksSticky } from "@/components/sections/HowItWorksSticky";
import { CropsAndCompliance } from "@/components/sections/CropsAndCompliance";
import { ContactEstimator } from "@/components/sections/ContactEstimator";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#050911] text-[#F2F6FA]">
      <Navbar />
      <main>
        <HeroSection />
        <ImpactMetrics />
        <BentoServices />
        <HowItWorksSticky />
        <CropsAndCompliance />
        <ContactEstimator />
      </main>
      <Footer />
    </div>
  );
}
