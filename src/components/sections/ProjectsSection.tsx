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
import { Reveal, SectionHeading, TiltCard } from "@/components/ui/MotionPrimitives";

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Projects"
          title="Selected Ventures & Hackathon Builds"
          description="Every project entry lives in src/data/projects.ts and automatically generates both its showcase card and a dedicated project details page."
        />
        <span className="font-mono text-xs text-[#8b93b3]">
          {projects.length} Active Entries · Unlimited Scalable
        </span>
      </div>

      <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <Reveal key={project.slug} delay={idx * 0.08}>
            <TiltCard className="flex h-full flex-col p-5 sm:p-6" maxTilt={5}>
              {/* Project Visual Slot */}
              <Link
                href={`/projects/${project.slug}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#13152a] via-[#0a0b13] to-[#1d102b]"
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.name} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-4">
                    <div className="flex items-center justify-between">
                      <span className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] tracking-wider text-purple-200 uppercase">
                        {project.category}
                      </span>
                      <FolderGit2 className="h-4 w-4 text-[#6c7491] transition group-hover:text-purple-300" />
                    </div>
                    <div>
                      <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-gradient-brand">
                        {project.name}
                      </p>
                      <p className="mt-1 line-clamp-1 text-xs text-[#8b93b3]">
                        {project.tagline}
                      </p>
                    </div>
                  </div>
                )}
              </Link>

              {/* Card Body */}
              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[11px] text-purple-200">
                    {project.status}
                  </span>
                  <span className="font-mono text-[11px] text-[#8b93b3]">
                    {project.role}
                    {project.team ? ` · ${project.team}` : ""}
                  </span>
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-3 block font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white transition hover:text-purple-300"
                >
                  {project.name}
                </Link>

                <p className="mt-2 text-sm leading-relaxed text-[#a1a8c2]">
                  {project.description}
                </p>

                {project.achievements.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.achievements.map((ach) => (
                      <span
                        key={ach}
                        className="inline-flex items-center gap-1 rounded-lg border border-amber-400/25 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-200"
                      >
                        <Award className="h-3 w-3 shrink-0" />
                        {ach}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#b7bed6]"
                    >
                      <Layers className="h-3 w-3 text-blue-300" />
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} GitHub repository`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#c7cde4] transition hover:border-purple-400/40 hover:text-white"
                      >
                        <GitHubMark className="h-3.5 w-3.5" />
                        Code
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-white/10 px-2.5 py-1.5 font-mono text-[11px] text-[#6c7491]">
                        <GitHubMark className="h-3 w-3" />
                        Repo soon
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#c7cde4] transition hover:border-blue-400/40 hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-white/10 px-2.5 py-1.5 font-mono text-[11px] text-[#6c7491]">
                        <ExternalLink className="h-3 w-3" />
                        Demo soon
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-purple-300 transition hover:text-purple-200"
                  >
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
