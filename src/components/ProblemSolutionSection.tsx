import { AlertTriangle, ArrowRight, Sparkles } from "lucide-react";

const ProblemSolutionSection = () => {
  const problems = [
    {
      title: "Manual Lead Research",
      description: "Hours wasted scrolling LinkedIn and databases for prospects",
    },
    {
      title: "Low Reply Rates",
      description: "Generic outreach gets ignored in crowded inboxes",
    },
    {
      title: "Missed Follow-Ups",
      description: "Hot leads go cold while reps juggle too many tasks",
    },
    {
      title: "Admin Overload",
      description: "Sales reps spend 70% of time on non-selling activities",
    },
  ];

  const solutions = [
    {
      title: "Autonomous Prospecting",
      description: "AI agents find and qualify leads 24/7 from multiple sources",
    },
    {
      title: "Hyper-Personalization",
      description: "Every message is uniquely crafted for maximum engagement",
    },
    {
      title: "Smart Follow-Ups",
      description: "AI tracks every conversation and follows up at the perfect time",
    },
    {
      title: "Zero Admin Work",
      description: "From first touch to booked meeting—completely automated",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              The Problem with <span className="text-muted-foreground">Traditional Sales</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your sales team is stuck in manual mode. Here's how AI changes everything.
            </p>
          </div>

          {/* Problem → Solution Grid */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Problems */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                <span className="font-semibold text-foreground">The Old Way</span>
              </div>
              {problems.map((problem, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-background border border-border/50 hover:border-destructive/30 transition-colors group"
                >
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-destructive transition-colors">
                    {problem.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{problem.description}</p>
                </div>
              ))}
            </div>

            {/* Arrow (Desktop) */}
            <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg animate-pulse">
                <ArrowRight className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            {/* Solutions */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="font-semibold text-foreground">The Kogentic Way</span>
              </div>
              {solutions.map((solution, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-background border border-border/50 hover:border-primary/50 hover:shadow-lg transition-all group"
                >
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{solution.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;
