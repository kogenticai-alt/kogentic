import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Meta from "./components/common/Meta";
import metaConfig from "./config/metaConfig";
import { IS_TEASER_MODE } from "./config/siteConfig";
import Teaser from "./pages/Teaser";

// Full-site pages are preserved intact and lazy-loaded only when teaser mode is disabled.
const Index = lazy(() => import("./pages/Index"));
const Auth = lazy(() => import("./pages/Auth"));
const NotFound = lazy(() => import("./pages/NotFound"));
const About = lazy(() => import("./pages/About"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Security = lazy(() => import("./pages/Security"));
const PricingSection = lazy(() => import("./components/PricingSection"));
const FeaturesSection = lazy(() => import("./components/homePage/FeaturesSection"));

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={null}>
            <Routes>
              {IS_TEASER_MODE ? (
                <>
                  <Route
                    path="/"
                    element={
                      <>
                        <Meta
                          title={metaConfig.teaser.title}
                          description={metaConfig.teaser.description}
                          keywords={metaConfig.teaser.keywords}
                        />
                        <Teaser />
                      </>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </>
              ) : (
                <>
                  <Route
                    path="/"
                    element={
                      <>
                        <Meta
                          title={metaConfig.home.title}
                          description={metaConfig.home.description}
                          keywords={metaConfig.home.keywords}
                        />
                        <Index />
                      </>
                    }
                  />
                  <Route path="/auth" element={<Auth />} />
                  <Route
                    path="/about"
                    element={
                      <>
                        <Meta
                          title={metaConfig.about.title}
                          description={metaConfig.about.description}
                          keywords={metaConfig.about.keywords}
                        />
                        <About />
                      </>
                    }
                  />
                  <Route
                    path="/privacy"
                    element={
                      <>
                        <Meta
                          title={metaConfig.privacy.title}
                          description={metaConfig.privacy.description}
                          keywords={metaConfig.privacy.keywords}
                        />
                        <Privacy />
                      </>
                    }
                  />
                  <Route
                    path="/terms"
                    element={
                      <>
                        <Meta
                          title={metaConfig.terms.title}
                          description={metaConfig.terms.description}
                          keywords={metaConfig.terms.keywords}
                        />
                        <Terms />
                      </>
                    }
                  />
                  <Route
                    path="/security"
                    element={
                      <>
                        <Meta
                          title={metaConfig.security.title}
                          description={metaConfig.security.description}
                          keywords={metaConfig.security.keywords}
                        />
                        <Security />
                      </>
                    }
                  />
                  <Route path="/pricing" element={<PricingSection />} />
                  <Route path="/features" element={<FeaturesSection />} />

                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </>
              )}
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
