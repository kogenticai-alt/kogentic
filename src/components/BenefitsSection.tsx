import { TrendingUp, Users, Layers, Zap } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: TrendingUp,
      metric: "10×",
      label: "Sales Productivity",
      description: "Multiply your team's output without adding headcount",
    },
    {
      icon: Users,
      metric: "3×",
      label: "More Meetings",
      description: "Book more qualified meetings with less manual effort",
    },
    {
      icon: Layers,
      metric: "70%",
      label: "Less Tech Stack",
      description: "Replace multiple tools with one unified AI platform",
    },
    {
      icon: Zap,
      metric: "5×",
      label: "Faster Pipeline",
      description: "Accelerate deal velocity from first touch to close",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsl(var(--primary)/0.05),transparent_60%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Results That <span className="gradient-text">Speak for Themselves</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transform your sales performance with AI that actually delivers
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="text-center p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 group"
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Metric */}
                  <div className="font-display text-5xl font-bold gradient-text mb-2">
                    {benefit.metric}
                  </div>

                  {/* Label */}
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">
                    {benefit.label}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
