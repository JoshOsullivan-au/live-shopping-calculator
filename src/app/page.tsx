import { CalculatorDashboard } from "@/components/calculator/CalculatorDashboard";
import { LandingNav } from "@/components/landing/LandingNav";
import { HeroSection } from "@/components/landing/HeroSection";
import { TrustStrip } from "@/components/landing/TrustStrip";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { CaseStudiesSection } from "@/components/landing/CaseStudiesSection";
import { CTASection } from "@/components/landing/CTASection";
import { LandingFooter } from "@/components/landing/LandingFooter";

export default function Home() {
  return (
    <>
      <LandingNav />
      <main>
        <HeroSection />
        <TrustStrip />
        <section id="calculator" className="font-calc animate-calculator-in py-10 lg:py-16 bg-[var(--calculator-bg)]">
          <div className="container mx-auto px-4 lg:px-8 mb-4">
            <h2 className="text-2xl font-bold text-foreground mb-1">
              Configure Your Scenario
            </h2>
            <p className="text-sm text-muted-foreground">
              Adjust the sliders below to match your projected metrics.
            </p>
          </div>
          <CalculatorDashboard />
        </section>
        <HowItWorks />
        <CaseStudiesSection />
        <CTASection />
        <LandingFooter />
      </main>
    </>
  );
}
