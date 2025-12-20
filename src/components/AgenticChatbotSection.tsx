import { ArrowRight, MessageSquare, Zap, Target, Calendar, Users, AlertCircle, TrendingUp, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const AgenticChatbotSection = () => {
  const capabilities = [
    "Understands natural language commands",
    "Suggests next best sales actions",
    "Executes tasks with one click or autonomously",
    "Works across leads, outreach, CRM, and calendar",
  ];

  const exampleCommands = [
    { icon: Target, command: "Find high-intent leads in my ICP" },
    { icon: MessageSquare, command: "Start outreach for warm leads" },
    { icon: Clock, command: "Follow up with non-responders" },
    { icon: Calendar, command: "Book meetings for interested prospects" },
  ];

  const suggestions = [
    { icon: AlertCircle, text: "Flags stalled deals" },
    { icon: TrendingUp, text: "Recommends follow-ups" },
    { icon: Users, text: "Surfaces priority leads" },
    { icon: Target, text: "Identifies pipeline gaps" },
  ];

  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--primary)/0.05),transparent_60%)]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Agentic AI
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
              Agentic Chatbot
            </h2>
            <p className="text-2xl md:text-3xl font-semibold gradient-text mb-6">
              Ask. Decide. Execute.
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              An AI chatbot that doesn't just answer questions—it suggests next steps and executes them across your sales pipeline.
            </p>
          </div>

          {/* Main content grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Chat mockup */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Kogentic Agent</p>
                  <p className="text-xs text-muted-foreground">Always ready to act</p>
                </div>
                <div className="ml-auto flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-xs text-accent">Active</span>
                </div>
              </div>

              {/* Chat messages */}
              <div className="space-y-4 mb-6">
                {/* User message */}
                <div className="flex justify-end">
                  <div className="bg-primary text-primary-foreground px-4 py-2.5 rounded-2xl rounded-br-md max-w-[80%]">
                    <p className="text-sm">Follow up with non-responders from last week</p>
                  </div>
                </div>

                {/* Bot response */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-muted/50 px-4 py-3 rounded-2xl rounded-bl-md max-w-[85%]">
                    <p className="text-sm text-foreground mb-3">Found 18 non-responders. I can send personalized follow-ups now.</p>
                    <div className="flex gap-2">
                      <button className="bg-primary text-primary-foreground text-xs px-3 py-1.5 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                        Execute Now
                      </button>
                      <button className="bg-background text-foreground text-xs px-3 py-1.5 rounded-lg font-medium border border-border hover:bg-muted transition-colors">
                        Preview First
                      </button>
                    </div>
                  </div>
                </div>

                {/* Proactive suggestion */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-4 h-4 text-accent" />
                  </div>
                  <div className="bg-accent/10 border border-accent/20 px-4 py-3 rounded-2xl rounded-bl-md">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">Suggestion:</span> You have 12 warm leads without follow-ups. Want me to handle it?
                    </p>
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="flex items-center gap-2 bg-background/80 rounded-xl px-4 py-3 border border-border/50">
                <input 
                  type="text" 
                  placeholder="Ask Kogentic to do something..." 
                  className="flex-1 bg-transparent text-sm outline-none text-foreground placeholder:text-muted-foreground"
                  disabled
                />
                <button className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-primary-foreground" />
                </button>
              </div>
            </div>

            {/* Right: Features */}
            <div className="space-y-8">
              {/* Core capabilities */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Core Capabilities</h3>
                <ul className="space-y-3">
                  {capabilities.map((capability, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <ChevronRight className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Example commands */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Example Commands</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {exampleCommands.map((item, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-3 bg-background/60 border border-border/50 rounded-xl px-4 py-3 hover:border-primary/30 transition-colors"
                    >
                      <item.icon className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm text-foreground">"{item.command}"</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggestive intelligence */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Proactive Intelligence</h3>
                <div className="grid grid-cols-2 gap-3">
                  {suggestions.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <item.icon className="w-4 h-4 text-accent" />
                      <span className="text-sm text-muted-foreground">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why different */}
              <div className="bg-primary/5 border border-primary/10 rounded-xl p-5">
                <h3 className="text-lg font-semibold mb-3 text-foreground">Why It's Different</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span>
                    <span className="text-muted-foreground">Not just conversational — <span className="text-foreground font-medium">operational</span></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span>
                    <span className="text-muted-foreground">Not assistive — <span className="text-foreground font-medium">agentic</span></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span>
                    <span className="text-muted-foreground">Built to act, <span className="text-foreground font-medium">not advise</span></span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="hero" className="group">
                Try the Agentic Chatbot
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                See It in Action
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgenticChatbotSection;
