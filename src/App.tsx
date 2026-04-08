import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import Meta from "./components/common/Meta";
import metaConfig from "./config/metaConfig";
import About from "./pages/About";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Security from "./pages/Security";
import PricingSection from "./components/PricingSection";
import FeaturesSection from "./components/homePage/FeaturesSection";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={
              <>
                <Meta
                  title={metaConfig.home.title}
                  description={metaConfig.home.description}
                  keywords={metaConfig.home.keywords}
                />
                <Index />
              </>
            } />
            <Route path="/auth" element={<Auth />} />
            <Route path="/about" element={
              <>
                <Meta
                  title={metaConfig.about.title}
                  description={metaConfig.about.description}
                  keywords={metaConfig.about.keywords}
                />
                <About />
              </>
            } />
            <Route path="/privacy" element={
              <>
                <Meta
                  title={metaConfig.privacy.title}
                  description={metaConfig.privacy.description}
                  keywords={metaConfig.privacy.keywords}
                />
                <Privacy />
              </>
            } />
            <Route path="/terms" element={
              <>
                <Meta
                  title={metaConfig.terms.title}
                  description={metaConfig.terms.description}
                  keywords={metaConfig.terms.keywords}
                />
                <Terms />
              </>
            } />
            <Route path="/security" element={
              <>
                <Meta
                  title={metaConfig.security.title}
                  description={metaConfig.security.description}
                  keywords={metaConfig.security.keywords}
                />
                <Security />
              </>} />
            <Route path="/pricing" element={<PricingSection />} />
            <Route path="/features" element={<FeaturesSection />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>

);

export default App;
