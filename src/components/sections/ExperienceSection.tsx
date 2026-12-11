"use client";

import { useEffect, useRef } from "react";
import {
  Rocket,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import type { ExperienceItem } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/MotionPrimitives";
import { ensureGsapScrollTrigger } from "@/lib/gsap";

export function ExperienceSection({
  experience,
}: {
  experience: ExperienceItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap, ScrollTrigger } = ensureGsapScrollTrigger();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rings = el.querySelectorAll("[data-orvylio-ring]");
        rings.forEach((ring, idx) => {
          gsap.to(ring, {
            rotation: idx % 2 === 0 ? 90 : -90,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        const stages = el.querySelectorAll("[data-founder-stage]");
        stages.forEach((stage) => {
          const milestones = stage.querySelectorAll("[data-milestone-card]");
          const spine = stage.querySelector("[data-roadmap-spine]");

          if (spine) {
            gsap.fromTo(
              spine,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: stage,
                  start: "top 75%",
                  end: "bottom 65%",
                  scrub: 0.4,
                },
              }
            );
          }

          if (milestones.length > 0) {
            gsap.fromTo(
              milestones,
              { opacity: 0, x: 28 },
              {
                opacity: 1,
                x: 0,
                duration: 0.65,
                stagger: 0.14,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: stage,
                  start: "top 72%",
                  once: true,
                },
              }
            );
          }
        });
      });

      ScrollTrigger.refresh();
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <SectionHeading
        chapter="03"
        eyebrow="Founder Journey"
        title="Building Orvylio from First Principles"
        description="Orvylio is my startup venture focused on customizable digital experiences — growing intentionally toward modular digital tools and products."
      />

      <div className="mt-14 space-y-10">
        {experience.map((item) => (
          <div
            key={item.id}
            data-founder-stage
            className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 opacity-30"
            >
              <div
                data-orvylio-ring
                className="absolute inset-0 rounded-full border border-dashed border-purple-400/50"
              />
              <div
                data-orvylio-ring
                className="absolute inset-8 rounded-full border border-blue-400/40"
              />
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-rose-500/20 via-purple-500/20 to-blue-500/20 blur-2xl" />
            </div>

            <div className="relative z-10 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 via-purple-600 to-blue-600 p-[1.5px] shadow-[0_0_30px_rgba(139,92,246,0.4)]">
                    <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#07080f]">
                      <Layers className="h-5 w-5 text-purple-300" />
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-0.5 font-mono text-[11px] text-purple-200">
                        <Rocket className="h-3 w-3" />
                        {item.type} · {item.status}
                      </span>
                      <span className="font-mono text-xs text-[#9ca4c4]">
                        {item.period}
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {item.organization}
                  <span className="text-gradient-brand mt-1 block text-2xl sm:text-3xl">
                    {item.role}
                  </span>
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#c4cbe3] sm:text-lg">
                  {item.summary}
                </p>

                {item.website && (
                  <a
                    href={item.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-purple-400/35 bg-purple-500/15 px-4 py-2 text-sm font-medium text-purple-100 transition hover:bg-purple-500/25"
                  >
                    Visit {item.organization}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                <div className="mt-8 border-t border-white/10 pt-6">
                  <h4 className="font-mono text-xs tracking-wider text-[#9ca4c4] uppercase">
                    Core Focus &amp; Responsibilities
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#d0d6ec]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-rose-400 to-blue-400" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative rounded-2xl border border-white/10 bg-[#07080f]/80 p-6 sm:p-7 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                    Venture Roadmap &amp; Evolution
                  </h4>
                  <span className="font-mono text-[11px] text-[#8b93b3]">
                    {item.milestones.length} Phases
                  </span>
                </div>

                <div className="relative mt-6 space-y-4 pl-6">
                  <div
                    aria-hidden="true"
                    className="absolute top-3 bottom-3 left-2 w-px bg-white/10"
                  />
                  <div
                    data-roadmap-spine
                    aria-hidden="true"
                    className="absolute top-3 bottom-3 left-2 w-[2px] origin-top bg-gradient-to-b from-emerald-400 via-purple-400 to-blue-400 will-change-transform"
                  />

                  {item.milestones.map((milestone) => {
                    const isDone = milestone.state === "Completed";
                    const isCurrent = milestone.state === "Current";
                    return (
                      <div
                        key={milestone.title}
                        data-milestone-card
                        className={`relative rounded-2xl border p-4 sm:p-5 transition ${
                          isCurrent
                            ? "border-purple-400/40 bg-purple-500/[0.08] shadow-[0_12px_36px_-18px_rgba(139,92,246,0.5)]"
                            : "border-white/10 bg-white/[0.03]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute top-6 -left-[22px] h-3 w-3 rounded-full border-2 border-[#07080f] ${
                            isDone
                              ? "bg-emerald-400"
                              : isCurrent
                                ? "bg-purple-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]"
                                : "bg-blue-400/60"
                          }`}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {isDone ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                            ) : isCurrent ? (
                              <Sparkles className="h-4 w-4 text-purple-300" />
                            ) : (
                              <Clock className="h-4 w-4 text-blue-300" />
                            )}
                            <h5 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white">
                              {milestone.title}
                            </h5>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                              isDone
                                ? "border border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                                : isCurrent
                                  ? "border border-purple-400/35 bg-purple-500/15 text-purple-200"
                                  : "border border-blue-400/25 bg-blue-500/10 text-blue-200"
                            }`}
                          >
                            {milestone.state}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#a8b0cb]">
                          {milestone.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
