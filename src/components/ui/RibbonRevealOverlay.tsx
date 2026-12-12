"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Scissors, Sparkles } from "lucide-react";
import type { ProfileData } from "@/types/portfolio";

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function getHasHashSnapshot() {
  return Boolean(window.location.hash);
}

function getHasHashServerSnapshot() {
  return false;
}

interface ClothNode {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
  pinned: boolean;
  restRatio: number;
}

interface ClothConstraint {
  a: number;
  b: number;
  rest: number;
  stiffness: number;
}

interface SilkPanel {
  cols: number;
  rows: number;
  nodes: ClothNode[];
  constraints: ClothConstraint[];
  side: "left" | "right";
  foldPhase: number[];
}

function createSilkPanel(
  side: "left" | "right",
  width: number,
  height: number,
  cols: number,
  rows: number
): SilkPanel {
  const nodes: ClothNode[] = [];
  const constraints: ClothConstraint[] = [];
  const foldPhase: number[] = [];

  const halfW = width * 0.5 + 16;
  const startX = side === "left" ? -12 : width * 0.5 - 4;
  const dx = halfW / (cols - 1);
  const dy = (height + 36) / (rows - 1);

  for (let c = 0; c < cols; c++) {
    const ratio = c / (cols - 1);
    foldPhase.push(ratio * Math.PI * 10);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ratio = c / (cols - 1);
      const x = startX + c * dx;
      const y = -12 + r * dy;
      nodes.push({
        x,
        y,
        oldX: x,
        oldY: y,
        pinned: r === 0,
        restRatio: ratio,
      });
    }
  }

  const idx = (r: number, c: number) => r * cols + c;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (c < cols - 1) {
        constraints.push({
          a: idx(r, c),
          b: idx(r, c + 1),
          rest: dx * 0.985,
          stiffness: 0.72,
        });
      }
      if (r < rows - 1) {
        constraints.push({
          a: idx(r, c),
          b: idx(r + 1, c),
          rest: dy,
          stiffness: 0.96,
        });
      }
    }
  }

  return { cols, rows, nodes, constraints, side, foldPhase };
}

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

