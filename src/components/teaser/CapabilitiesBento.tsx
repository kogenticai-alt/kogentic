import {
  Check,
  Radar,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

interface CapabilityItem {
  title: string;
  description: string;
  icon: typeof Radar;
  spanClass: string;
  visual: "signal" | "timing" | "nodes" | "shield" | "curve";
}

const CAPABILITIES: CapabilityItem[] = [
  {
    title: "Discover Smarter",
    description: "Find the right accounts before your competitors do.",
    icon: Radar,
    spanClass: "lg:col-span-2",
    visual: "signal",
  },
  {
    title: "Engage Better",
    description: "Deliver personalized outreach at the right moment.",
    icon: Sparkles,
    spanClass: "lg:col-span-2",
    visual: "timing",
  },
  {
    title: "Automate More",
    description: "Turn repetitive tasks into intelligent workflows.",
    icon: Workflow,
    spanClass: "lg:col-span-2",
    visual: "nodes",
  },
  {
    title: "Stay Ahead",
    description: "Uncover hidden opportunities and pipeline risks.",
    icon: ShieldAlert,
    spanClass: "lg:col-span-3",
    visual: "shield",
  },
  {
    title: "Grow Predictably",
    description: "Make every GTM decision more informed.",
    icon: TrendingUp,
    spanClass: "md:col-span-2 lg:col-span-3",
    visual: "curve",
  },
];

const CapabilityVisual = ({ type }: { type: CapabilityItem["visual"] }) => {
  switch (type) {
    case "signal":
      return (
        <div className="mt-6 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FF7A18]" />
              <span className="text-xs font-medium text-[#0B1C2D]">
                CloudScale
              </span>
            </div>
            <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-[#C25400]">
              98% Fit
            </span>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-500">
            Pricing intent spike · Ready before competitors
          </p>
        </div>
      );

    case "timing":
      return (
        <div className="mt-6 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#0B1C2D]">
              Tailored Message
            </span>
            <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
              Optimal Timing
            </span>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5">
            <span className="h-1.5 flex-1 rounded-full bg-slate-100" />
            <span className="h-1.5 w-14 rounded-full bg-[#FF7A18]" />
            <span className="h-1.5 w-8 rounded-full bg-slate-100" />
          </div>
        </div>
      );

    case "nodes":
      return (
        <div className="mt-6 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
              <span className="rounded-md bg-slate-100 px-2 py-0.5">Signal</span>
              <span className="text-slate-300">→</span>
              <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[#C25400]">
                AARYA
              </span>
              <span className="text-slate-300">→</span>
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-emerald-700">
                <Check className="h-2.5 w-2.5" />
                Synced
              </span>
            </div>
          </div>
        </div>
      );

    case "shield":
      return (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-[#0B1C2D]">
              Pipeline Health Monitor
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
              2 Opportunities
            </span>
            <span className="rounded-md border border-orange-200 bg-orange-50 px-2.5 py-0.5 text-[11px] font-medium text-[#C25400]">
              1 Risk Flagged
            </span>
          </div>
        </div>
      );

    case "curve":
      return (
        <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-sm">
          <div>
            <span className="text-xs font-medium text-[#0B1C2D]">
              Forecast Confidence
            </span>
            <p className="text-[11px] text-slate-500">
              Informed GTM trajectory
            </p>
          </div>
          <svg
            viewBox="0 0 120 32"
            className="h-8 w-28 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="teaser-saas-curve"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#FF7A18" />
              </linearGradient>
            </defs>
            <path
              d="M4 26 C 30 24, 50 18, 70 13 C 88 9, 102 6, 114 4"
              fill="none"
              stroke="url(#teaser-saas-curve)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="114" cy="4" r="3.5" fill="#FF7A18" />
          </svg>
        </div>
      );
  }
};

const CapabilitiesBento = () => {
  return (
    <section
      id="capabilities"
      className="bg-white py-20 sm:py-28 px-4 sm:px-6 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A18]" />
              Unified Platform
            </span>
            <h2 className="mt-4 font-display text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[#0B1C2D] sm:text-[36px] lg:text-[42px]">
              Everything your GTM needs.{" "}
              <span className="text-slate-500">Finally, together.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={idx * 60}
                className={cn(item.spanClass, "h-full")}
              >
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-[#F8FAFC] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-[0_18px_42px_-16px_rgba(11,28,45,0.1)]">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#FF7A18] shadow-sm transition-colors group-hover:border-[#FF7A18]/30 group-hover:bg-orange-50/70">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-5 font-display text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#0B1C2D] sm:text-[19px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-slate-600 sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>

                  <CapabilityVisual type={item.visual} />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesBento;
