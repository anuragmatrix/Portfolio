"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Download, ChevronDown, Sparkles } from "lucide-react";
import type { HeroSequenceConfig, ProfileData } from "@/types/portfolio";
import { CursorFollowText } from "@/components/ui/MotionPrimitives";
import { ensureGsapScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

function buildFrameUrl(seq: HeroSequenceConfig, frameNumber: number): string {
  const clamped = Math.min(seq.frameCount, Math.max(1, frameNumber));
  const padded = String(clamped).padStart(seq.padLength, "0");
  return `${seq.basePath}/${seq.prefix}${padded}.${seq.extension}`;
}

export function HeroSection({ profile }: { profile: ProfileData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentIdxRef = useRef<number>(0);

  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const headlineStageRef = useRef<HTMLDivElement>(null);
  const storyStageRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);

  const seq = profile.heroSequence;
  const startFrame = Math.max(1, seq.startFrame ?? 1);
  const totalPlayableFrames = Math.max(1, seq.frameCount - startFrame + 1);
  const firstFrameSrc = buildFrameUrl(seq, startFrame);
  const posterSrc = buildFrameUrl(seq, seq.posterFrame);

  const drawFrame = (idx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const clamped = Math.max(0, Math.min(totalPlayableFrames - 1, Math.round(idx)));
    let img = framesRef.current[clamped];

    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < totalPlayableFrames; offset++) {
        const next = framesRef.current[clamped + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
        const prev = framesRef.current[clamped - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let drawW = cw;
    let drawH = ch;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
      offsetY = (ch - drawH) * 0.36;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
      offsetX = (cw - drawW) * 0.5;
    }

    ctx.fillStyle = "#050508";
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;
    framesRef.current = new Array(totalPlayableFrames).fill(null);

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.floor(rect.width * dpr));
      const targetH = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        drawFrame(currentIdxRef.current);
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    const loadFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled || framesRef.current[idx]) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";
        img.src = buildFrameUrl(seq, startFrame + idx);
        img.onload = () => {
          if (!cancelled) {
            framesRef.current[idx] = img;
            if (Math.abs(idx - currentIdxRef.current) <= 2 || idx === 0) {
              drawFrame(currentIdxRef.current);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    const preload = async () => {
      await Promise.all([loadFrame(0), loadFrame(totalPlayableFrames - 1)]);

      const stride: number[] = [];
      for (let i = 0; i < totalPlayableFrames; i += 6) {
        stride.push(i);
      }
      await Promise.all(stride.map((idx) => loadFrame(idx)));

      const rest: number[] = [];
      for (let i = 0; i < totalPlayableFrames; i++) {
        if (!framesRef.current[i]) rest.push(i);
      }
      for (let i = 0; i < rest.length; i += 8) {
        if (cancelled) break;
        await Promise.all(rest.slice(i, i + 8).map((idx) => loadFrame(idx)));
      }
    };

    preload();

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resizeCanvas);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seq, startFrame, totalPlayableFrames]);

  useEffect(() => {
    if (reducedMotion) return;
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const { gsap, ScrollTrigger } = ensureGsapScrollTrigger();
    const state = { frame: 0 };

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          state,
          {
            frame: totalPlayableFrames - 1,
            ease: "none",
            duration: 1,
            onUpdate: () => {
              const target = Math.round(state.frame);
              if (target !== currentIdxRef.current) {
                currentIdxRef.current = target;
                drawFrame(target);
              }
            },
          },
          0
        );

        if (scrollHintRef.current) {
          tl.to(scrollHintRef.current, { opacity: 0, y: 10, duration: 0.14 }, 0);
        }

        // Clean crossfade from headline stage to intro story beat
        if (headlineStageRef.current) {
          tl.to(
            headlineStageRef.current,
            { opacity: 0, y: -28, duration: 0.24, ease: "power2.in" },
            0.22
          );
        }

        if (storyStageRef.current) {
          tl.fromTo(
            storyStageRef.current,
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.26, ease: "power3.out" },
            0.38
          );
        }

        // Gentle scale-down transition into Section 01
        if (canvasWrapRef.current) {
          tl.to(
            canvasWrapRef.current,
            {
              scale: 0.94,
              borderRadius: "28px",
              duration: 0.24,
              ease: "power2.inOut",
            },
            0.76
          );
        }
      });

      ScrollTrigger.refresh();
    }, sectionEl);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, totalPlayableFrames]);

  if (reducedMotion) {
    return (
      <section
        id="hero"
        className="relative flex min-h-[100dvh] items-end overflow-hidden bg-[#050508] pt-28 pb-16"
      >
        <div className="pointer-events-none absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={posterSrc}
            alt={profile.photo.alt}
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tracking-widest text-purple-300 uppercase">
            Founder of Orvylio · B.Tech Engineering Student
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-5xl font-bold tracking-tight uppercase sm:text-7xl">
            <span className="text-gradient-brand">{profile.name}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d4daf0] sm:text-lg">
            {profile.heroIntro}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#050508]"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/#resume"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-6 py-3 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Resume
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[210vh] md:h-[240vh] w-full bg-[#050508]"
      aria-label="Anurag Gupta — Interactive Hero"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* Scroll-scrubbed canvas container */}
        <div
          ref={canvasWrapRef}
          className="relative h-full w-full overflow-hidden bg-[#050508] will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={firstFrameSrc}
            alt={profile.photo.alt}
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          <canvas
            ref={canvasRef}
            aria-label={profile.photo.alt}
            className="relative z-10 block h-full w-full"
          />

          {/* Clean editorial readability scrims (no boxy cards) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#050508] via-[#050508]/25 to-[#050508]/55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-full bg-gradient-to-r from-[#050508]/80 via-[#050508]/25 to-transparent md:w-2/3"
          />
        </div>

        {/* Initial Hero Stage (0% -> 35% scroll) */}
        <div
          ref={headlineStageRef}
          className="pointer-events-none absolute inset-x-0 bottom-20 z-30 mx-auto max-w-6xl px-4 sm:bottom-24 sm:px-6 lg:px-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-purple-200 uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-rose-400" />
            <span>Founder of Orvylio · SVIET (IKGPTU)</span>
          </div>

          <CursorFollowText
            rangeX={22}
            rangeY={12}
            maxTiltX={12}
            maxTiltY={16}
            depthZ={36}
          >
            <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-[clamp(2.75rem,8vw,6.25rem)] leading-[0.95] font-bold tracking-tight uppercase">
              <span className="block text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)]">
                {profile.name.split(" ")[0]}
              </span>
              <span className="text-gradient-brand block drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)]">
                {profile.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>
          </CursorFollowText>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#d4daf0] sm:text-base">
            {profile.tagline}
          </p>
        </div>

        {/* Mid-to-Late Hero Story Beat (40% -> 100% scroll) */}
        <div
          ref={storyStageRef}
          className="pointer-events-none absolute inset-x-0 bottom-24 z-30 mx-auto max-w-6xl px-4 opacity-0 sm:bottom-28 sm:px-6 lg:px-8"
        >
          <div className="max-w-xl">
            <div className="flex flex-wrap gap-2">
              {profile.identities.slice(0, 3).map((identity) => (
                <span
                  key={identity}
                  className="rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] text-[#e5e9ff] backdrop-blur-md"
                >
                  {identity}
                </span>
              ))}
            </div>
            <p className="mt-4 text-base leading-relaxed text-white/95 drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] sm:text-xl">
              {profile.heroIntro}
            </p>
          </div>
        </div>

        {/* Always-accessible clean bottom dock */}
        <div className="absolute inset-x-0 bottom-6 z-40 mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:bottom-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#050508] shadow-lg transition hover:bg-purple-100 sm:text-sm"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={profile.resume.pdfUrl ?? "/#resume"}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-purple-400/50 hover:bg-white/10 sm:text-sm"
            >
              <Download className="h-4 w-4 text-purple-300" />
              {profile.resume.pdfUrl ? "Download Resume" : "Resume"}
            </Link>
          </div>

          <div
            ref={scrollHintRef}
            className="hidden items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 font-mono text-[11px] tracking-widest text-white/90 uppercase backdrop-blur-md sm:inline-flex"
          >
            <span>Scroll</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-purple-300" />
          </div>
        </div>
      </div>
    </section>
  );
}
