"use client";

import { useEffect, useRef } from "react";
import { Compass, Code2, Cpu, Lightbulb, Users, MapPin } from "lucide-react";
import type { ProfileData } from "@/types/portfolio";
import { CursorFollowText, TiltCard } from "@/components/ui/MotionPrimitives";
import { ensureGsapScrollTrigger } from "@/lib/gsap";

const interestIcons = [Code2, Cpu, Lightbulb, Users];

export function AboutSection({ profile }: { profile: ProfileData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap, ScrollTrigger } = ensureGsapScrollTrigger();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (headlineRef.current) {
          gsap.fromTo(
            headlineRef.current,
            { clipPath: "inset(0 0 100% 0)", y: 24, opacity: 0.2 },
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: headlineRef.current,
                start: "top 84%",
                end: "top 48%",
                scrub: 0.45,
              },
            }
          );
        }

        if (portraitImgRef.current && portraitWrapRef.current) {
          gsap.fromTo(
            portraitImgRef.current,
            { scale: 1.14, yPercent: -5 },
            {
              scale: 1,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: portraitWrapRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        const storyItems = el.querySelectorAll("[data-about-reveal]");
        if (storyItems.length > 0) {
          gsap.fromTo(
            storyItems,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el.querySelector("[data-about-story]"),
                start: "top 80%",
                once: true,
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="max-w-4xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1 font-mono text-xs tracking-wider text-purple-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-rose-400 via-purple-400 to-blue-400" />
          <span className="text-white/75">01 {"//"}</span>
          <span>Introduction</span>
        </div>

        <CursorFollowText rangeX={12} rangeY={6}>
          <h2
            ref={headlineRef}
            className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
          >
            {profile.about.headline}
          </h2>
        </CursorFollowText>
      </div>

      <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Scroll-Parallax Portrait Frame */}
        <div className="lg:col-span-5">
          <div
            ref={portraitWrapRef}
            className="glass-panel relative overflow-hidden rounded-3xl p-3"
          >
            <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080912]">
              {profile.photo.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  ref={portraitImgRef}
                  src={profile.photo.src}
                  alt={profile.photo.alt}
                  className="h-full w-full object-cover will-change-transform"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-6xl font-bold text-gradient-brand">
                    {profile.initials}
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent opacity-85" />

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                <div>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-[#c7cde4]">
                    <MapPin className="h-3 w-3 text-rose-400" />
                    {profile.location}
                  </p>
                </div>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] text-emerald-200 uppercase backdrop-blur-md">
                  Building
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Narrative + Vision + Core Focus Pillars */}
        <div data-about-story className="space-y-6 lg:col-span-7">
          <div
            data-about-reveal
            className="glass-panel rounded-3xl p-6 sm:p-8"
          >
            <div className="space-y-4 text-base leading-relaxed text-[#c4cbe3] sm:text-lg">
              {profile.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 rounded-2xl border border-purple-500/30 bg-gradient-to-br from-rose-500/10 via-purple-500/10 to-blue-500/10 p-5">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-purple-300 uppercase">
                <Compass className="h-4 w-4 text-rose-300" />
                <span>{profile.about.visionTitle}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-white/95 sm:text-base">
                {profile.about.visionStatement}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {profile.about.interests.map((interest, idx) => {
              const Icon = interestIcons[idx % interestIcons.length];
              return (
                <div key={interest.title} data-about-reveal>
                  <TiltCard className="h-full p-5" maxTilt={4}>
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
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
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
