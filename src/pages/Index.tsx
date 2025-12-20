import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import LogoSection from "@/components/LogoSection";
import HeroSection from "@/components/HeroSection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import FeaturesSection from "@/components/FeaturesSection";
import AgenticChatbotSection from "@/components/AgenticChatbotSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import BenefitsSection from "@/components/BenefitsSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ExperienceProductSection from "@/components/ExperienceProductSection";

const Index = () => {
  useEffect(() => {
    document.title = "Kogentic - Autonomous AI Sales Agent | Find Leads, Book Meetings";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* SEO Meta Tags handled by document head in index.html */}
      <Navbar />
      <main>
        <HeroSection />
        <LogoSection />
        <FeaturesSection />
        <AgenticChatbotSection />
        <ProblemSolutionSection />
        <HowItWorksSection />
        <ExperienceProductSection />
        <BenefitsSection />
        <PricingSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
