import { useCallback, useEffect, useRef, useState } from "react";
import {
  Maximize2,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import kogenticVideo from "@/assets/videos/kogentic.mp4";
import { cn } from "@/lib/utils";

interface ProductVideoShowcaseProps {
  playRequestSignal?: number;
}

const FILM_HIGHLIGHTS = [
  {
    step: "01 · Think",
    text: "Real-time market & buyer intent",
  },
  {
    step: "02 · Plan",
    text: "Context-aware multi-channel outreach",
  },
  {
    step: "03 · Act",
    text: "Autonomous GTM workflow execution",
  },
];

const ProductVideoShowcase = ({
  playRequestSignal = 0,
}: ProductVideoShowcaseProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inlineVideoRef = useRef<HTMLVideoElement>(null);
  const theaterVideoRef = useRef<HTMLVideoElement>(null);
  const prevSignalRef = useRef(0);

  const [isWatching, setIsWatching] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isTheaterOpen, setIsTheaterOpen] = useState(false);
  const [theaterStartTime, setTheaterStartTime] = useState(0);

  const startActiveWatch = useCallback((restartFromBeginning: boolean) => {
    const video = inlineVideoRef.current;
    setIsWatching(true);
    setIsMuted(false);

    if (!video) return;
    if (restartFromBeginning) {
      video.currentTime = 0;
    }
    video.muted = false;
    video.loop = false;
    video.play().catch(() => {
      // Fallback gracefully if browser blocks unmuted playback.
      video.muted = true;
      setIsMuted(true);
      video.play().catch(() => {});
    });
  }, []);

  // Triggered externally from Hero "Watch product film (2:57)" action.
  useEffect(() => {
    if (playRequestSignal > prevSignalRef.current) {
      prevSignalRef.current = playRequestSignal;
      startActiveWatch(!isWatching);
    }
  }, [playRequestSignal, startActiveWatch, isWatching]);

  // Ambient preview playback governed by viewport visibility and reduced-motion.
  useEffect(() => {
    if (isWatching || isTheaterOpen) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const container = containerRef.current;
    const video = inlineVideoRef.current;
    if (!container || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible) {
          video.muted = true;
          video.loop = true;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [isWatching, isTheaterOpen]);

  const toggleInlineMute = () => {
    const video = inlineVideoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const openTheater = () => {
    const inlineVideo = inlineVideoRef.current;
    const resumeTime = isWatching && inlineVideo ? inlineVideo.currentTime : 0;
    inlineVideo?.pause();
    setTheaterStartTime(resumeTime);
    setIsWatching(true);
    setIsMuted(false);
    setIsTheaterOpen(true);
  };

  const closeTheater = useCallback(() => {
    const theaterVideo = theaterVideoRef.current;
    const inlineVideo = inlineVideoRef.current;

    if (theaterVideo && inlineVideo) {
      const time = theaterVideo.currentTime;
      const muted = theaterVideo.muted;
      theaterVideo.pause();
      inlineVideo.currentTime = time;
      inlineVideo.muted = muted;
      setIsMuted(muted);
    } else {
      theaterVideo?.pause();
    }

    setIsTheaterOpen(false);
  }, []);

  // Lock body scroll & handle Escape while Theater Mode is open.
  useEffect(() => {
    if (!isTheaterOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeTheater();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isTheaterOpen, closeTheater]);

  return (
    <>
      <div ref={containerRef} className="mx-auto max-w-5xl">
        {/* Soft white-base SaaS outer bezel */}
        <div className="rounded-[24px] border border-slate-200/85 bg-slate-100/75 p-2 shadow-[0_32px_90px_-24px_rgba(11,28,45,0.18)]">
          <div className="overflow-hidden rounded-[18px] border border-slate-200/90 bg-white">
            {/* Top App Chrome Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-[#FAFBFD] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                </div>
                <div className="hidden h-3.5 w-px bg-slate-200 sm:block" />
                <span className="text-xs font-semibold tracking-tight text-[#0B1C2D]">
                  Kogentic OS · Product Film
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                  <Sparkles className="h-3 w-3 text-emerald-600" />
                  AARYA in Action
                </span>

                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600">
                  2:57
                </span>

                {isWatching && (
                  <button
                    type="button"
                    onClick={toggleInlineMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-slate-500" />
                        <span className="hidden sm:inline">Muted</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#FF7A18]" />
                        <span className="hidden sm:inline">Sound on</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={openTheater}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-[#0B1C2D] transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <Maximize2 className="h-3 w-3 text-slate-500" />
                  <span>Theater</span>
                </button>
              </div>
            </div>

            {/* 16:9 Cinema Stage */}
            <div className="relative aspect-video w-full bg-[#0B1C2D]">
              <video
                ref={inlineVideoRef}
                src={kogenticVideo}
                preload="metadata"
                playsInline
                muted={!isWatching || isMuted}
                loop={!isWatching}
                controls={isWatching}
                onVolumeChange={(e) => {
                  if (isWatching) {
                    setIsMuted(e.currentTarget.muted);
                  }
                }}
                className="h-full w-full object-cover"
              />

              {/* Ambient Preview Play Overlay */}
              {!isWatching && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 transition-colors hover:bg-slate-950/25">
                  <button
                    type="button"
                    onClick={() => startActiveWatch(true)}
                    aria-label="Watch Kogentic product film with sound"
                    className="group flex items-center gap-3.5 rounded-full border border-white/30 bg-white/90 py-2.5 pl-3 pr-5 shadow-[0_20px_50px_-10px_rgba(11,28,45,0.45)] backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A18] focus-visible:ring-offset-2"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF7A18] text-white shadow-[0_8px_20px_-4px_rgba(255,122,24,0.65)] transition-transform duration-300 group-hover:scale-105">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                    <span className="text-left">
                      <span className="block font-display text-sm font-bold text-[#0B1C2D]">
                        Watch Product Film
                      </span>
                      <span className="block text-[11px] font-medium text-slate-500">
                        2:57 · Sound on
                      </span>
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* Bottom 3-Column Feature Strip */}
            <div className="grid grid-cols-1 divide-y divide-slate-200/75 border-t border-slate-200/80 bg-[#FAFBFD] text-left sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {FILM_HIGHLIGHTS.map((item) => (
                <div key={item.step} className="px-4 py-3.5 sm:px-5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C25400]">
                    {item.step}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Theater Mode Lightbox */}
      {isTheaterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Kogentic Product Film Theater"
          onClick={closeTheater}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050C15]/85 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#081322] shadow-2xl"
            )}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#FF7A18]" />
                <span className="font-display text-xs font-semibold text-white sm:text-sm">
                  Kogentic OS · Product Film
                </span>
              </div>
              <button
                type="button"
                onClick={closeTheater}
                aria-label="Close theater mode"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <video
                ref={theaterVideoRef}
                src={kogenticVideo}
                controls
                autoPlay
                playsInline
                onLoadedMetadata={(e) => {
                  if (theaterStartTime > 0) {
                    e.currentTarget.currentTime = theaterStartTime;
                  }
                  e.currentTarget.play().catch(() => {});
                }}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductVideoShowcase;
