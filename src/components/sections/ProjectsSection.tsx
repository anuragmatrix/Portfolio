"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Layers,
  Award,
  FolderGit2,
} from "lucide-react";
import { GitHubMark } from "@/components/ui/SocialIcon";
import type { ProjectItem } from "@/types/portfolio";
import { SectionHeading, TiltCard } from "@/components/ui/MotionPrimitives";
import { ensureGsapScrollTrigger } from "@/lib/gsap";

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? "");

  const featured =
    projects.find((p) => p.slug === activeSlug) ?? projects[0] ?? null;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap, ScrollTrigger } = ensureGsapScrollTrigger();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = el.querySelectorAll("[data-project-card]");
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el.querySelector("[data-project-grid]"),
                start: "top 82%",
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
      id="projects"
      ref={sectionRef}
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          chapter="04"
          eyebrow="Projects"
          title="Ventures & Hackathon Builds"
          description="Select a build below to inspect its story, or open any full case study."
        />

        <div
          role="tablist"
          aria-label="Featured projects"
          className="inline-flex flex-wrap gap-1.5 self-start rounded-full border border-white/10 bg-white/[0.03] p-1.5"
        >
          {projects.map((p) => {
            const active = p.slug === featured?.slug;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSlug(p.slug)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-white text-[#050508] shadow-sm"
                    : "text-[#a1a8c2] hover:text-white"
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      {featured && (
        <div className="glass-panel mt-10 overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <Link
              href={`/projects/${featured.slug}`}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#161933] via-[#090a13] to-[#211133] lg:col-span-5"
            >
              {featured.image ? (
                <Image
                  src={featured.image}
                  alt={`${featured.name} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[10px] tracking-wider text-purple-200 uppercase">
                      {featured.category}
                    </span>
                    <FolderGit2 className="h-5 w-5 text-[#8b93b3] transition group-hover:text-purple-300" />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-gradient-brand sm:text-4xl">
                      {featured.name}
                    </p>
                    <p className="mt-1.5 text-xs text-[#a8b0cb]">
                      {featured.tagline}
                    </p>
                  </div>
                </div>
              )}
            </Link>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3 py-0.5 font-mono text-[11px] text-purple-200">
                  {featured.status}
                </span>
                <span className="font-mono text-xs text-[#9ca4c4]">
                  {featured.role}
                  {featured.team ? ` · ${featured.team}` : ""}
                </span>
              </div>

              <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-white sm:text-4xl">
                {featured.name}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#c4cbe3]">
                {featured.description}
              </p>

              {featured.achievements.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {featured.achievements.map((ach) => (
                    <span
                      key={ach}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200"
                    >
                      <Award className="h-3.5 w-3.5 shrink-0" />
                      {ach}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {featured.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#c7cde4]"
                  >
                    <Layers className="h-3.5 w-3.5 text-blue-300" />
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={`/projects/${featured.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#050508] transition hover:bg-purple-100 sm:text-sm"
                >
                  View Case Study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                {featured.githubUrl && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-medium text-white transition hover:border-purple-400/40"
                  >
                    <GitHubMark className="h-3.5 w-3.5" />
                    Source Code
                  </a>
                )}

                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-medium text-white transition hover:border-blue-400/40"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        data-project-grid
        className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => {
          const isSelected = project.slug === featured?.slug;
          return (
            <div key={project.slug} data-project-card>
              <TiltCard
                className={`flex h-full flex-col justify-between p-6 ${
                  isSelected ? "border-purple-400/40" : ""
                }`}
                maxTilt={4}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[10px] text-purple-200 uppercase">
                      {project.status}
                    </span>
                    <span className="font-mono text-[11px] text-[#8b93b3]">
                      {project.period}
                    </span>
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-4 block font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white transition hover:text-purple-300"
                  >
                    {project.name}
                  </Link>

                  <p className="mt-2 text-sm leading-relaxed text-[#a1a8c2]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono text-[11px] text-[#8b93b3]">
                    {project.role}
                  </span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-purple-300 transition hover:text-white"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </TiltCard>
            </div>
          );
        })}
      </div>
    </section>
  );
}
