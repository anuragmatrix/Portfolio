"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trophy, Users, FolderKanban, ArrowUpRight, ImageIcon, X } from "lucide-react";
import type { AchievementItem } from "@/types/portfolio";
import { Reveal, SectionHeading, TiltCard } from "@/components/ui/MotionPrimitives";

export function AchievementsSection({
  achievements,
}: {
  achievements: AchievementItem[];
}) {
  const [activePhoto, setActivePhoto] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  return (
    <section
      id="achievements"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Achievements"
        title="Competitions & Verified Milestones"
        description="Real milestones earned with teams and hackathon builds. Add unlimited future awards and event photographs in src/data/achievements.ts."
      />

      <div className="mt-12 grid gap-7 lg:grid-cols-2">
        {achievements.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.08}>
            <TiltCard className="flex h-full flex-col p-6 sm:p-8" maxTilt={4}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1 font-mono text-xs font-medium text-amber-200">
                  <Trophy className="h-3.5 w-3.5" />
                  {item.badge}
                </span>
                <span className="font-mono text-xs text-[#8b93b3]">
                  {item.event} · {item.year}
                </span>
              </div>

              <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#b7bed6] sm:text-base">
                {item.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-3 text-xs">
                {item.project && (
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[#c7cde4]">
                    <FolderKanban className="h-3.5 w-3.5 text-purple-300" />
                    <span>Project: {item.project}</span>
                  </div>
                )}
                {item.team && (
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[#c7cde4]">
                    <Users className="h-3.5 w-3.5 text-blue-300" />
                    <span>{item.team}</span>
                  </div>
                )}
                {item.prize && (
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-emerald-200">
                    Prize: {item.prize}
                  </div>
                )}
              </div>

              {/* Event Images Gallery or Clean Ready Slot */}
              <div className="mt-6">
                {item.images.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3">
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
                          sizes="(max-width: 768px) 50vw, 240px"
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-3 text-xs text-[#8b93b3]">
                    <ImageIcon className="h-4 w-4 shrink-0 text-purple-300" />
                    <span>
                      Event photos slot ready: add images in{" "}
                      <code className="font-mono text-purple-300">
                        public/images/achievements/
                      </code>
                    </span>
                  </div>
                )}
              </div>

              {item.projectSlug && (
                <div className="mt-6 border-t border-white/10 pt-4">
                  <Link
                    href={`/projects/${item.projectSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 transition hover:text-purple-200"
                  >
                    Inspect {item.project} Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </TiltCard>
          </Reveal>
        ))}
      </div>

      {/* Event Photo Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Achievement photo preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="glass-panel relative max-w-3xl w-full rounded-2xl p-4"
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
