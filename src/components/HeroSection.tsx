import { Button } from "@/components/ui/button";
import { ArrowRight, Play, CheckCircle, LayoutDashboard, Users, Send, Inbox, BookOpen, Bot } from "lucide-react";

const HeroSection = () => {
  const highlights = [
    "No credit card required",
    "14-day free trial",
    "Cancel anytime",
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 lg:pt-24 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_50%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse-slow" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium text-secondary">
              Autonomous AI Sales Agent
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up-delay-1 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
            AI That Runs <span className="gradient-text-accent">Your Sales.</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-up-delay-2 text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            Find leads. Run outreach. Book meetings.
          </p>

          {/* CTAs */}
          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button variant="hero" size="xl" className="w-full sm:w-auto group">
              Start Free Trial
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="heroOutline" size="xl" className="w-full sm:w-auto group">
              <Play className="w-5 h-5" />
              See How It Works
            </Button>
          </div>

          {/* Trust Signals */}
          <div className="animate-fade-up-delay-3 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Product Preview */}
        <div className="mt-16 lg:mt-20 max-w-6xl mx-auto animate-fade-up-delay-3">
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-2xl blur-2xl opacity-50" />
            
            {/* Dashboard Preview */}
            <div className="relative glass-card rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
              {/* Browser Chrome */}
              <div className="bg-muted/50 px-4 py-3 border-b border-border/50 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-background/50 rounded-lg px-4 py-1.5 text-xs text-muted-foreground max-w-md mx-auto">
                    app.kogentic.com/dashboard
                  </div>
                </div>
              </div>
              
              {/* Dashboard Content */}
              <div className="bg-background/95 p-6 min-h-[400px]">
                <div className="grid grid-cols-12 gap-6">
                  {/* Sidebar */}
                  <div className="col-span-3 space-y-4">
                    <div className="bg-muted/30 rounded-lg p-4 space-y-2">
                      {[
                        { name: "Dashboard", icon: LayoutDashboard },
                        { name: "Leads", icon: Users },
                        { name: "Outreach", icon: Send },
                        { name: "Inbox", icon: Inbox },
                        { name: "Customer Wiki", icon: BookOpen },
                        { name: "Ask Kogentic", icon: Bot },
                      ].map((item, i) => (
                        <div
                          key={item.name}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                            i === 0 ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
                          }`}
                        >
                          <item.icon className="w-4 h-4" />
                          {item.name}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Main Content */}
                  <div className="col-span-9 space-y-6">
                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-4">
                      {[
                        { label: "New Leads", value: "247", change: "+18%" },
                        { label: "Outreach Sent", value: "1,842", change: "+24%" },
                        { label: "Replies", value: "312", change: "+32%" },
                        { label: "Meetings Booked", value: "48", change: "+45%" },
                      ].map((stat) => (
                        <div key={stat.label} className="bg-card rounded-xl p-4 border border-border/50">
                          <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                          <div className="flex items-end gap-2">
                            <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                            <span className="text-xs text-accent font-medium">{stat.change}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Activity Feed */}
                    <div className="bg-card rounded-xl p-4 border border-border/50">
                      <h3 className="text-sm font-semibold text-foreground mb-4">Recent AI Activity</h3>
                      <div className="space-y-3">
                        {[
                          { action: "Sent personalized outreach", lead: "Sarah Chen @ TechCorp", time: "2m ago" },
                          { action: "Booked meeting", lead: "Mike Ross @ StartupXYZ", time: "15m ago" },
                          { action: "Follow-up scheduled", lead: "Lisa Wang @ Enterprise Co", time: "1h ago" },
                        ].map((activity, i) => (
                          <div key={i} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                            <div className="flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full bg-accent" />
                              <div>
                                <p className="text-sm text-foreground">{activity.action}</p>
                                <p className="text-xs text-muted-foreground">{activity.lead}</p>
                              </div>
                            </div>
                            <span className="text-xs text-muted-foreground">{activity.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
