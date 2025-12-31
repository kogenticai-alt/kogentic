import { useState } from "react";
import { LayoutDashboard, Users, Send, Inbox, Calendar, BarChart3, ArrowRight, BookOpen, Bot, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const ExperienceProductSection = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const sidebarItems = [
    { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
    { id: "leads", name: "Leads", icon: Users },
    { id: "outreach", name: "Outreach", icon: Send },
    { id: "inbox", name: "Inbox", icon: Inbox },
    { id: "calendar", name: "Calendar", icon: Calendar },
    { id: "analytics", name: "Analytics", icon: BarChart3 },
    { id: "wiki", name: "Customer Wiki", icon: BookOpen },
    { id: "ask", name: "Ask Kogentic", icon: Bot },
  ];

  const previews: Record<string, React.ReactNode> = {
    dashboard: (
      <div className="space-y-6 animate-fade-in">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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
    ),
    leads: (
      <div className="space-y-4 animate-fade-in">
        <div className="flex gap-2 mb-4">
          <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">All Leads</div>
          <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-medium">Qualified</div>
          <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-medium">Engaged</div>
        </div>
        {[
          { name: "Sarah Chen", company: "TechCorp", score: 92 },
          { name: "Mike Johnson", company: "StartupXYZ", score: 87 },
          { name: "Lisa Wang", company: "Enterprise Co", score: 84 },
        ].map((lead, i) => (
          <div key={i} className="bg-muted/30 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                {lead.name[0]}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{lead.name}</p>
                <p className="text-xs text-muted-foreground">{lead.company}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-sm font-medium text-foreground">{lead.score}</span>
            </div>
          </div>
        ))}
      </div>
    ),
    outreach: (
      <div className="space-y-4 animate-fade-in">
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium text-foreground">Active Sequence</span>
          </div>
          <p className="text-sm text-muted-foreground">Welcome Series - 247 contacts enrolled</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground">Sent Today</p>
            <p className="text-xl font-bold text-foreground">247</p>
          </div>
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground">Open Rate</p>
            <p className="text-xl font-bold text-accent">68%</p>
          </div>
        </div>
      </div>
    ),
    inbox: (
      <div className="space-y-3 animate-fade-in">
        {["Hot Lead Reply", "Meeting Confirmation", "Follow-up Needed"].map((item, i) => (
          <div key={item} className={`bg-muted/30 rounded-lg p-4 border-l-4 ${i === 0 ? "border-accent" : "border-transparent"}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">{item}</span>
              <span className="text-xs text-muted-foreground">{i + 2}m ago</span>
            </div>
            <p className="text-xs text-muted-foreground">Click to view full message details...</p>
          </div>
        ))}
      </div>
    ),
    calendar: (
      <div className="animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">December 2024</h3>
          <div className="flex gap-1">
            <button className="p-1 rounded hover:bg-muted"><ChevronLeft className="w-4 h-4" /></button>
            <button className="p-1 rounded hover:bg-muted"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2 mb-2">
          {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
            <div key={index} className="text-center text-xs text-muted-foreground font-medium">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 28 }).map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-lg flex items-center justify-center text-sm transition-colors cursor-pointer hover:bg-primary/20 ${
                [4, 8, 15, 22].includes(i) ? "bg-accent text-accent-foreground font-medium" : "bg-muted/30 text-muted-foreground"
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-muted-foreground">4 meetings scheduled this week</span>
          </div>
        </div>
      </div>
    ),
    analytics: (
      <div className="space-y-4 animate-fade-in">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-2">Conversion Funnel</p>
            <div className="space-y-2">
              <div className="h-4 w-full bg-accent/40 rounded" />
              <div className="h-4 w-3/4 bg-accent/60 rounded" />
              <div className="h-4 w-1/2 bg-accent rounded" />
            </div>
          </div>
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-2">Pipeline Value</p>
            <p className="text-2xl font-bold text-foreground">$2.4M</p>
            <p className="text-xs text-accent">+18% this month</p>
          </div>
        </div>
      </div>
    ),
    wiki: (
      <div className="space-y-4 animate-fade-in">
        <div className="bg-muted/30 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3">Customer Knowledge Base</h3>
          <div className="space-y-2">
            {["Sales Playbooks", "Product Documentation", "Competitor Analysis"].map((item) => (
              <div key={item} className="flex items-center gap-2 p-2 rounded hover:bg-muted/50 cursor-pointer">
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    ask: (
      <div className="space-y-4 animate-fade-in">
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Bot className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Ask Kogentic AI</span>
          </div>
          <div className="bg-background rounded-lg p-3 border border-border/50">
            <p className="text-sm text-muted-foreground">Try asking: "Who are my hottest leads this week?"</p>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <section id="experience-product" className="py-20 relative overflow-hidden">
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
            <div className="flex bg-background min-h-[400px]">
              {/* Collapsible Sidebar */}
              <div 
                className={`border-r border-border/50 transition-all duration-300 ease-in-out flex flex-col ${
                  isSidebarCollapsed ? "w-16" : "w-56"
                }`}
              >
                {/* Sidebar Header */}
                <div className="p-3 border-b border-border/50 flex items-center justify-between">
                  {!isSidebarCollapsed && (
                    <span className="text-sm font-semibold text-foreground">Navigation</span>
                  )}
                  <button
                    onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    className="p-1.5 rounded-lg hover:bg-muted transition-colors ml-auto"
                  >
                    {isSidebarCollapsed ? (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                </div>

                {/* Sidebar Items */}
                <div className="flex-1 p-2 space-y-1">
                  <TooltipProvider delayDuration={0}>
                    {sidebarItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      
                      const buttonContent = (
                        <button
                          key={item.id}
                          onClick={() => setActiveTab(item.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                            isActive 
                              ? "bg-accent text-accent-foreground shadow-sm" 
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          } ${isSidebarCollapsed ? "justify-center" : ""}`}
                        >
                          <Icon className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${isActive ? "scale-110" : ""}`} />
                          {!isSidebarCollapsed && (
                            <span className="truncate">{item.name}</span>
                          )}
                        </button>
                      );
                      
                      if (isSidebarCollapsed) {
                        return (
                          <Tooltip key={item.id}>
                            <TooltipTrigger asChild>
                              {buttonContent}
                            </TooltipTrigger>
                            <TooltipContent side="right" sideOffset={8}>
                              <p>{item.name}</p>
                            </TooltipContent>
                          </Tooltip>
                        );
                      }
                      
                      return buttonContent;
                    })}
                  </TooltipProvider>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6 overflow-auto">
                <div key={activeTab} className="transition-opacity duration-200">
                  {previews[activeTab]}
                </div>
              </div>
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
