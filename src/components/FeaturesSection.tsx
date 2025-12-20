import { 
  Search, 
  MessageSquare, 
  RefreshCw, 
  Mail, 
  BarChart3,
  Zap,
  Target,
  Send,
  Clock,
  Sparkles,
  ArrowRight,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";

const EmailSequencePreview = () => (
  <div className="bg-card rounded-xl border border-border/50 p-4 shadow-lg">
    <div className="flex items-center justify-between mb-4">
      <span className="font-semibold text-foreground text-sm">Welcome Sequence</span>
      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">Active</span>
    </div>
    
    <div className="space-y-3">
      {[
        { icon: Send, title: "Welcome Email", wait: "Immediately" },
        { icon: Clock, title: "Follow-up", wait: "2 days" },
        { icon: Mail, title: "Value Proposition", wait: "5 days" },
        { icon: Zap, title: "Final Outreach", wait: "7 days" },
      ].map((step, i) => (
        <div key={i} className="relative">
          {i > 0 && (
            <div className="absolute -top-3 left-5 w-px h-3 bg-border" />
          )}
          <div className="flex items-center gap-3 p-3 rounded-lg border border-border/50 bg-background hover:border-primary/30 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <step.icon className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{step.title}</p>
              <p className="text-xs text-muted-foreground">Wait: {step.wait}</p>
            </div>
          </div>
        </div>
      ))}
      
      <button className="w-full py-2.5 rounded-lg border-2 border-dashed border-border hover:border-primary/50 text-muted-foreground hover:text-primary text-sm transition-colors flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" />
        Add Step
      </button>
    </div>
  </div>
);

const EmailSequenceInfo = () => (
  <div className="space-y-4">
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
      <Mail className="w-4 h-4 text-primary" />
      <span className="text-sm font-medium text-primary">Email Sequencing</span>
    </div>
    
    <h3 className="font-display text-2xl font-bold text-foreground">
      Drag-and-drop automation
    </h3>
    
    <p className="text-muted-foreground text-sm leading-relaxed">
      Build sophisticated multi-step workflows without code. Smart triggers respond to opens, clicks, and replies—personalizing every journey automatically.
    </p>
    
    <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>
        <span className="font-semibold text-foreground text-sm">AI Sequence Insights</span>
      </div>
      <ul className="space-y-2 text-sm text-muted-foreground">
        <li className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          Welcome sequence has 67% open rate
        </li>
        <li className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          Best send time: Tuesday 10 AM
        </li>
        <li className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          Suggested: Add delay before step 3
        </li>
      </ul>
    </div>
    
    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
      <span className="flex items-center gap-1">
        <ArrowRight className="w-4 h-4 text-primary" />
        Smart triggers
      </span>
      <span className="flex items-center gap-1">
        <ArrowRight className="w-4 h-4 text-primary" />
        A/B testing
      </span>
      <span className="flex items-center gap-1">
        <ArrowRight className="w-4 h-4 text-primary" />
        Multi-step workflows
      </span>
    </div>
  </div>
);

const FeaturesSection = () => {
  const features = [
    {
      icon: Search,
      title: "Autonomous Lead Discovery & Enrichment",
      description: "AI finds high-intent leads from multiple sources, enriches contacts automatically, and syncs with your CRM in real-time.",
      highlights: ["Multi-source prospecting", "Auto data enrichment", "CRM sync"],
      color: "primary",
    },
    {
      icon: MessageSquare,
      title: "Hyper-Personalized Outreach",
      description: "AI-written emails and LinkedIn messages with context-aware personalization and intelligent multi-channel sequencing.",
      highlights: ["AI copywriting", "Context-aware personalization", "Multi-channel"],
      color: "accent",
    },
    {
      icon: RefreshCw,
      title: "Smart Follow-Ups & Engagement",
      description: "Adaptive follow-ups based on recipient behavior, intelligent objection handling, and full conversation tracking.",
      highlights: ["Behavior-based timing", "Objection handling", "Conversation tracking"],
      color: "primary",
    },
    {
      icon: Mail,
      title: "Inbox & Calendar Automation",
      description: "Auto-drafted replies, smart inbox labeling, and one-click meeting booking that syncs with your calendar.",
      highlights: ["Auto-draft replies", "Smart labeling", "Calendar sync"],
      color: "accent",
    },
    {
      icon: BarChart3,
      title: "AI Sales Signals & Intent Monitoring",
      description: "Real-time alerts on buying signals, dynamic lead list updates, and predictive engagement scoring.",
      highlights: ["Buying signals", "Intent monitoring", "Predictive scoring"],
      color: "primary",
    },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.05),transparent_50%)]" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--accent)/0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Powerful Features</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Everything You Need to{" "}
              <span className="gradient-text">Scale Outbound</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From lead discovery to booked meetings, our AI agents handle the entire sales workflow autonomously.
            </p>
          </div>

          {/* Email Sequencing Feature - Full Width */}
          <div className="mb-12 glass-card p-8 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <EmailSequencePreview />
              <EmailSequenceInfo />
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`group glass-card p-6 rounded-2xl border border-border/50 hover:border-${feature.color}/30 transition-all duration-300 hover:-translate-y-1 ${
                    index === features.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-${feature.color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 text-${feature.color}`} />
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-xl font-bold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {feature.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  {/* UI Preview Placeholder */}
                  <div className="mt-6 pt-6 border-t border-border/50">
                    <div className="bg-muted/50 rounded-lg h-32 flex items-center justify-center">
                      <div className="text-xs text-muted-foreground flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        UI Preview
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button variant="hero" size="lg">
              Try It Free – No Credit Card Required
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
