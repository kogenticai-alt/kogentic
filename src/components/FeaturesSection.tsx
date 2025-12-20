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
  Plus,
  Users,
  Building2,
  Globe,
  CheckCircle2,
  Linkedin,
  TrendingUp,
  Calendar,
  Tag,
  Bell,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";

// UI Preview Components for each feature
const LeadDiscoveryPreview = () => (
  <div className="bg-muted/30 rounded-lg p-3 space-y-2">
    {[
      { icon: Building2, name: "Acme Corp", role: "VP Sales", score: 92 },
      { icon: Globe, name: "TechStart Inc", role: "CEO", score: 87 },
      { icon: Users, name: "Growth Labs", role: "Head of BD", score: 84 },
    ].map((lead, i) => (
      <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-background border border-border/50">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <lead.icon className="w-4 h-4 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-foreground truncate">{lead.name}</p>
          <p className="text-[10px] text-muted-foreground">{lead.role}</p>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span className="text-[10px] font-medium text-foreground">{lead.score}</span>
        </div>
      </div>
    ))}
    <div className="flex items-center justify-center gap-2 pt-1">
      <CheckCircle2 className="w-3 h-3 text-green-500" />
      <span className="text-[10px] text-muted-foreground">12 new leads today</span>
    </div>
  </div>
);

const PersonalizedOutreachPreview = () => (
  <div className="bg-muted/30 rounded-lg p-3 space-y-2">
    <div className="flex gap-2 mb-2">
      <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] border border-primary/20">Email</span>
      <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent text-[10px] border border-accent/20">LinkedIn</span>
    </div>
    <div className="p-2 rounded-lg bg-background border border-border/50">
      <div className="flex items-center gap-2 mb-2">
        <Mail className="w-3 h-3 text-primary" />
        <span className="text-[10px] font-medium text-foreground">AI-Generated Email</span>
      </div>
      <p className="text-[10px] text-muted-foreground leading-relaxed">
        Hi Sarah, I noticed your recent post about scaling sales ops at TechCorp...
      </p>
    </div>
    <div className="p-2 rounded-lg bg-background border border-border/50">
      <div className="flex items-center gap-2 mb-2">
        <Linkedin className="w-3 h-3 text-accent" />
        <span className="text-[10px] font-medium text-foreground">LinkedIn Message</span>
      </div>
      <p className="text-[10px] text-muted-foreground leading-relaxed">
        Congrats on the Series B! Would love to chat about...
      </p>
    </div>
  </div>
);

const SmartFollowUpPreview = () => (
  <div className="bg-muted/30 rounded-lg p-3 space-y-2">
    <div className="flex items-center justify-between mb-1">
      <span className="text-[10px] font-medium text-foreground">Follow-up Queue</span>
      <span className="text-[10px] text-muted-foreground">3 pending</span>
    </div>
    {[
      { name: "John D.", action: "Opened email 2x", time: "Follow up in 2h", status: "hot" },
      { name: "Lisa M.", action: "Clicked link", time: "Ready now", status: "warm" },
      { name: "Mike R.", action: "No response", time: "Day 5", status: "cold" },
    ].map((item, i) => (
      <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-background border border-border/50">
        <div className={`w-2 h-2 rounded-full ${
          item.status === 'hot' ? 'bg-red-500' : item.status === 'warm' ? 'bg-yellow-500' : 'bg-muted-foreground'
        }`} />
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-medium text-foreground">{item.name}</p>
          <p className="text-[10px] text-muted-foreground">{item.action}</p>
        </div>
        <span className="text-[10px] text-primary">{item.time}</span>
      </div>
    ))}
  </div>
);

const InboxAutomationPreview = () => (
  <div className="bg-muted/30 rounded-lg p-3 space-y-2">
    <div className="flex items-center gap-2 mb-1">
      <Tag className="w-3 h-3 text-primary" />
      <span className="text-[10px] font-medium text-foreground">Smart Inbox</span>
    </div>
    {[
      { label: "Interested", color: "bg-green-500", count: 5 },
      { label: "Meeting Request", color: "bg-primary", count: 3 },
      { label: "Follow Up", color: "bg-yellow-500", count: 8 },
    ].map((item, i) => (
      <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-background border border-border/50">
        <div className={`w-2 h-2 rounded-full ${item.color}`} />
        <span className="text-[10px] text-foreground flex-1">{item.label}</span>
        <span className="text-[10px] font-medium text-muted-foreground">{item.count}</span>
      </div>
    ))}
    <div className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 border border-primary/20">
      <Calendar className="w-3 h-3 text-primary" />
      <span className="text-[10px] text-primary">2 meetings auto-booked</span>
    </div>
  </div>
);

const SalesSignalsPreview = () => (
  <div className="bg-muted/30 rounded-lg p-3 space-y-2">
    <div className="flex items-center justify-between mb-1">
      <span className="text-[10px] font-medium text-foreground">Live Signals</span>
      <Activity className="w-3 h-3 text-green-500 animate-pulse" />
    </div>
    {[
      { icon: Bell, signal: "Acme Corp hiring 5 SDRs", type: "Buying Signal" },
      { icon: TrendingUp, signal: "TechStart raised Series A", type: "Funding Alert" },
      { icon: Globe, signal: "Growth Labs expanded to EU", type: "Expansion" },
    ].map((item, i) => (
      <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-background border border-border/50">
        <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
          <item.icon className="w-3 h-3 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-medium text-foreground truncate">{item.signal}</p>
          <p className="text-[10px] text-muted-foreground">{item.type}</p>
        </div>
      </div>
    ))}
  </div>
);

const featurePreviews = [
  LeadDiscoveryPreview,
  PersonalizedOutreachPreview,
  SmartFollowUpPreview,
  InboxAutomationPreview,
  SalesSignalsPreview,
];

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

                  {/* UI Preview */}
                  <div className="mt-6 pt-6 border-t border-border/50">
                    {(() => {
                      const PreviewComponent = featurePreviews[index];
                      return PreviewComponent ? <PreviewComponent /> : null;
                    })()}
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
