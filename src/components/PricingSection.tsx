import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "react-router-dom";
import ScrollToTop from "./common/ScrollToTop";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Meta from "./common/Meta";
import metaConfig from "@/config/metaConfig";

const PricingSection = () => {


  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const plans = [
    {
      name: "Starter",
      price: "$99",
      period: "/month",
      description: "Perfect for small teams getting started with AI sales",
      features: [
        "Up to 500 leads/month",
        "Email outreach",
        "Basic personalization",
        "CRM integration",
        "Email support",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Growth",
      price: "$299",
      period: "/month",
      description: "For growing teams that need more power and channels",
      features: [
        "Up to 2,500 leads/month",
        "Email + LinkedIn outreach",
        "Advanced AI personalization",
        "All CRM integrations",
        "Smart follow-ups",
        "Priority support",
        "Analytics dashboard",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Pro",
      price: "$799",
      period: "/month",
      description: "For sales teams that want to maximize performance",
      features: [
        "Unlimited leads",
        "All channels",
        "Hyper-personalization",
        "Custom integrations",
        "Advanced automation",
        "Dedicated success manager",
        "Custom AI training",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <>
      {!isHomePage && (
        <>
          <Meta
            title={metaConfig.pricing.title}
            description={metaConfig.pricing.description}
            keywords={metaConfig.pricing.keywords}
          />

          <ScrollToTop />
          <Navbar />
        </>
      )}

      <section id="pricing" className="py-20 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-muted/30" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className={`text-center mb-16 ${!isHomePage && "pt-20 lg:pt-24"}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Simple Pricing</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Start Free, Scale as You Grow
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                No credit card required. 14-day free trial on all plans. Cancel anytime.
              </p>
            </div>

            {/* Pricing Cards */}
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 ${plan.popular
                    ? "bg-primary border-2 border-accent shadow-2xl scale-105"
                    : "bg-card border border-border/50 hover:border-primary/30 hover:shadow-xl"
                    }`}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="bg-primary text-primary-foreground text-xs font-semibold px-4 py-1 rounded-full">
                        Most Popular
                      </div>
                    </div>
                  )}

                  {/* Plan Header */}
                  <div className="mb-6">
                    <h3 className={`font-display text-xl font-bold mb-2 ${plan.popular ? "text-white" : "text-foreground"}`}>
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-1">
                      <span className={`font-display text-4xl font-bold ${plan.popular ? "text-accent" : "text-foreground"}`}>
                        {plan.price}
                      </span>
                      <span className={plan.popular ? "text-white/70" : "text-muted-foreground"}>
                        {plan.period}
                      </span>
                    </div>
                    <p className={`mt-2 text-sm ${plan.popular ? "text-white/80" : "text-muted-foreground"}`}>
                      {plan.description}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${plan.popular ? "text-accent" : "text-primary"}`} />
                        <span className={`text-sm ${plan.popular ? "text-white/90" : "text-muted-foreground"}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant={plan.popular ? "hero" : "outline"}
                    size="lg"
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </div>
              ))}
            </div>

            {/* Trust Note */}
            <p className="text-center mt-8 text-sm text-muted-foreground">
              All plans include a 14-day free trial. No credit card required.
            </p>
          </div>
        </div>
      </section>

      {!isHomePage && (
        <>
          <Footer />
        </>
      )}
    </>

  );
};

export default PricingSection;
