"use client";

import { useEffect, useRef } from "react";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import type { EducationItem } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/MotionPrimitives";
import { ensureGsapScrollTrigger } from "@/lib/gsap";

export function EducationSection({
  education,
}: {
  education: EducationItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap, ScrollTrigger } = ensureGsapScrollTrigger();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (spineRef.current) {
          gsap.fromTo(
            spineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el.querySelector("[data-edu-track]"),
                start: "top 75%",
                end: "bottom 55%",
                scrub: 0.4,
              },
            }
          );
        }

        const cards = el.querySelectorAll("[data-edu-card]");
        cards.forEach((card) => {
          const highlights = card.querySelectorAll("[data-edu-highlight]");
          const node = card.querySelector("[data-edu-node]");

          gsap.fromTo(
            card,
            { opacity: 0, x: 28 },
            {
              opacity: 1,
              x: 0,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                once: true,
              },
            }
          );

          if (node) {
            gsap.fromTo(
              node,
              { scale: 0.4, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                ease: "back.out(1.7)",
                scrollTrigger: {
                  trigger: card,
                  start: "top 80%",
                  once: true,
                },
              }
            );
          }

          if (highlights.length > 0) {
            gsap.fromTo(
              highlights,
              { opacity: 0, y: 14 },
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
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
      id="education"
      ref={sectionRef}
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <SectionHeading
        chapter="02"
        eyebrow="Education"
        title="Academic Foundation"
        description="My undergraduate B.Tech engineering journey — pairing computer science fundamentals with hands-on entrepreneurship and national hackathons."
      />

      <div data-edu-track className="relative mt-14 space-y-8">
        {/* Static track background */}
        <div
          aria-hidden="true"
          className="absolute top-5 bottom-5 left-5 w-px bg-white/10 sm:left-7"
        />
        {/* Scroll-drawn glowing timeline spine */}
        <div
          ref={spineRef}
          aria-hidden="true"
          className="absolute top-5 bottom-5 left-5 w-[2px] origin-top bg-gradient-to-b from-rose-400 via-purple-400 to-blue-400 shadow-[0_0_16px_rgba(139,92,246,0.7)] sm:left-7 will-change-transform"
        />

        {education.map((item) => (
          <div
            key={item.id}
            data-edu-card
            className="relative pl-14 sm:pl-20"
          >
            <span
              data-edu-node
              aria-hidden="true"
              className="absolute top-7 left-3 flex h-5 w-5 items-center justify-center rounded-full border border-purple-400/70 bg-[#080910] shadow-[0_0_24px_rgba(139,92,246,0.65)] sm:left-5"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-rose-400 via-purple-400 to-blue-400" />
            </span>

            <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-9">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-200">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {item.status}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9ca4c4]">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.period}
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#9ca4c4]">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white sm:text-3xl">
                    {item.degree} —{" "}
                    <span className="text-gradient-brand">{item.field}</span>
                  </h3>
                  <p className="mt-2 text-base font-medium text-purple-200 sm:text-lg">
                    {item.institution}
                  </p>
                  <p className="mt-0.5 text-sm text-[#a1a8c2]">
                    Affiliated to {item.university}
                  </p>
                </div>
              </div>

              {item.highlights.length > 0 && (
                <ul className="mt-6 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      data-edu-highlight
                      className="rounded-xl border border-white/10 bg-white/[0.025] p-4 text-sm leading-relaxed text-[#c4cbe3]"
                    >
                      <span className="mb-2 block h-1 w-6 rounded-full bg-gradient-to-r from-purple-400 to-blue-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
