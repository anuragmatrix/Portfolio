import { Rocket, CheckCircle2, Clock, Sparkles, ArrowUpRight } from "lucide-react";
import type { ExperienceItem } from "@/types/portfolio";
import { Reveal, SectionHeading, TiltCard } from "@/components/ui/MotionPrimitives";

export function ExperienceSection({
  experience,
}: {
  experience: ExperienceItem[];
}) {
  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Experience & Startup"
        title="Building Orvylio & Growing as a Founder"
        description="My entrepreneurial journey, responsibilities, and upcoming milestones as I build Orvylio and gain hands-on experience."
      />

      <div className="mt-12 space-y-8">
        {experience.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.08}>
            <TiltCard className="p-6 sm:p-8" maxTilt={3}>
              <div className="grid gap-8 lg:grid-cols-12">
                {/* Left overview */}
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 font-mono text-xs text-purple-200">
                      <Rocket className="h-3.5 w-3.5" />
                      {item.type} · {item.status}
                    </span>
                    <span className="font-mono text-xs text-[#8b93b3]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white sm:text-3xl">
                    {item.organization} —{" "}
                    <span className="text-gradient-brand">{item.role}</span>
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-[#b7bed6]">
                    {item.summary}
                  </p>

                  {item.website && (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-purple-300 transition hover:text-purple-200"
                    >
                      Visit {item.organization}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                  <div className="mt-6">
                    <h4 className="font-mono text-xs tracking-wider text-[#8b93b3] uppercase">
                      Responsibilities &amp; Current Progress
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {item.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#c7cde4]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right roadmap */}
                <div className="rounded-2xl border border-white/10 bg-[#07080f]/75 p-5 sm:p-6 lg:col-span-6">
                  <h4 className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                    Venture Roadmap &amp; Milestones
                  </h4>
                  <div className="mt-4 space-y-4">
                    {item.milestones.map((milestone) => {
                      const isDone = milestone.state === "Completed";
                      const isCurrent = milestone.state === "Current";
                      return (
                        <div
                          key={milestone.title}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              {isDone ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                              ) : isCurrent ? (
                                <Sparkles className="h-4 w-4 text-purple-400" />
                              ) : (
                                <Clock className="h-4 w-4 text-blue-300" />
                              )}
                              <h5 className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-white">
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
                          <p className="mt-2 text-xs leading-relaxed text-[#a1a8c2]">
                            {milestone.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
