import { useState } from "react";
import { Database, Bot, CalendarCheck, ArrowRight, LayoutDashboard, Users, Send, Inbox, Calendar, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const HowItWorksSection = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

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

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "leads", label: "Leads", icon: Users },
    { id: "outreach", label: "Outreach", icon: Send },
    { id: "inbox", label: "Inbox", icon: Inbox },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  const previews: Record<string, React.ReactNode> = {
    dashboard: (
      <div className="p-6 space-y-4">
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Active Campaigns", value: "12" },
            { label: "Leads in Pipeline", value: "847" },
            { label: "This Week's Meetings", value: "23" },
          ].map((stat) => (
            <div key={stat.label} className="bg-muted/50 rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>
        <div className="bg-muted/30 rounded-lg h-48 flex items-center justify-center">
          <span className="text-muted-foreground">Performance Chart</span>
        </div>
      </div>
    ),
    leads: (
      <div className="p-6 space-y-4">
        <div className="flex gap-2 mb-4">
          <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">All Leads</div>
          <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-medium">Qualified</div>
          <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-medium">Engaged</div>
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-muted/30 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20" />
              <div>
                <div className="h-4 w-32 bg-muted rounded" />
                <div className="h-3 w-24 bg-muted/50 rounded mt-1" />
              </div>
            </div>
            <div className="h-6 w-16 bg-primary/20 rounded" />
          </div>
        ))}
      </div>
    ),
    outreach: (
      <div className="p-6 space-y-4">
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-foreground">Active Sequence</span>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full bg-muted rounded" />
            <div className="h-3 w-3/4 bg-muted/50 rounded" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground">Sent Today</p>
            <p className="text-xl font-bold text-foreground">247</p>
          </div>
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground">Open Rate</p>
            <p className="text-xl font-bold text-primary">68%</p>
          </div>
        </div>
      </div>
    ),
    inbox: (
      <div className="p-6 space-y-3">
        {["Hot Lead Reply", "Meeting Confirmation", "Follow-up Needed"].map((item, i) => (
          <div key={item} className={`bg-muted/30 rounded-lg p-4 border-l-4 ${i === 0 ? "border-primary" : "border-transparent"}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">{item}</span>
              <span className="text-xs text-muted-foreground">{i + 2}m ago</span>
            </div>
            <div className="h-3 w-full bg-muted/50 rounded" />
          </div>
        ))}
      </div>
    ),
    calendar: (
      <div className="p-6">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
            <div key={index} className="text-center text-xs text-muted-foreground">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 28 }).map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-lg flex items-center justify-center text-sm ${
                [4, 8, 15, 22].includes(i) ? "bg-primary text-primary-foreground" : "bg-muted/30 text-muted-foreground"
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>
    ),
    analytics: (
      <div className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-2">Conversion Funnel</p>
            <div className="space-y-2">
              <div className="h-4 w-full bg-primary/40 rounded" />
              <div className="h-4 w-3/4 bg-primary/60 rounded" />
              <div className="h-4 w-1/2 bg-primary rounded" />
            </div>
          </div>
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-2">Pipeline Value</p>
            <p className="text-2xl font-bold text-foreground">$2.4M</p>
            <p className="text-xs text-primary">+18% this month</p>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.08),transparent_60%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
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
          <div className="relative mb-16">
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

          {/* Interactive Product Preview */}
          <div className="glass-card rounded-2xl overflow-hidden border border-secondary-foreground/20 shadow-2xl">
            {/* Tab Navigation */}
            <div className="bg-background/10 p-2 border-b border-secondary-foreground/10">
              <div className="flex gap-1 overflow-x-auto">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                        activeTab === tab.id
                          ? "bg-background text-foreground shadow-sm"
                          : "text-secondary-foreground/70 hover:text-secondary-foreground hover:bg-background/50"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preview Content */}
            <div className="bg-background min-h-[350px]">
              {previews[activeTab]}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-10">
            <Button variant="hero" size="lg" className="group">
              See Product in Action
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
