import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "Kogentic completely transformed how we do outbound. We went from 5 meetings a week to 25—with the same team size.",
      author: "Sarah Chen",
      role: "VP of Sales",
      company: "TechCorp",
    },
    {
      quote: "The AI personalization is incredible. Our reply rates jumped from 2% to 18%. It's like having a team of SDRs that never sleep.",
      author: "Mike Johnson",
      role: "Head of Revenue",
      company: "GrowthCo",
    },
    {
      quote: "We replaced 4 different tools with Kogentic. Simpler stack, better results, and our reps finally have time to actually sell.",
      author: "Lisa Wang",
      role: "Sales Operations",
      company: "ScaleUp Inc",
    },
  ];

  const logos = [
    "TechCorp", "GrowthCo", "ScaleUp", "StartupXYZ", "Enterprise Co", "Innovation Labs"
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.03),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Trusted by Modern <span className="gradient-text">Sales Teams</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See what sales leaders are saying about Kogentic
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 group"
              >
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-primary/20 mb-4 group-hover:text-primary/40 transition-colors" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-display font-bold text-primary">
                      {testimonial.author[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Logo Cloud */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-8">
              Powering sales teams at leading companies
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
              {logos.map((logo) => (
                <div
                  key={logo}
                  className="text-xl font-display font-bold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
            {["SOC 2 Compliant", "GDPR Ready", "256-bit Encryption", "99.9% Uptime"].map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border/50"
              >
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
