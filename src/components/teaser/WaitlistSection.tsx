import type { FormEvent, RefObject } from "react";
import { ArrowRight, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import type { WaitlistController } from "@/hooks/useWaitlist";
import Reveal from "./Reveal";

interface WaitlistSectionProps {
  inputRef: RefObject<HTMLInputElement>;
  waitlist: WaitlistController;
}

const WaitlistSection = ({ inputRef, waitlist }: WaitlistSectionProps) => {
  const {
    email,
    setEmail,
    error,
    clearError,
    isSubmitting,
    submittedEmail,
    alreadyRegistered,
    submitEmail,
    resetSubmission,
  } = waitlist;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void submitEmail(inputRef);
  };

  return (
    <section
      id="waitlist"
      className="bg-white py-20 sm:py-28 px-4 sm:px-6 scroll-mt-20"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white via-white to-[#FFF7F1] px-6 py-12 text-center shadow-[0_24px_70px_-24px_rgba(11,28,45,0.12)] sm:px-12 sm:py-16">
            {/* Soft warm glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[480px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,122,24,0.12),transparent_70%)] blur-2xl"
            />

            <div className="relative z-10 mx-auto max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF7A18]/25 bg-orange-50 px-3 py-1 text-xs font-medium text-[#C25400]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF7A18]" />
                Early Access
              </span>

              <h2 className="mt-5 font-display text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[#0B1C2D] sm:text-[36px] lg:text-[42px]">
                Less busywork. More pipeline.
              </h2>

              <p className="mt-3.5 text-[15px] leading-[1.6] text-slate-600 sm:text-[16px]">
                Be among the first to experience the next generation of GTM.
              </p>

              {submittedEmail ? (
                <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-6 py-5 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0B1C2D]">
                    {alreadyRegistered
                      ? "You're already on the early access list"
                      : "You're on the list"}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    <span className="font-medium text-[#0B1C2D]">
                      {submittedEmail}
                    </span>{" "}
                    — We&apos;ll reach out as soon as early access opens.
                  </p>
                  <button
                    type="button"
                    onClick={() => resetSubmission(inputRef)}
                    className="mt-3 text-xs font-medium text-slate-500 underline underline-offset-4 transition-colors hover:text-[#0B1C2D]"
                  >
                    Register another email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8">
                  <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm transition-colors focus-within:border-[#FF7A18]/60 sm:flex-row sm:items-center">
                    <label htmlFor="waitlist-email-bottom" className="sr-only">
                      Enter your work email
                    </label>
                    <input
                      ref={inputRef}
                      id="waitlist-email-bottom"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearError();
                      }}
                      placeholder="Enter your work email"
                      aria-invalid={Boolean(error)}
                      className="h-11 flex-1 bg-transparent px-3.5 text-sm text-[#0B1C2D] placeholder:text-slate-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FF7A18] px-5 font-display text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(255,122,24,0.5)] transition-all hover:bg-[#EA6B0E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A18] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Joining...</span>
                        </>
                      ) : (
                        <>
                          <span>Join the Waitlist</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mt-2.5 text-xs font-medium text-rose-600"
                    >
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WaitlistSection;
