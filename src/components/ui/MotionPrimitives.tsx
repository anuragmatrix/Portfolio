"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { useRef, useState } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 6,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`
    );
    setGlowPos({ x: px * 100, y: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
    );
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform,
        transition: glowPos.active
          ? "transform 0.12s ease-out"
          : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative overflow-hidden rounded-2xl glass-panel glass-panel-hover ${className}`}
    >
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glowPos.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${glowPos.x}% ${glowPos.y}%, rgba(139, 92, 246, 0.14), rgba(59, 130, 246, 0.06) 45%, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  chapter?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  chapter,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"
      }
    >
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1 font-mono text-xs tracking-wider text-purple-300 uppercase ${
          align === "center" ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-rose-400 via-purple-400 to-blue-400" />
        {chapter && <span className="text-white/75">{chapter} {"//"}</span>}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.08]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#a1a8c2] sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="bg-tech-grid absolute inset-0 opacity-60" />
      <div
        className="animate-float-slow absolute -top-44 -left-32 h-[34rem] w-[34rem] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.7) 0%, rgba(59,130,246,0.25) 55%, transparent 75%)",
        }}
      />
      <div
        className="animate-float-slow absolute top-[35%] -right-36 h-[30rem] w-[30rem] rounded-full opacity-20 blur-[140px]"
        style={{
          animationDelay: "-3.5s",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.65) 0%, rgba(236,72,153,0.28) 55%, transparent 75%)",
        }}
      />
      <div
        className="absolute bottom-[-12rem] left-[28%] h-[26rem] w-[36rem] rounded-full opacity-15 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(236,72,153,0.5) 0%, rgba(139,92,246,0.3) 60%, transparent 80%)",
        }}
      />
    </div>
  );
}
