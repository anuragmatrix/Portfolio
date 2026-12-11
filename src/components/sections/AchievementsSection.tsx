"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Trophy,
  Users,
  FolderKanban,
  ArrowUpRight,
  X,
} from "lucide-react";
import type { AchievementItem } from "@/types/portfolio";
import { SectionHeading, TiltCard } from "@/components/ui/MotionPrimitives";
import { ensureGsapScrollTrigger } from "@/lib/gsap";

export function AchievementsSection({
  achievements,
}: {
  achievements: AchievementItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePhoto, setActivePhoto] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap, ScrollTrigger } = ensureGsapScrollTrigger();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = el.querySelectorAll("[data-award-card]");
        cards.forEach((card, idx) => {
          const sheen = card.querySelector("[data-award-sheen]");
          gsap.fromTo(
            card,
            { opacity: 0, y: 32, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              delay: idx * 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 84%",
                once: true,
              },
            }
          );

          if (sheen) {
            gsap.fromTo(
              sheen,
              { xPercent: -120 },
              {
                xPercent: 180,
                duration: 1.1,
                ease: "power2.inOut",
                scrollTrigger: {
                  trigger: card,
                  start: "top 78%",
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
      id="achievements"
      ref={sectionRef}
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <SectionHeading
        chapter="05"
        eyebrow="Achievements"
        title="Competitions & Milestones"
        description="Verified honors and milestones from national hackathons, college innovation challenges, and state-level science competitions."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item) => (
          <div key={item.id} data-award-card>
            <TiltCard
              className="relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-7"
              maxTilt={4}
            >
              <div
                data-award-sheen
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-amber-200/[0.07] to-transparent"
              />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-200">
                    <Trophy className="h-3.5 w-3.5 text-amber-300" />
                    {item.badge}
                  </span>
                  <span className="font-mono text-[11px] text-[#8b93b3]">
                    {item.year}
                  </span>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#b7bed6]">
                  {item.description}
                </p>

                {(item.project || item.team || item.prize) && (
                  <div className="mt-5 flex flex-wrap gap-2 text-xs">
                    {item.project && (
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[#d4daf0]">
                        <FolderKanban className="h-3.5 w-3.5 text-purple-300" />
                        <span>{item.project}</span>
                      </div>
                    )}
                    {item.team && (
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[#d4daf0]">
                        <Users className="h-3.5 w-3.5 text-blue-300" />
                        <span>{item.team}</span>
                      </div>
                    )}
                    {item.prize && (
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-emerald-200">
                        {item.prize}
                      </div>
                    )}
                  </div>
                )}

                {item.images.length > 0 && (
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {item.images.map((img) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActivePhoto(img)}
                        className="group relative aspect-video cursor-pointer overflow-hidden rounded-xl border border-white/10"
                      >
                        <Image
                          src={img.src}
                          alt={img.caption}
                          fill
                          sizes="(max-width: 768px) 50vw, 200px"
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {item.projectSlug && (
                <div className="mt-6 border-t border-white/10 pt-4">
                  <Link
                    href={`/projects/${item.projectSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 transition hover:text-white"
                  >
                    View {item.project} Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </TiltCard>
          </div>
        ))}
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Achievement photo preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="glass-panel relative w-full max-w-3xl rounded-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:bg-black"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              <Image
                src={activePhoto.src}
                alt={activePhoto.caption}
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm text-[#c7cde4]">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
