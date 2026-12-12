"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { ensureGsapScrollTrigger } from "@/lib/gsap";

const GUIDE_LINES: { id: string; line: string }[] = [
  { id: "hero", line: "Scroll to walk with me through Anurag's story!" },
  { id: "about", line: "01 · Meet Anurag — B.Tech student & founder." },
  { id: "education", line: "02 · Academics: B.Tech, Class 12 & Class 10." },
  { id: "experience", line: "03 · Building Orvylio from first principles." },
  { id: "projects", line: "04 · Orvylio, LOCALINK & LegalLens." },
  { id: "achievements", line: "05 · Eureka 1st, SIH Top 50 & State Science." },
  { id: "certificates", line: "06 · Open the 3D Credential Book!" },
  { id: "skills", line: "07 · Early-stage learning tracks." },
  { id: "resume", line: "Preview or export the structured CV." },
  { id: "contact", line: "08 · Say hello — routes straight to Gmail!" },
];

export function PortfolioRobotGuide() {
  const [dismissed, setDismissed] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [activeChapterId, setActiveChapterId] = useState("hero");
  const [facing, setFacing] = useState<1 | -1>(1);
  const [onRightHalf, setOnRightHalf] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [happy, setHappy] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const bodyGroupRef = useRef<SVGGElement>(null);
  const headGroupRef = useRef<SVGGElement>(null);
  const leftLegRef = useRef<SVGGElement>(null);
  const rightLegRef = useRef<SVGGElement>(null);
  const leftArmRef = useRef<SVGGElement>(null);
  const rightArmRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);
  const speedTrailRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Periodic natural eye blink
  useEffect(() => {
    if (reducedMotion || dismissed) return;
    const interval = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 140);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [reducedMotion, dismissed]);

  // Track active chapter
  useEffect(() => {
    if (dismissed) return;
    const { ScrollTrigger } = ensureGsapScrollTrigger();
    const triggers: ScrollTrigger[] = [];

    GUIDE_LINES.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 50%",
          end: "bottom 50%",
          onEnter: () => setActiveChapterId(id),
          onEnterBack: () => setActiveChapterId(id),
        })
      );
    });

    return () => triggers.forEach((t) => t.kill());
  }, [dismissed]);

  // Free-roaming scroll-driven horizontal travel + ground-gripping stride animation
  useEffect(() => {
    if (dismissed) return;

    let currentX = 20;
    let currentBottom = 78;
    let walkPhase = 0;
    let lastTime = performance.now();
    let rafId = 0;
    let lastHalfFlag = false;

    const getTargets = () => {
      const vw = window.innerWidth;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollY = window.scrollY;
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      const minX = 16;
      const maxX = Math.max(minX + 40, vw - 86);
      const targetX = minX + progress * (maxX - minX);

      // Float cleanly above Hero bottom buttons at y=0, then walk along bottom edge
      const heroClear = Math.max(0, 1 - scrollY / 260);
      const targetBottom = 10 + heroClear * 68;

      return { targetX, targetBottom, vw };
    };

    // Initialize position cleanly
    const init = getTargets();
    currentX = init.targetX;
    currentBottom = init.targetBottom;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
      const dtNorm = dt * 60;
      lastTime = now;

      const { targetX, targetBottom, vw } = getTargets();

      if (reducedMotion) {
        if (containerRef.current) {
          containerRef.current.style.transform = `translate3d(${targetX.toFixed(1)}px, ${(-targetBottom).toFixed(1)}px, 0)`;
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      const prevX = currentX;
      const followRate = Math.min(1, 0.14 * dtNorm);
      currentX += (targetX - currentX) * followRate;
      currentBottom += (targetBottom - currentBottom) * followRate;

      const dx = currentX - prevX;
      const absDx = Math.abs(dx);

      if (dx > 0.18) setFacing(1);
      else if (dx < -0.18) setFacing(-1);

      const isRight = currentX > vw * 0.52;
      if (isRight !== lastHalfFlag) {
        lastHalfFlag = isRight;
        setOnRightHalf(isRight);
      }

      // Ground-gripping stride: leg phase matches real horizontal movement across the page
      if (absDx > 0.08) {
        walkPhase += absDx * 0.16;
      }

      const speedRatio = Math.min(1, absDx / 6.5);

      if (containerRef.current) {
        containerRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${(-currentBottom).toFixed(2)}px, 0)`;
      }

      const legSwing = Math.sin(walkPhase) * 30 * speedRatio;
      const armSwing = Math.sin(walkPhase) * 26 * speedRatio;
      const stepBounce =
        speedRatio > 0.04
          ? -Math.abs(Math.sin(walkPhase)) * 5 * speedRatio
          : Math.sin(now * 0.0032) * 1.6;
      const leanDeg = Math.min(14, speedRatio * 12);

      if (bodyGroupRef.current) {
        bodyGroupRef.current.setAttribute(
          "transform",
          `translate(0, ${stepBounce.toFixed(2)}) rotate(${leanDeg.toFixed(2)}, 32, 46)`
        );
      }
      if (headGroupRef.current) {
        const headNod =
          speedRatio > 0.04
            ? Math.cos(walkPhase * 2) * 3 * speedRatio
            : Math.sin(now * 0.0024) * 2.2;
        headGroupRef.current.setAttribute(
          "transform",
          `rotate(${headNod.toFixed(2)}, 32, 24)`
        );
      }
      if (leftLegRef.current) {
        leftLegRef.current.setAttribute(
          "transform",
          `rotate(${legSwing.toFixed(2)}, 26, 52)`
        );
      }
      if (rightLegRef.current) {
        rightLegRef.current.setAttribute(
          "transform",
          `rotate(${(-legSwing).toFixed(2)}, 38, 52)`
        );
      }
      if (leftArmRef.current) {
        leftArmRef.current.setAttribute(
          "transform",
          `rotate(${(-armSwing).toFixed(2)}, 18, 36)`
        );
      }
      if (rightArmRef.current) {
        rightArmRef.current.setAttribute(
          "transform",
          `rotate(${armSwing.toFixed(2)}, 46, 36)`
        );
      }
      if (shadowRef.current) {
        const shadowScale = 1 - Math.abs(stepBounce) * 0.04;
        shadowRef.current.setAttribute("rx", (16 * shadowScale).toFixed(2));
      }
      if (speedTrailRef.current) {
        speedTrailRef.current.style.opacity = String(
          Math.max(0, (speedRatio - 0.2) * 0.95).toFixed(2)
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, dismissed]);

  if (dismissed) return null;

  const currentMessage =
    GUIDE_LINES.find((g) => g.id === activeChapterId)?.line ??
    GUIDE_LINES[0].line;

  const handleStepNext = () => {
    setHappy(true);
    window.setTimeout(() => setHappy(false), 900);

    const currIdx = GUIDE_LINES.findIndex((g) => g.id === activeChapterId);
    const next = GUIDE_LINES[(currIdx + 1) % GUIDE_LINES.length];
    const target = document.getElementById(next.id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      ref={containerRef}
      aria-label="Portfolio Robot Guide"
      className="no-print pointer-events-none fixed bottom-0 left-0 z-40 will-change-transform"
      style={{ transform: "translate3d(20px, -78px, 0)" }}
    >
      <div className="group relative flex flex-col items-center">
        {/* Floating Speech Bubble hovering above the walking robot */}
        {bubbleOpen && (
          <div
            className={`glass-panel pointer-events-auto absolute bottom-[68px] w-[210px] rounded-2xl border-white/15 bg-[#090b14]/90 px-3.5 py-2.5 text-xs text-[#dce2f7] shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:w-[240px] ${
              onRightHalf
                ? "right-0 rounded-br-sm"
                : "left-0 rounded-bl-sm"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <p className="leading-snug">{currentMessage}</p>
              <button
                type="button"
                onClick={() => setBubbleOpen(false)}
                aria-label="Hide guide message"
                className="mt-0.5 shrink-0 cursor-pointer text-[#6c7491] transition hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleStepNext}
              className="mt-1.5 cursor-pointer font-mono text-[10px] tracking-wider text-purple-300 uppercase transition hover:text-white"
            >
              Next stop →
            </button>
          </div>
        )}

        {/* Free-standing Transparent Walking Robot (No static card box) */}
        <button
          type="button"
          onClick={() => {
            if (!bubbleOpen) {
              setBubbleOpen(true);
            } else {
              handleStepNext();
            }
          }}
          onDoubleClick={() => setDismissed(true)}
          title="Click for next section · Double-click to hide guide"
          aria-label="Walking robot guide — click to jump to next section"
          className="pointer-events-auto relative h-16 w-16 cursor-pointer focus:outline-none sm:h-[70px] sm:w-[70px]"
        >
          <svg
            viewBox="0 0 64 68"
            className="h-full w-full overflow-visible drop-shadow-[0_10px_22px_rgba(0,0,0,0.85)]"
            style={{
              transform: `scaleX(${facing})`,
              transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <defs>
              <linearGradient id="botShell" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#232842" />
                <stop offset="100%" stopColor="#0b0d17" />
              </linearGradient>
              <linearGradient id="botTrim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            {/* Speed lines when moving quickly */}
            <g ref={speedTrailRef} style={{ opacity: 0 }}>
              <line x1="0" y1="30" x2="10" y2="30" stroke="#60a5fa" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="-2" y1="38" x2="8" y2="38" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="2" y1="46" x2="11" y2="46" stroke="#f472b6" strokeWidth="1.6" strokeLinecap="round" />
            </g>

            {/* Ground shadow */}
            <ellipse
              ref={shadowRef}
              cx="32"
              cy="63"
              rx="16"
              ry="3.2"
              fill="rgba(0,0,0,0.65)"
            />

            <g ref={bodyGroupRef}>
              {/* Back Leg */}
              <g ref={leftLegRef}>
                <rect
                  x="23"
                  y="49"
                  width="6"
                  height="11"
                  rx="3"
                  fill="#181b2e"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1"
                />
                <rect x="22" y="57" width="9" height="4" rx="2" fill="url(#botTrim)" />
              </g>

              {/* Back Arm */}
              <g ref={leftArmRef}>
                <rect
                  x="14"
                  y="34"
                  width="5"
                  height="12"
                  rx="2.5"
                  fill="#1a1e33"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1"
                />
              </g>

              {/* Torso */}
              <rect
                x="19"
                y="32"
                width="26"
                height="19"
                rx="7"
                fill="url(#botShell)"
                stroke="url(#botTrim)"
                strokeWidth="1.5"
              />
              <circle cx="32" cy="41.5" r="4" fill="rgba(139,92,246,0.28)" />
              <circle cx="32" cy="41.5" r="2" fill="#a78bfa" />

              {/* Front Leg */}
              <g ref={rightLegRef}>
                <rect
                  x="35"
                  y="49"
                  width="6"
                  height="11"
                  rx="3"
                  fill="#232842"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1"
                />
                <rect x="34" y="57" width="9" height="4" rx="2" fill="url(#botTrim)" />
              </g>

              {/* Head & Antenna */}
              <g ref={headGroupRef}>
                <line
                  x1="32"
                  y1="10"
                  x2="32"
                  y2="4"
                  stroke="#a78bfa"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx="32" cy="3.5" r="2.6" fill="#f472b6" />

                <rect
                  x="15"
                  y="10"
                  width="34"
                  height="21"
                  rx="9"
                  fill="url(#botShell)"
                  stroke="url(#botTrim)"
                  strokeWidth="1.6"
                />
                <rect
                  x="19"
                  y="14"
                  width="26"
                  height="12"
                  rx="5.5"
                  fill="#05060b"
                />

                {happy ? (
                  <>
                    <path
                      d="M 24 20 Q 26.5 17 29 20"
                      fill="none"
                      stroke="#60a5fa"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 35 20 Q 37.5 17 40 20"
                      fill="none"
                      stroke="#60a5fa"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </>
                ) : blinking ? (
                  <>
                    <line x1="24" y1="20" x2="29" y2="20" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
                    <line x1="35" y1="20" x2="40" y2="20" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <circle cx="26.5" cy="20" r="2.3" fill="#60a5fa" />
                    <circle cx="37.5" cy="20" r="2.3" fill="#60a5fa" />
                  </>
                )}
              </g>

              {/* Front Arm */}
              <g ref={rightArmRef}>
                <rect
                  x="45"
                  y="34"
                  width="5"
                  height="12"
                  rx="2.5"
                  fill="#232842"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1"
                />
              </g>
            </g>
          </svg>
        </button>

        {/* Dismiss button on hover */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close robot guide"
          className="pointer-events-auto absolute -top-1 -right-1 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#090b14] text-[#8b93b3] opacity-0 transition group-hover:opacity-100 hover:text-white"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
