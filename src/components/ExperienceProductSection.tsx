import { useState } from "react";
import { LayoutDashboard, Users, Send, Inbox, Calendar, BarChart3, ArrowRight, BookOpen, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

const ExperienceProductSection = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "leads", label: "Leads", icon: Users },
    { id: "outreach", label: "Outreach", icon: Send },
    { id: "inbox", label: "Inbox", icon: Inbox },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  const sidebarItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Leads", icon: Users },
    { name: "Outreach", icon: Send },
    { name: "Inbox", icon: Inbox },
    { name: "Customer Wiki", icon: BookOpen },
    { name: "Ask Kogentic", icon: Bot },
  ];

  const previews: Record<string, React.ReactNode> = {
    dashboard: (
      <div className="p-6 min-h-[400px]">
        <div className="grid grid-cols-12 gap-6">
          {/* Sidebar */}
          <div className="col-span-3 space-y-4">
            <div className="bg-muted/30 rounded-lg p-4 space-y-2">
              {sidebarItems.map((item, i) => (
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
    <section id="experience-product" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.08),transparent_60%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-4">
              Experience the Product
            </h2>
            <p className="text-lg text-secondary-foreground/70 max-w-2xl mx-auto">
              Explore the powerful dashboard that drives your autonomous sales engine
            </p>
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
              Start Free Trial
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceProductSection;
