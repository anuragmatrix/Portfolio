"use client";

import { useState } from "react";
import { Download, Printer, FileText, CheckCircle2, Eye, EyeOff } from "lucide-react";
import type { PortfolioContent } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/MotionPrimitives";

export function ResumeSection({ content }: { content: PortfolioContent }) {
  const { profile, education, experience, projects, achievements, skills } =
    content;
  const [expanded, setExpanded] = useState(false);

  const handlePrintPdf = () => {
    setExpanded(true);
    setTimeout(() => window.print(), 120);
  };

  return (
    <section
      id="resume"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="no-print glass-panel flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-8 md:flex-row md:items-center">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          title="Resume & Snapshot"
          description="View a clean printable summary of education, Orvylio, projects, and milestones — or save directly as PDF."
        />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white transition hover:border-purple-400/40 hover:bg-white/[0.1] sm:text-sm"
          >
            {expanded ? (
              <>
                <EyeOff className="h-4 w-4 text-purple-300" />
                Hide Preview
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 text-purple-300" />
                Preview CV
              </>
            )}
          </button>

          {profile.resume.pdfUrl ? (
            <a
              href={profile.resume.pdfUrl}
              download={profile.resume.fileName}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#050508] transition hover:bg-purple-100 sm:text-sm"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          ) : (
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#050508] transition hover:bg-purple-100 sm:text-sm"
            >
              <Printer className="h-4 w-4" />
              Save / Print PDF
            </button>
          )}
        </div>
      </div>

      {/* Expandable on screen, always included when printing */}
      <div className={expanded ? "mt-8 block" : "hidden print:block"}>
        <div className="print-resume-sheet glass-panel mx-auto max-w-4xl rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {profile.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-purple-300">
                {profile.tagline}
              </p>
              <p className="mt-1 text-xs text-[#8b93b3]">
                {profile.location}
                {profile.email ? ` · ${profile.email}` : ""}
              </p>
            </div>

            <div className="no-print inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#a1a8c2]">
              <FileText className="h-3.5 w-3.5 text-purple-300" />
              Structured CV Preview
            </div>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-12">
            <div className="space-y-6 md:col-span-7">
              <div>
                <h4 className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                  Education
                </h4>
                <div className="mt-3 space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <p className="text-sm font-semibold text-white">
                        {edu.degree} — {edu.field}
                      </p>
                      <p className="text-xs text-[#c7cde4]">
                        {edu.institution} · {edu.university}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#8b93b3]">
                        {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                  Startup &amp; Experience
                </h4>
                <div className="mt-3 space-y-3">
                  {experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-white">
                          {exp.role} — {exp.organization}
                        </p>
                        <span className="font-mono text-[11px] text-[#8b93b3]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#b7bed6]">
                        {exp.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                  Projects
                </h4>
                <div className="mt-3 space-y-3">
                  {projects.map((project) => (
                    <div key={project.slug}>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-white">
                          {project.name}
                        </p>
                        <span className="font-mono text-[11px] text-[#8b93b3]">
                          {project.role}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#b7bed6]">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 md:col-span-5">
              <div>
                <h4 className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                  Achievements
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {achievements.map((ach) => (
                    <li key={ach.id} className="flex items-start gap-2 text-xs">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-300" />
                      <div>
                        <p className="font-semibold text-white">{ach.title}</p>
                        <p className="text-[#a1a8c2]">
                          {ach.project ? `Project: ${ach.project}` : ach.event}
                          {ach.team ? ` · ${ach.team}` : ""}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                  Skills (Early Foundations)
                </h4>
                <div className="mt-3 space-y-3">
                  {skills.map((cat) => (
                    <div key={cat.id}>
                      <p className="text-xs font-semibold text-white">
                        {cat.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#a1a8c2]">
                        {cat.items
                          .map((s) => `${s.name} (${s.level})`)
                          .join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