export function RibbonRevealOverlay({ profile }: { profile: ProfileData }) {
  const prefersReduced = useReducedMotion();
  const hasHash = useSyncExternalStore(
    subscribeToHash,
    getHasHashSnapshot,
    getHasHashServerSnapshot
  );

  const [phase, setPhase] = useState<"closed" | "cutting" | "done">("closed");
  const [cutProgress, setCutProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef<"closed" | "cutting" | "done">("closed");
  const cutTimeRef = useRef<number>(0);
  const pointerRef = useRef<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    active: boolean;
  }>({ x: 0, y: 0, vx: 0, vy: 0, active: false });

  const ribbonRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef<number | null>(null);

  const effectiveDone = phase === "done" || (phase === "closed" && hasHash);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    if (effectiveDone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [effectiveDone]);

  useEffect(() => {
    if (effectiveDone || prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const getGridSize = (w: number) => ({
      cols: w < 768 ? 18 : 28,
      rows: w < 768 ? 8 : 10,
    });

    const initialGrid = getGridSize(width);
    let leftPanel = createSilkPanel(
      "left",
      width,
      height,
      initialGrid.cols,
      initialGrid.rows
    );
    let rightPanel = createSilkPanel(
      "right",
      width,
      height,
      initialGrid.cols,
      initialGrid.rows
    );

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (phaseRef.current === "closed") {
        const g = getGridSize(width);
        leftPanel = createSilkPanel("left", width, height, g.cols, g.rows);
        rightPanel = createSilkPanel("right", width, height, g.cols, g.rows);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let lastTime = performance.now();

    const stepPanel = (
      panel: SilkPanel,
      openAmount: number,
      timeSec: number,
      dtNorm: number
    ) => {
      const { cols: mc, rows: mr, nodes, constraints, side } = panel;
      const gravity = 0.36 * dtNorm;
      const damping = Math.pow(0.955, dtNorm);
      const ptr = pointerRef.current;

      // Top rod rings slide smoothly outward and gather the silk pleats
      const openShift = openAmount * (width * 0.56);
      const remainingSpan = Math.max(width * 0.08, width * 0.52 * (1 - openAmount * 0.85));

      for (let c = 0; c < mc; c++) {
        const node = nodes[c];
        const r = node.restRatio;
        let targetX: number;
        if (side === "left") {
          targetX = -12 - openShift + r * remainingSpan;
        } else {
          targetX = width + 12 + openShift - (1 - r) * remainingSpan;
        }
        node.x += (targetX - node.x) * Math.min(1, 0.16 * dtNorm);
        node.y = -12;
        node.oldX = node.x;
        node.oldY = node.y;
      }

      for (let r = 1; r < mr; r++) {
        const rowWeight = r / (mr - 1);
        for (let c = 0; c < mc; c++) {
          const n = nodes[r * mc + c];
          const vx = (n.x - n.oldX) * damping;
          const vy = (n.y - n.oldY) * damping;

          n.oldX = n.x;
          n.oldY = n.y;

          // Smooth organic silk air currents
          const breeze =
            (Math.sin(timeSec * 1.15 + r * 0.42 + c * 0.38) * 0.085 +
              Math.cos(timeSec * 0.72 + c * 0.55) * 0.05) *
            dtNorm *
            (0.35 + rowWeight * 0.65);

          let fx = breeze;
          let fy = gravity;

          // Soft cursor/touch silk ripple
          if (ptr.active) {
            const dx = n.x - ptr.x;
            const dy = n.y - ptr.y;
            const distSq = dx * dx + dy * dy;
            const radius = width < 768 ? 140 : 200;
            if (distSq < radius * radius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const falloff = Math.pow(1 - dist / radius, 2);
              fx += (ptr.vx * 0.24 + (dx / dist) * 0.5) * falloff * dtNorm;
              fy += ptr.vy * 0.12 * falloff * dtNorm;
            }
          }

          // Gentle outward billow as silk sweeps open
          if (openAmount > 0 && openAmount < 0.85) {
            const billow = Math.sin(openAmount * Math.PI) * 0.32 * rowWeight * dtNorm;
            fx += (side === "left" ? -1 : 1) * billow;
          }

          n.x += vx + fx;
          n.y += vy + fy;
        }
      }

      // Smooth constraint relaxation (4 passes)
      for (let it = 0; it < 4; it++) {
        for (let k = 0; k < constraints.length; k++) {
          const con = constraints[k];
          const na = nodes[con.a];
          const nb = nodes[con.b];

          const dx = nb.x - na.x;
          const dy = nb.y - na.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const diff = ((dist - con.rest) / dist) * con.stiffness;

          if (!na.pinned && !nb.pinned) {
            const ox = dx * diff * 0.5;
            const oy = dy * diff * 0.5;
            na.x += ox;
            na.y += oy;
            nb.x -= ox;
            nb.y -= oy;
          } else if (na.pinned && !nb.pinned) {
            nb.x -= dx * diff;
            nb.y -= dy * diff;
          } else if (!na.pinned && nb.pinned) {
            na.x += dx * diff;
            na.y += dy * diff;
          }
        }
      }
    };

    const traceSmoothColumnDown = (
      nodes: ClothNode[],
      mc: number,
      mr: number,
      col: number,
      xBias: number
    ) => {
      const first = nodes[col];
      ctx.moveTo(first.x + xBias, first.y);
      for (let r = 0; r < mr - 1; r++) {
        const curr = nodes[r * mc + col];
        const next = nodes[(r + 1) * mc + col];
        const midX = (curr.x + next.x) * 0.5 + xBias;
        const midY = (curr.y + next.y) * 0.5;
        ctx.quadraticCurveTo(curr.x + xBias, curr.y, midX, midY);
      }
      const last = nodes[(mr - 1) * mc + col];
      ctx.lineTo(last.x + xBias, last.y);
    };

    const traceSmoothColumnUp = (
      nodes: ClothNode[],
      mc: number,
      mr: number,
      col: number,
      xBias: number
    ) => {
      const last = nodes[(mr - 1) * mc + col];
      ctx.lineTo(last.x + xBias, last.y);
      for (let r = mr - 1; r > 0; r--) {
        const curr = nodes[r * mc + col];
        const prev = nodes[(r - 1) * mc + col];
        const midX = (curr.x + prev.x) * 0.5 + xBias;
        const midY = (curr.y + prev.y) * 0.5;
        ctx.quadraticCurveTo(curr.x + xBias, curr.y, midX, midY);
      }
      const first = nodes[col];
      ctx.lineTo(first.x + xBias, first.y);
    };

    const drawSilkPanel = (
      panel: SilkPanel,
      openAmount: number,
      timeSec: number,
      panelAlpha: number
    ) => {
      if (panelAlpha <= 0.01) return;
      const { cols: mc, rows: mr, nodes, side, foldPhase } = panel;
      const restColW = (width * 0.52) / (mc - 1);

      ctx.save();
      ctx.globalAlpha = panelAlpha;

      // Draw continuous curved silk strips with smooth horizontal gradients (zero polygon seams)
      for (let c = 0; c < mc - 1; c++) {
        const topLeft = nodes[c];
        const topRight = nodes[c + 1];
        const midLeft = nodes[Math.floor(mr * 0.5) * mc + c];
        const midRight = nodes[Math.floor(mr * 0.5) * mc + (c + 1)];

        const avgSpan = Math.max(
          2,
          Math.abs(midRight.x - midLeft.x) * 0.65 +
            Math.abs(topRight.x - topLeft.x) * 0.35
        );
        const compression = Math.min(2.4, restColW / avgSpan);

        const waveA = Math.sin(foldPhase[c] + timeSec * 1.1 + openAmount * 3.5);
        const waveB = Math.sin(
          foldPhase[c + 1] + timeSec * 1.1 + openAmount * 3.5
        );

        const sheenA = Math.max(
          0,
          Math.min(1, 0.45 + waveA * 0.32 + (compression - 1) * 0.16)
        );
        const sheenB = Math.max(
          0,
          Math.min(1, 0.45 + waveB * 0.32 + (compression - 1) * 0.16)
        );

        const colorFor = (s: number) => {
          if (side === "left") {
            const r = Math.round(14 + s * 116);
            const g = Math.round(7 + s * 22);
            const b = Math.round(22 + s * 62);
            return `rgb(${r}, ${g}, ${b})`;
          }
          const r = Math.round(12 + s * 64);
          const g = Math.round(9 + s * 32);
          const b = Math.round(28 + s * 124);
          return `rgb(${r}, ${g}, ${b})`;
        };

        const grad = ctx.createLinearGradient(
          Math.min(topLeft.x, midLeft.x),
          0,
          Math.max(topRight.x, midRight.x) + 1,
          0
        );
        grad.addColorStop(0, colorFor(sheenA));
        grad.addColorStop(0.5, colorFor((sheenA + sheenB) * 0.5 + 0.08));
        grad.addColorStop(1, colorFor(sheenB));

        ctx.beginPath();
        // Slight 0.65px horizontal overlap prevents sub-pixel hairline gaps
        traceSmoothColumnDown(nodes, mc, mr, c, -0.45);
        traceSmoothColumnUp(nodes, mc, mr, c + 1, 0.45);
        ctx.closePath();

        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Soft top-to-bottom ambient vignette across the silk folds
      const hemCol = side === "left" ? mc - 1 : 0;
      ctx.beginPath();
      traceSmoothColumnDown(nodes, mc, mr, hemCol, 0);
      ctx.strokeStyle =
        side === "left"
          ? `rgba(251, 113, 133, ${0.48 * (1 - openAmount * 0.6)})`
          : `rgba(96, 165, 250, ${0.48 * (1 - openAmount * 0.6)})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      const dtNorm = dt * 60;
      lastTime = now;
      const timeSec = now * 0.001;

      pointerRef.current.vx *= Math.pow(0.84, dtNorm);
      pointerRef.current.vy *= Math.pow(0.84, dtNorm);

      let openAmount = 0;
      let panelAlpha = 1;

      if (phaseRef.current === "cutting") {
        cutTimeRef.current += dt;
        const drawT = Math.min(1, cutTimeRef.current / 1.45);
        openAmount = easeInOutQuart(drawT);

        // Smooth fade-out only at the very end once curtains are gathered at the edges
        if (cutTimeRef.current > 1.25) {
          const fadeT = Math.min(1, (cutTimeRef.current - 1.25) / 0.45);
          panelAlpha = 1 - fadeT * fadeT;
        }
      }

      ctx.clearRect(0, 0, width, height);

      stepPanel(leftPanel, openAmount, timeSec, dtNorm);
      stepPanel(rightPanel, openAmount, timeSec, dtNorm);

      drawSilkPanel(leftPanel, openAmount, timeSec, panelAlpha);
      drawSilkPanel(rightPanel, openAmount, timeSec, panelAlpha);

      if (phaseRef.current !== "done") {
        animId = requestAnimationFrame(tick);
      }
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [effectiveDone, prefersReduced]);

  const triggerCut = () => {
    if (phase !== "closed") return;
    setCutProgress(1);
    cutTimeRef.current = 0;
    setPhase("cutting");

    const curtainDurationMs = prefersReduced ? 320 : 1720;
    window.setTimeout(() => {
      setPhase("done");
    }, curtainDurationMs);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const prev = pointerRef.current;
    const vx = prev.active ? e.clientX - prev.x : 0;
    const vy = prev.active ? e.clientY - prev.y : 0;
    pointerRef.current = {
      x: e.clientX,
      y: e.clientY,
      vx: Math.max(-24, Math.min(24, vx)),
      vy: Math.max(-24, Math.min(24, vy)),
      active: true,
    };

    if (!isDragging || phase !== "closed" || startXRef.current === null) return;
    const rect = ribbonRef.current?.getBoundingClientRect();
    const threshold = rect ? Math.min(140, rect.width * 0.24) : 85;
    const delta = Math.abs(e.clientX - startXRef.current);
    const ratio = Math.min(1, delta / threshold);
    setCutProgress(ratio);

    if (ratio >= 0.85) {
      setIsDragging(false);
      triggerCut();
    }
  };

  const handleRibbonPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== "closed") return;
    setIsDragging(true);
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleRibbonPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (cutProgress < 0.85 && phase === "closed") {
      if (cutProgress < 0.15) {
        triggerCut();
      } else {
        setCutProgress(0);
      }
    }
  };

  if (effectiveDone) return null;

  const isCutting = phase === "cutting";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio inauguration silk curtain"
      onPointerMove={handleStagePointerMove}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className="no-print fixed inset-0 z-[70] select-none overflow-hidden"
    >
      {prefersReduced ? (
        <motion.div
          animate={{ opacity: isCutting ? 0 : 1 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 bg-gradient-to-br from-[#140814] via-[#07080f] to-[#0b1124]"
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block h-full w-full"
        />
      )}

      {/* Invitation Copy */}
      <motion.div
        animate={isCutting ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="pointer-events-none relative z-20 flex h-full flex-col items-center justify-between px-4 py-10 text-center sm:py-14"
      >
        <div className="mt-4 sm:mt-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-1.5 font-mono text-[11px] tracking-widest text-rose-200 uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>{profile.name} · Portfolio Premiere</span>
          </div>
          <h2 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)] sm:text-5xl">
            Cut the Ribbon to{" "}
            <span className="text-gradient-brand">Enter</span>
          </h2>
          <p className="mt-2.5 text-xs text-[#d4daf0] sm:text-sm">
            {profile.tagline}
          </p>
        </div>

        <div className="mb-4 flex flex-col items-center gap-3">
          <p className="rounded-full bg-black/40 px-4 py-1.5 font-mono text-[11px] tracking-wider text-[#cfd5ec] uppercase backdrop-blur-sm">
            Move across the silk · Click scissors or swipe ribbon to cut
          </p>
          <button
            type="button"
            onClick={triggerCut}
            className="pointer-events-auto cursor-pointer text-xs text-[#a1a8c2] underline-offset-4 transition hover:text-white hover:underline"
          >
            Skip directly to portfolio
          </button>
        </div>
      </motion.div>

      {/* Ceremonial Satin Ribbon & Scissors */}
      <div
        ref={ribbonRef}
        onPointerDown={handleRibbonPointerDown}
        onPointerUp={handleRibbonPointerUp}
        onPointerCancel={handleRibbonPointerUp}
        className="absolute inset-x-0 top-1/2 z-30 flex -translate-y-1/2 cursor-pointer items-center justify-center py-8 touch-none"
      >
        <motion.div
          animate={
            isCutting
              ? { x: "-36vw", y: 58, rotate: -16, opacity: 0 }
              : { x: 0, y: 0, rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-10 w-1/2 origin-left overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.8)] sm:h-12"
          style={{
            background:
              "linear-gradient(180deg, #fda4af 0%, #e11d48 18%, #9f1239 55%, #be123c 82%, #fda4af 100%)",
          }}
        >
          <div className="absolute inset-x-0 top-1 h-px bg-amber-200/75" />
          <div className="absolute inset-x-0 bottom-1 h-px bg-amber-200/75" />
          <span className="absolute inset-y-0 right-14 flex items-center font-mono text-[10px] tracking-[0.35em] text-rose-100/85 uppercase sm:right-24">
            ORVYLIO
          </span>
        </motion.div>

        <motion.div
          animate={
            isCutting
              ? { x: "36vw", y: 58, rotate: 16, opacity: 0 }
              : { x: 0, y: 0, rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-10 w-1/2 origin-right overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.8)] sm:h-12"
          style={{
            background:
              "linear-gradient(180deg, #fda4af 0%, #e11d48 18%, #9f1239 55%, #be123c 82%, #fda4af 100%)",
          }}
        >
          <div className="absolute inset-x-0 top-1 h-px bg-amber-200/75" />
          <div className="absolute inset-x-0 bottom-1 h-px bg-amber-200/75" />
          <span className="absolute inset-y-0 left-14 flex items-center font-mono text-[10px] tracking-[0.35em] text-rose-100/85 uppercase sm:left-24">
            {profile.initials} · 2026
          </span>
        </motion.div>

        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerCut();
          }}
          aria-label="Cut the ceremonial ribbon to unveil portfolio"
          whileHover={prefersReduced ? undefined : { scale: 1.08 }}
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          animate={
            isCutting
              ? { scale: 1.3, opacity: 0, rotate: -38 }
              : {
                  scale: 1 + cutProgress * 0.14,
                  opacity: 1,
                  rotate: -cutProgress * 24,
                }
          }
          transition={{ duration: 0.35 }}
          className="absolute z-40 flex h-20 w-20 cursor-pointer items-center justify-center rounded-full border-2 border-amber-300/80 bg-[#090a12]/95 text-white shadow-[0_0_48px_rgba(244,63,94,0.7)] backdrop-blur-xl sm:h-24 sm:w-24"
        >
          <span
            aria-hidden="true"
            className="absolute inset-1.5 rounded-full border border-dashed border-rose-300/50"
          />
          <Scissors className="h-8 w-8 text-amber-300 sm:h-9 sm:w-9" />
        </motion.button>

        {isCutting && !prefersReduced && (
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.3, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="pointer-events-none absolute z-30 h-28 w-28 rounded-full bg-gradient-to-r from-amber-300/70 via-rose-400/60 to-purple-400/60 blur-xl"
          />
        )}
      </div>
    </div>
  );
}
