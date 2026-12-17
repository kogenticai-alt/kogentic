import { useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Play,
  Sparkles,
} from "lucide-react";
import kogenticLogo from "@/assets/kogentic-logo.png";
import { useWaitlist } from "@/hooks/useWaitlist";
import Reveal from "@/components/teaser/Reveal";
import ProductVideoShowcase from "@/components/teaser/ProductVideoShowcase";
import AaryaShowcase from "@/components/teaser/AaryaShowcase";
import CapabilitiesBento from "@/components/teaser/CapabilitiesBento";
import WaitlistSection from "@/components/teaser/WaitlistSection";

const DISCONNECTED_TOOLS = [
  "CRM",
  "Prospecting",
  "Enrichment",
  "Sequencer",
  "Intent",
  "Dialer",
  "Analytics",
  "Spreadsheets",
  "Workflows",
  "Notes",
];

const UNIFIED_PILLARS = [
  "One intelligent platform.",
  "One powerful AI agent.",
  "Endless possibilities.",
];

const Teaser = () => {
  const heroInputRef = useRef<HTMLInputElement>(null);
  const bottomInputRef = useRef<HTMLInputElement>(null);
  const [playFilmSignal, setPlayFilmSignal] = useState(0);
  const waitlist = useWaitlist();

  const scrollToWaitlist = () => {
    const waitlistEl = document.getElementById("waitlist");
    if (waitlistEl) {
      waitlistEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.setTimeout(() => {
      bottomInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleWatchFilm = () => {
    const filmEl = document.getElementById("product-film");
    if (filmEl) {
      filmEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setPlayFilmSignal((prev) => prev + 1);
  };

  const handleHeroSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void waitlist.submitEmail(heroInputRef);
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1C2D] selection:bg-[#FF7A18]/20 selection:text-[#0B1C2D]">
      {/* Sticky Crisp White SaaS Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/75 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
          <a
            href="#top"
            aria-label="Kogentic Home"
            className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A18] rounded-md"
          >
            <img
              src={kogenticLogo}
              alt="Kogentic"
              className="h-7 w-auto sm:h-8"
            />
          </a>

          <nav
            aria-label="Teaser navigation"
            className="hidden items-center gap-8 md:flex"
          >
            <a
              href="#product-film"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1C2D]"
            >
              Product Film
            </a>
            <a
              href="#aarya"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1C2D]"
            >
              Meet AARYA
            </a>
            <a
              href="#capabilities"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1C2D]"
            >
              Capabilities
            </a>
            <a
              href="#why-kogentic"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1C2D]"
            >
              Why Kogentic
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToWaitlist}
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#0B1C2D] px-4 py-2 font-display text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#132C46] sm:px-5 sm:text-sm"
          >
            <span>Get Early Access</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-white px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:pt-24">
          {/* Whisper-faint architectural grid & warm top halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_at_top,rgba(255,122,24,0.08),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
          />

          <div className="relative mx-auto max-w-5xl text-center">
            {/* Pill Badge */}
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF7A18] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF7A18]" />
              </span>
              <span className="text-xs font-medium text-slate-600">
                Coming Soon · Your Agentic GTM Operating System
              </span>
            </div>

            {/* SaaS Display Headline */}
            <h1 className="animate-fade-up-delay-1 mx-auto mt-7 max-w-3xl font-display text-[38px] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0B1C2D] sm:text-[50px] lg:text-[60px]">
              The future of GTM is{" "}
              <span className="bg-gradient-to-r from-[#FF7A18] to-[#EA6B0E] bg-clip-text text-transparent">
                agentic.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="animate-fade-up-delay-2 mx-auto mt-5 max-w-2xl text-[16px] leading-[1.6] text-slate-600 sm:text-[18px]">
              Imagine an entire GTM engine that thinks, plans, and acts for you.{" "}
              <span className="font-medium text-[#0B1C2D]">
                Less manual work. Fewer tools. More pipeline.
              </span>
            </p>

            {/* Inline Hero Waitlist Form */}
            <div className="animate-fade-up-delay-3 mx-auto mt-8 max-w-lg">
              {waitlist.submittedEmail ? (
                <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800 sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>
                    {waitlist.alreadyRegistered
                      ? "Already on the list:"
                      : "You're on the list:"}{" "}
                    <strong className="font-semibold">
                      {waitlist.submittedEmail}
                    </strong>
                  </span>
                </div>
              ) : (
                <form onSubmit={handleHeroSubmit} noValidate>
                  <div className="flex flex-col gap-2 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-[0_12px_36px_-14px_rgba(11,28,45,0.14)] transition-colors focus-within:border-[#FF7A18]/60 sm:flex-row sm:items-center">
                    <label htmlFor="waitlist-email-hero" className="sr-only">
                      Enter your work email
                    </label>
                    <input
                      ref={heroInputRef}
                      id="waitlist-email-hero"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={waitlist.email}
                      onChange={(e) => {
                        waitlist.setEmail(e.target.value);
                        waitlist.clearError();
                      }}
                      placeholder="Enter your work email"
                      aria-invalid={Boolean(waitlist.error)}
                      className="h-11 flex-1 bg-transparent px-3.5 text-sm text-[#0B1C2D] placeholder:text-slate-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={waitlist.isSubmitting}
                      className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FF7A18] px-5 font-display text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(255,122,24,0.5)] transition-all hover:bg-[#EA6B0E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A18] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60"
                    >
                      {waitlist.isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Joining...</span>
                        </>
                      ) : (
                        <>
                          <span>Get Early Access</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  </div>
                  {waitlist.error && (
                    <p
                      role="alert"
                      className="mt-2.5 text-xs font-medium text-rose-600"
                    >
                      {waitlist.error}
                    </p>
                  )}
                </form>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                <button
                  type="button"
                  onClick={handleWatchFilm}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0B1C2D] transition-colors hover:text-[#FF7A18]"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-50 text-[#FF7A18]">
                    <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                  </span>
                  <span>Watch product film (2:57)</span>
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Early access rolling out soon</span>
              </div>
            </div>

            {/* Flagship Product Film Stage */}
            <div
              id="product-film"
              className="animate-fade-up-delay-3 mt-12 scroll-mt-24 sm:mt-14"
            >
              <ProductVideoShowcase playRequestSignal={playFilmSignal} />
            </div>
          </div>
        </section>

        {/* MEET AARYA SECTION */}
        <section
          id="aarya"
          className="border-y border-slate-200/75 bg-[#F8FAFC] py-20 sm:py-28 px-4 sm:px-6 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <Reveal>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF7A18]/25 bg-orange-50 px-3 py-1 text-xs font-medium text-[#C25400]">
                    <Sparkles className="h-3.5 w-3.5 text-[#FF7A18]" />
                    Meet Your AI Agent
                  </span>

                  <h2 className="mt-4 font-display text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[#0B1C2D] sm:text-[36px] lg:text-[42px]">
                    Meet AARYA.
                  </h2>

                  <p className="mt-2.5 font-display text-[18px] font-semibold tracking-[-0.015em] text-slate-700 sm:text-[20px]">
                    Your AI agent. Your GTM advantage.
                  </p>

                  <p className="mt-5 text-[15px] leading-[1.65] text-slate-600 sm:text-[16px]">
                    She understands your market, identifies opportunities, plans
                    outreach, automates workflows and helps you make better
                    decisions.
                  </p>

                  <div className="mt-7 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#FF7A18] bg-white px-5 py-4 shadow-sm">
                    <p className="font-display text-[16px] font-semibold text-[#0B1C2D] sm:text-[17px]">
                      She doesn&apos;t just answer.{" "}
                      <span className="text-[#FF7A18]">She acts.</span>
                    </p>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-6">
                <Reveal delay={100}>
                  <AaryaShowcase />
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES BENTO SECTION */}
        <CapabilitiesBento />

        {/* WHY KOGENTIC / CONSOLIDATION SECTION */}
        <section
          id="why-kogentic"
          className="border-y border-slate-200/75 bg-[#F8FAFC] py-20 sm:py-28 px-4 sm:px-6 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="font-display text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[#0B1C2D] sm:text-[36px] lg:text-[42px]">
                  Your team was built to sell.{" "}
                  <span className="text-slate-500">
                    Not to manage ten different tools.
                  </span>
                </h2>
                <p className="mt-4 text-[15px] leading-[1.6] text-slate-600 sm:text-[16px]">
                  We&apos;re building something that changes how sales and
                  marketing teams work, connect and grow.
                </p>
              </div>
            </Reveal>

            {/* Before vs After Comparison */}
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Left: Fragmented Stack */}
              <Reveal delay={60}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-white/60 p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Before
                      </span>
                      <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                        10 Disconnected Tools
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[19px] font-semibold text-slate-700">
                      Siloed data &amp; manual busywork
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-500">
                      Switching tabs, exporting CSVs, and stitching workflows
                      together slows down every rep.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {DISCONNECTED_TOOLS.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-slate-500 line-through decoration-slate-400"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Right: Unified Kogentic OS */}
              <Reveal delay={120}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_50px_-20px_rgba(11,28,45,0.12)] sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <img
                        src={kogenticLogo}
                        alt="Kogentic"
                        className="h-6 w-auto"
                      />
                      <span className="rounded-full border border-[#FF7A18]/25 bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#C25400]">
                        One Unified Agentic OS
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[19px] font-semibold text-[#0B1C2D]">
                      Connected intelligence from signal to pipeline
                    </h3>
                  </div>

                  <div className="mt-6 space-y-3">
                    {UNIFIED_PILLARS.map((pillar) => (
                      <div
                        key={pillar}
                        className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#FAFBFD] px-4 py-3"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[#FF7A18]">
                          <Check className="h-3 w-3" strokeWidth={2.75} />
                        </span>
                        <span className="font-display text-sm font-semibold text-[#0B1C2D] sm:text-[15px]">
                          {pillar}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* WAITLIST CTA SECTION */}
        <WaitlistSection inputRef={bottomInputRef} waitlist={waitlist} />
      </main>

      {/* CRISP WHITE FOOTER */}
      <footer className="border-t border-slate-200/80 bg-white px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <img src={kogenticLogo} alt="Kogentic" className="h-7 w-auto" />
            <p className="text-sm text-slate-500">
              Your Agentic GTM Operating System.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 sm:items-end">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-[#FF7A18] animate-pulse" />
              <span className="text-xs font-semibold text-[#0B1C2D]">
                Launching Soon.
              </span>
            </div>
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Kogentic. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Teaser;
