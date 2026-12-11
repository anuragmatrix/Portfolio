import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ExternalLink,
  Layers,
  Users,
  Briefcase,
} from "lucide-react";
import { GitHubMark } from "@/components/ui/SocialIcon";
import { getAllProjects, getProjectBySlug } from "@/lib/content-service";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.name,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    allProjects[(currentIndex + 1) % allProjects.length] ?? null;

  return (
    <article className="mx-auto max-w-5xl px-4 pt-28 pb-24 sm:px-6 sm:pt-32 lg:px-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#c7cde4] transition hover:border-purple-400/40 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to All Projects
      </Link>

      {/* Hero Header */}
      <header className="glass-panel mt-6 rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 font-mono text-xs text-purple-200">
            {project.category}
          </span>
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-200">
            {project.status}
          </span>
          <span className="font-mono text-xs text-[#8b93b3]">
            {project.period}
          </span>
        </div>

        <h1 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-gradient-brand sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-3 text-lg text-[#c7cde4] sm:text-xl">
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap gap-4 text-xs text-[#b7bed6]">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
            <Briefcase className="h-3.5 w-3.5 text-purple-300" />
            Role: {project.role}
          </span>
          {project.team && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
              <Users className="h-3.5 w-3.5 text-blue-300" />
              {project.team}
            </span>
          )}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-purple-400/50"
            >
              <GitHubMark className="h-4 w-4" />
              View GitHub Repository
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-2.5 font-mono text-xs text-[#8b93b3]">
              <GitHubMark className="h-4 w-4" />
              Repository URL not published yet (add in src/data/projects.ts)
            </span>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              <ExternalLink className="h-4 w-4" />
              Open Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-2.5 font-mono text-xs text-[#8b93b3]">
              <ExternalLink className="h-4 w-4" />
              Live Demo URL pending
            </span>
          )}
        </div>
      </header>

      {/* Visual Banner */}
      {project.image && (
        <div className="glass-panel mt-8 overflow-hidden rounded-2xl p-2">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl">
            <Image
              src={project.image}
              alt={`${project.name} cover`}
              fill
              className="object-cover"
            />
          </div>
        </div>
      )}

      {/* Case Study Content */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <section className="glass-panel rounded-2xl p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
              Overview
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#b7bed6] sm:text-base">
              {project.longDescription.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                Problem &amp; Context
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#b7bed6]">
                {project.problemStatement}
              </p>
            </section>
            <section className="glass-panel rounded-2xl p-6">
              <h2 className="font-mono text-xs tracking-wider text-blue-300 uppercase">
                Approach &amp; Direction
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#b7bed6]">
                {project.solutionApproach}
              </p>
            </section>
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          {project.achievements.length > 0 && (
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="font-mono text-xs tracking-wider text-amber-200 uppercase">
                Recognition
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.achievements.map((ach) => (
                  <li
                    key={ach}
                    className="flex items-start gap-2 text-sm text-white"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="glass-panel rounded-2xl p-6">
            <h2 className="font-mono text-xs tracking-wider text-purple-300 uppercase">
              Focus &amp; Technologies
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#c7cde4]"
                >
                  <Layers className="h-3.5 w-3.5 text-blue-300" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Next Project Link */}
      {nextProject && nextProject.slug !== project.slug && (
        <div className="mt-10 flex justify-end">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="glass-panel glass-panel-hover inline-flex items-center gap-3 rounded-2xl px-6 py-4"
          >
            <div className="text-right">
              <p className="font-mono text-[11px] text-[#8b93b3] uppercase">
                Next Project
              </p>
              <p className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-white">
                {nextProject.name}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-purple-300" />
          </Link>
        </div>
      )}
    </article>
  );
}
