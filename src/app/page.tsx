import { DifferentiationSection } from "@/components/landing/DifferentiationSection";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { IAOSDefinition } from "@/components/landing/IAOSDefinition";
import { IAOSLayers } from "@/components/landing/IAOSLayers";
import { LiveSystemPreview } from "@/components/landing/LiveSystemPreview";
import { MethodStack } from "@/components/landing/MethodStack";
import { Navbar } from "@/components/landing/Navbar";
import { OfferSection } from "@/components/landing/OfferSection";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { ServicesSection } from "@/components/landing/ServicesSection";
import { TechStackSection } from "@/components/landing/TechStackSection";
import { ThreePillars } from "@/components/landing/ThreePillars";
import { UseCasesSection } from "@/components/landing/UseCasesSection";
import { WorkflowExample } from "@/components/landing/WorkflowExample";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden bg-[#040812] text-white">
      <Navbar />
      <Hero />
      <ProblemSection />
      <OfferSection />
      <ThreePillars />
      <IAOSDefinition />
      <IAOSLayers />
      <MethodStack />
      <LiveSystemPreview />
      <WorkflowExample />
      <ServicesSection />
      <UseCasesSection />
      <DifferentiationSection />
      <TechStackSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
