import { Code2, Globe, BrainCircuit, Wrench, Palette } from "lucide-react";
import type { SkillCategory, SkillLevel } from "@/types/portfolio";
import { Reveal, SectionHeading, TiltCard } from "@/components/ui/MotionPrimitives";

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  "web-development": Globe,
  "ai-ml": BrainCircuit,
  "dev-tools": Wrench,
  "creative-skills": Palette,
};

const levelStyles: Record<SkillLevel, string> = {
  Exploring: "border-pink-400/30 bg-pink-500/10 text-pink-200",
  Beginner: "border-blue-400/30 bg-blue-500/10 text-blue-200",
  Learning: "border-purple-400/30 bg-purple-500/10 text-purple-200",
  Foundational: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
  Building: "border-amber-400/30 bg-amber-500/10 text-amber-200",
};

export function SkillsSection({ skills }: { skills: SkillCategory[] }) {
  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Skills & Learning"
          title="Honest Foundations, Evolving Daily"
          description="My programming experience is currently at a beginner level. Every badge reflects my genuine stage today — designed to grow cleanly in src/data/skills.ts as I learn."
        />

        <div className="inline-flex items-center gap-2 self-start rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-[#a1a8c2]">
          <span className="h-2 w-2 rounded-full bg-purple-400" />
          Transparent Beginner · Zero Inflated Ratings
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((category, idx) => {
          const Icon = categoryIcons[category.id] ?? Code2;
          return (
            <Reveal key={category.id} delay={idx * 0.06}>
              <TiltCard className="p-6" maxTilt={4}>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#8b93b3]">
                  {category.subtitle}
                </p>

                <div className="mt-5 space-y-3">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-white">
                          {skill.name}
                        </span>
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${levelStyles[skill.level]}`}
                        >
                          {skill.level}
                        </span>
                      </div>
                      {skill.note && (
                        <p className="mt-1.5 text-xs text-[#8b93b3]">
                          {skill.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
