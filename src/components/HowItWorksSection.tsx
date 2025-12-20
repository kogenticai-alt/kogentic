import { Database, Bot, CalendarCheck, ArrowRight } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      icon: Database,
      title: "Connect & Configure",
      description: "Connect your CRM and define your Ideal Customer Profile. Our AI learns your targeting preferences in minutes.",
    },
    {
      number: "02",
      icon: Bot,
      title: "AI Agents Go to Work",
      description: "Autonomous agents find, contact, and engage qualified leads with hyper-personalized outreach across channels.",
    },
    {
      number: "03",
      icon: CalendarCheck,
      title: "Meetings Get Booked",
      description: "Qualified prospects are nurtured automatically. Meetings appear on your calendar without lifting a finger.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.08),transparent_60%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-secondary-foreground/70 max-w-2xl mx-auto">
              Get from zero to booked meetings in three simple steps
            </p>
          </div>

          {/* Steps */}
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -translate-y-1/2" />

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative">
                    {/* Step Card */}
                    <div className="bg-background/10 backdrop-blur-sm rounded-2xl p-8 border border-secondary-foreground/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 group">
                      {/* Step Number */}
                      <div className="text-6xl font-display font-bold text-primary/20 mb-4 group-hover:text-primary/40 transition-colors">
                        {step.number}
                      </div>

                      {/* Icon */}
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>

                      {/* Content */}
                      <h3 className="font-display text-xl font-bold text-secondary-foreground mb-3">
                        {step.title}
                      </h3>
                      <p className="text-secondary-foreground/70 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Arrow (Mobile/Tablet) */}
                    {index < steps.length - 1 && (
                      <div className="md:hidden flex justify-center my-4">
                        <ArrowRight className="w-6 h-6 text-primary rotate-90" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Workflow Diagram Teaser */}
          <div className="mt-16 relative">
            <div className="bg-background/5 backdrop-blur-sm rounded-2xl border border-secondary-foreground/10 p-8">
              <div className="flex items-center justify-between flex-wrap gap-4">
                {["CRM Connected", "ICP Defined", "Leads Found", "Outreach Sent", "Replies Handled", "Meeting Booked"].map((item, i) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">{i + 1}</span>
                    </div>
                    <span className="text-sm text-secondary-foreground/80 font-medium">{item}</span>
                    {i < 5 && (
                      <ArrowRight className="w-4 h-4 text-primary/50 hidden sm:block" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
