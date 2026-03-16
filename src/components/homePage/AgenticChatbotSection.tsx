import { useState, useRef, useEffect } from "react";
import { ArrowRight, Zap, Target, Calendar, Users, AlertCircle, TrendingUp, Clock, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import kogenticLogo from "@/assets/kogentic-logo.png";

interface ChatMessage {
  type: "user" | "bot" | "suggestion";
  content: string;
  actions?: { label: string; primary?: boolean }[];
}

const simulatedResponses: Record<string, { response: string; actions?: { label: string; primary?: boolean }[] }> = {
  "find high-intent leads": {
    response: "Found 47 high-intent leads matching your ICP. 12 visited pricing page this week, 8 downloaded whitepapers.",
    actions: [{ label: "Add to Outreach", primary: true }, { label: "View Details" }]
  },
  "start outreach": {
    response: "Ready to start outreach for 23 warm leads. I'll personalize each message based on their activity.",
    actions: [{ label: "Launch Campaign", primary: true }, { label: "Customize" }]
  },
  "follow up": {
    response: "Found 18 non-responders from the past 7 days. I can send personalized follow-ups now.",
    actions: [{ label: "Execute Now", primary: true }, { label: "Preview First" }]
  },
  "book meetings": {
    response: "5 prospects have shown buying signals. I can send calendar invites with your availability.",
    actions: [{ label: "Send Invites", primary: true }, { label: "Review List" }]
  },
  "default": {
    response: "I understand. Let me analyze your request and suggest the best action for your sales pipeline.",
    actions: [{ label: "Proceed", primary: true }, { label: "More Options" }]
  }
};

const getSimulatedResponse = (input: string): { response: string; actions?: { label: string; primary?: boolean }[] } => {
  const lowerInput = input.toLowerCase();
  if (lowerInput.includes("lead") || lowerInput.includes("icp") || lowerInput.includes("find")) {
    return simulatedResponses["find high-intent leads"];
  }
  if (lowerInput.includes("outreach") || lowerInput.includes("start") || lowerInput.includes("warm")) {
    return simulatedResponses["start outreach"];
  }
  if (lowerInput.includes("follow") || lowerInput.includes("non-respond") || lowerInput.includes("reminder")) {
    return simulatedResponses["follow up"];
  }
  if (lowerInput.includes("book") || lowerInput.includes("meeting") || lowerInput.includes("calendar")) {
    return simulatedResponses["book meetings"];
  }
  return simulatedResponses["default"];
};

const AgenticChatbotSection = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      type: "bot",
      content: "Hi! I'm your Kogentic agent. Try asking me to find leads, start outreach, or book meetings.",
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const capabilities = [
    "Understands natural language commands",
    "Suggests next best sales actions",
    "Executes tasks with one click or autonomously",
    "Works across leads, outreach, CRM, and calendar",
  ];

  const exampleCommands = [
    { icon: Target, command: "Find high-intent leads in my ICP" },
    { icon: Zap, command: "Start outreach for warm leads" },
    { icon: Clock, command: "Follow up with non-responders" },
    { icon: Calendar, command: "Book meetings for interested prospects" },
  ];

  const suggestions = [
    { icon: AlertCircle, text: "Flags stalled deals" },
    { icon: TrendingUp, text: "Recommends follow-ups" },
    { icon: Users, text: "Surfaces priority leads" },
    { icon: Target, text: "Identifies pipeline gaps" },
  ];

  // const scrollToBottom = () => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  // };

  // useEffect(() => {
  //   scrollToBottom();
  // }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: ChatMessage = { type: "user", content: inputValue };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const { response, actions } = getSimulatedResponse(inputValue);
      const botMessage: ChatMessage = { type: "bot", content: response, actions };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);

      // Add proactive suggestion after some interactions
      if (Math.random() > 0.5) {
        setTimeout(() => {
          const suggestionMessage: ChatMessage = {
            type: "suggestion",
            content: "You have 12 warm leads without follow-ups. Want me to handle it?",
          };
          setMessages((prev) => [...prev, suggestionMessage]);
        }, 1500);
      }
    }, 1200);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const handleExampleClick = (command: string) => {
    setInputValue(command);
    inputRef.current?.focus();
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements - matching hero section */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_50%)]" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse-slow" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      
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
          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            {/* Left: Interactive Chat */}
            <div className="glass-card p-6 rounded-2xl flex flex-col h-[520px]">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50 flex-shrink-0">
                <img 
                  src={kogenticLogo} 
                  alt="Kogentic" 
                  className="w-10 h-10 rounded-full object-contain"
                />
                <div>
                  <p className="font-semibold text-foreground">Kogentic Agent</p>
                  <p className="text-xs text-muted-foreground">Always ready to act</p>
                </div>
                <div className="ml-auto flex gap-1 items-center">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-xs text-accent">Active</span>
                </div>
              </div>

              {/* Chat messages */}
              <div className="space-y-4 mb-6 flex-1 min-h-0 overflow-y-auto pr-2 scrollbar-thin">
                {messages.map((message, index) => (
                  <div key={index} className="animate-fade-in">
                    {message.type === "user" && (
                      <div className="flex justify-end">
                        <div className="bg-primary text-primary-foreground px-4 py-2.5 rounded-2xl rounded-br-md max-w-[80%]">
                          <p className="text-sm">{message.content}</p>
                        </div>
                      </div>
                    )}

                    {message.type === "bot" && (
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Zap className="w-4 h-4 text-primary" />
                        </div>
                        <div className="bg-muted/50 px-4 py-3 rounded-2xl rounded-bl-md max-w-[85%]">
                          <p className="text-sm text-foreground mb-3">{message.content}</p>
                          {message.actions && (
                            <div className="flex gap-2 flex-wrap">
                              {message.actions.map((action, i) => (
                                <button
                                  key={i}
                                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                                    action.primary
                                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                      : "bg-background text-foreground border border-border hover:bg-muted"
                                  }`}
                                >
                                  {action.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {message.type === "suggestion" && (
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                          <AlertCircle className="w-4 h-4 text-accent" />
                        </div>
                        <div className="bg-accent/10 border border-accent/20 px-4 py-3 rounded-2xl rounded-bl-md">
                          <p className="text-sm text-foreground">
                            <span className="font-medium">Suggestion:</span> {message.content}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 animate-fade-in">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Loader2 className="w-4 h-4 text-primary animate-spin" />
                    </div>
                    <div className="bg-muted/50 px-4 py-3 rounded-2xl rounded-bl-md">
                      <p className="text-sm text-muted-foreground">Analyzing...</p>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="flex items-center gap-2 bg-background/80 rounded-xl px-4 py-3 border border-border/50 focus-within:border-primary/50 transition-colors flex-shrink-0">
                <input 
                  ref={inputRef}
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Try: Find leads, start outreach, book meetings..." 
                  className="flex-1 bg-transparent text-sm outline-none text-foreground placeholder:text-muted-foreground"
                />
                <button 
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isTyping}
                  className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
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

              {/* Example commands - now clickable */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Try These Commands</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {exampleCommands.map((item, index) => (
                    <button 
                      key={index} 
                      onClick={() => handleExampleClick(item.command)}
                      className="flex items-center gap-3 bg-background/60 border border-border/50 rounded-xl px-4 py-3 hover:border-primary/50 hover:bg-background/80 transition-all text-left group"
                    >
                      <item.icon className="w-4 h-4 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-sm text-foreground">"{item.command}"</span>
                    </button>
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
