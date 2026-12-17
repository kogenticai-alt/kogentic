import { useEffect, useState } from "react";
import { CheckCircle2, Compass, Radar, Send, Sparkles, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";

interface AaryaStage {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  statusTag: string;
  outputSummary: string;
  icon: typeof Compass;
}

const AARYA_STAGES: AaryaStage[] = [
  {
    id: "market",
    index: "01",
    title: "Understand Market",
    subtitle: "Tracks buying signals & ICP shifts continuously",
    statusTag: "Market Signal",
    outputSummary:
      "Surfaced 14 high-intent accounts showing active evaluation activity this week.",
    icon: Compass,
  },
  {
    id: "opportunities",
    index: "02",
    title: "Identify Opportunities",
    subtitle: "Prioritizes right-fit buyers before competitors",
    statusTag: "Prioritized",
    outputSummary:
      "Mapped buying committees and ranked decision-makers by readiness score.",
    icon: Radar,
  },
  {
    id: "outreach",
    index: "03",
    title: "Plan Outreach",
    subtitle: "Crafts personalized multi-step engagement",
    statusTag: "Scheduled",
    outputSummary:
      "Prepared tailored outreach tied to each prospect's live company triggers.",
    icon: Send,
  },
  {
    id: "workflows",
    index: "04",
    title: "Automate Workflows",
    subtitle: "Executes follow-ups & keeps pipeline updated",
    statusTag: "Executed",
    outputSummary:
      "Dispatched follow-ups, synced CRM records, and queued next-best actions.",
    icon: Workflow,
  },
];

const AaryaShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % AARYA_STAGES.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentStage = AARYA_STAGES[activeIndex];

  return (
    <div
      className="rounded-2xl border border-slate-200/90 bg-white shadow-[0_16px_48px_-18px_rgba(11,28,45,0.1)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-[#FF7A18]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-[#0B1C2D]">
              AARYA
            </p>
            <p className="text-[11px] text-slate-500">
              Autonomous GTM Engine
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Running
        </span>
      </div>

      {/* 4-Stage Pipeline */}
      <div className="space-y-2 p-4 sm:p-5">
        {AARYA_STAGES.map((stage, index) => {
          const Icon = stage.icon;
          const isActive = index === activeIndex;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={isActive}
              className={cn(
                "w-full rounded-xl border px-4 py-3 text-left transition-all duration-200",
                isActive
                  ? "border-[#FF7A18]/40 bg-orange-50/70 shadow-sm"
                  : "border-slate-200/70 bg-[#FAFBFD] hover:border-slate-300 hover:bg-white"
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                    isActive
                      ? "border-[#FF7A18]/30 bg-white text-[#FF7A18]"
                      : "border-slate-200/80 bg-white text-slate-500"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-400">
                      {stage.index}
                    </span>
                    <span className="font-display text-sm font-semibold text-[#0B1C2D]">
                      {stage.title}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {stage.subtitle}
                  </p>
                </div>

                <CheckCircle2
                  className={cn(
                    "h-4 w-4 shrink-0 transition-colors",
                    isActive ? "text-[#FF7A18]" : "text-slate-300"
                  )}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Output Preview Box */}
      <div className="border-t border-slate-100 bg-[#FAFBFD] px-5 py-4 sm:px-6 rounded-b-2xl">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Latest Action
          </span>
          <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[11px] font-medium text-[#C25400]">
            {currentStage.statusTag}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
          {currentStage.outputSummary}
        </p>
      </div>
    </div>
  );
};

export default AaryaShowcase;
