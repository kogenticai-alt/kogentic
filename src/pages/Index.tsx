import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import LogoSection from "@/components/homePage/LogoSection";
import HeroSection from "@/components/homePage/HeroSection";
import ProblemSolutionSection from "@/components/homePage/ProblemSolutionSection";
import FeaturesSection from "@/components/homePage/FeaturesSection";
import AgenticChatbotSection from "@/components/homePage/AgenticChatbotSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import BenefitsSection from "@/components/homePage/BenefitsSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ExperienceProductSection from "@/components/homePage/ExperienceProductSection";
import ScrollToTop from "@/components/common/ScrollToTop";

const Index = () => {

  return (
    <div className="min-h-screen bg-background">
      {/* SEO Meta Tags handled by document head in index.html */}
      <Navbar />
      <main>
        <ScrollToTop />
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
