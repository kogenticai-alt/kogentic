import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import FeaturesSection from "@/components/FeaturesSection";
import AgenticChatbotSection from "@/components/AgenticChatbotSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ProductPreviewSection from "@/components/ProductPreviewSection";
import BenefitsSection from "@/components/BenefitsSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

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
        <FeaturesSection />
        <AgenticChatbotSection />
        <ProblemSolutionSection />
        <HowItWorksSection />
        <ProductPreviewSection />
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
