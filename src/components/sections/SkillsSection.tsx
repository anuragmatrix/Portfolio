"use client";

import { useEffect, useRef } from "react";
import { Code2, Globe, BrainCircuit, Wrench, Palette } from "lucide-react";
import type { SkillCategory, SkillLevel } from "@/types/portfolio";
import { SectionHeading, TiltCard } from "@/components/ui/MotionPrimitives";
import { ensureGsapScrollTrigger } from "@/lib/gsap";

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  "web-development": Globe,
  "ai-ml": BrainCircuit,
  "dev-tools": Wrench,
  "creative-skills": Palette,
};

const levelMeta: Record<
  SkillLevel,
  { badgeClass: string; segments: number; barColor: string }
> = {
  Exploring: {
    badgeClass: "border-pink-400/30 bg-pink-500/10 text-pink-200",
    segments: 1,
    barColor: "from-pink-400 to-rose-400",
  },
  Beginner: {
    badgeClass: "border-blue-400/30 bg-blue-500/10 text-blue-200",
    segments: 2,
    barColor: "from-blue-400 to-cyan-400",
  },
  Learning: {
    badgeClass: "border-purple-400/30 bg-purple-500/10 text-purple-200",
    segments: 3,
    barColor: "from-purple-400 to-indigo-400",
  },
  Foundational: {
    badgeClass: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
    segments: 4,
    barColor: "from-emerald-400 to-teal-400",
  },
  Building: {
    badgeClass: "border-amber-400/30 bg-amber-500/10 text-amber-200",
    segments: 5,
    barColor: "from-amber-400 to-orange-400",
  },
};

export function SkillsSection({ skills }: { skills: SkillCategory[] }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap, ScrollTrigger } = ensureGsapScrollTrigger();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tracks = el.querySelectorAll("[data-skill-card]");
        tracks.forEach((card, idx) => {
          const bars = card.querySelectorAll("[data-skill-segment]");

          gsap.fromTo(
            card,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              delay: idx * 0.06,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 84%",
                once: true,
              },
            }
          );

          if (bars.length > 0) {
            gsap.fromTo(
              bars,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.5,
                stagger: 0.05,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 80%",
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
      id="skills"
      ref={sectionRef}
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeading
          chapter="07"
          eyebrow="Skills & Learning"
          title="Honest Foundations, Evolving Daily"
          description="My programming journey is at an early, hands-on stage. Each illuminated segment maps my real current learning phase — never inflated ratings."
        />

        <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-[#a1a8c2]">
          <span className="h-2 w-2 rounded-full bg-purple-400" />
          Transparent Early-Stage Matrix
        </div>
      </div>

      {/* Stage Legend */}
      <div className="mt-8 flex flex-wrap gap-2">
        {(Object.keys(levelMeta) as SkillLevel[]).map((stage) => (
          <span
            key={stage}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${levelMeta[stage].badgeClass}`}
          >
            <span>
              Stage {levelMeta[stage].segments}/5 · {stage}
            </span>
          </span>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((category) => {
          const Icon = categoryIcons[category.id] ?? Code2;
          return (
            <div key={category.id} data-skill-card>
              <TiltCard className="h-full p-6" maxTilt={4}>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#8b93b3]">
                  {category.subtitle}
                </p>

                <div className="mt-5 space-y-3">
                  {category.items.map((skill) => {
                    const meta = levelMeta[skill.level];
                    return (
                      <div
                        key={skill.name}
                        className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-white">
                            {skill.name}
                          </span>
                          <span
                            className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${meta.badgeClass}`}
                          >
                            {skill.level}
                          </span>
                        </div>

                        {/* 5-step learning stage visualization */}
                        <div
                          aria-label={`Learning stage: ${skill.level} (${meta.segments} of 5)`}
                          className="mt-2.5 grid grid-cols-5 gap-1.5"
                        >
                          {[1, 2, 3, 4, 5].map((step) => {
                            const active = step <= meta.segments;
                            return (
                              <div
                                key={step}
                                className="h-1.5 overflow-hidden rounded-full bg-white/10"
                              >
                                {active && (
                                  <div
                                    data-skill-segment
                                    className={`h-full w-full origin-left bg-gradient-to-r ${meta.barColor} will-change-transform`}
                                  />
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {skill.note && (
                          <p className="mt-2 text-xs text-[#9ca4c4]">
                            {skill.note}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </TiltCard>
            </div>
          );
        })}
      </div>
    </section>
  );
}
