import { Compass, Code2, Cpu, Lightbulb, Users } from "lucide-react";
import type { ProfileData } from "@/types/portfolio";
import { Reveal, SectionHeading, TiltCard } from "@/components/ui/MotionPrimitives";

const interestIcons = [Code2, Cpu, Lightbulb, Users];

export function AboutSection({ profile }: { profile: ProfileData }) {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="About Me"
        title={profile.about.headline}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <div className="space-y-4 text-base leading-relaxed text-[#b7bed6]">
              {profile.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-purple-500/25 bg-gradient-to-br from-purple-500/10 via-blue-500/5 to-pink-500/10 p-5">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-purple-300 uppercase">
                <Compass className="h-4 w-4" />
                <span>{profile.about.visionTitle}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-white/90 sm:text-base">
                {profile.about.visionStatement}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {profile.about.interests.map((interest, idx) => {
            const Icon = interestIcons[idx % interestIcons.length];
            return (
              <Reveal key={interest.title} delay={idx * 0.06}>
                <TiltCard className="p-5" maxTilt={4}>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white">
                        {interest.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#a1a8c2]">
                        {interest.description}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
