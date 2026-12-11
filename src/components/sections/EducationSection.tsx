import { GraduationCap, MapPin, Calendar } from "lucide-react";
import type { EducationItem } from "@/types/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function EducationSection({
  education,
}: {
  education: EducationItem[];
}) {
  return (
    <section
      id="education"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Education"
        title="Academic Foundation"
        description="Structured engineering study paired with hands-on entrepreneurship and hackathon building. Easily extensible in src/data/education.ts."
      />

      <div className="relative mt-12 space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-px before:bg-gradient-to-b before:from-purple-500/60 before:via-blue-500/40 before:to-transparent sm:before:left-7">
        {education.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.08}>
            <div className="relative pl-14 sm:pl-18">
              <span
                aria-hidden="true"
                className="absolute top-6 left-3 flex h-5 w-5 items-center justify-center rounded-full border border-purple-400/60 bg-[#080910] shadow-[0_0_20px_rgba(139,92,246,0.5)] sm:left-5"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-400 to-blue-400" />
              </span>

              <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-200">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {item.status}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8b93b3]">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.period}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#8b93b3]">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white sm:text-2xl">
                      {item.degree} — {item.field}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-purple-200">
                      {item.institution}
                    </p>
                    <p className="text-sm text-[#a1a8c2]">
                      Affiliated to {item.university}
                    </p>
                  </div>
                </div>

                {item.highlights.length > 0 && (
                  <ul className="mt-5 grid gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#b7bed6]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
