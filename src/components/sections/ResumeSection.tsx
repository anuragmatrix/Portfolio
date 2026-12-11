"use client";

import { Download, Printer, FileText, CheckCircle2 } from "lucide-react";
import type { PortfolioContent } from "@/types/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function ResumeSection({ content }: { content: PortfolioContent }) {
  const { profile, education, experience, projects, achievements, skills } =
    content;

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <section
      id="resume"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="no-print flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Resume"
          title="Curriculum Vitae Preview"
          description="Rendered directly from your verified portfolio data so nothing is ever fabricated. Drop a custom PDF into public/resume/ anytime or export this sheet directly."
        />

        <div className="flex flex-wrap gap-3">
          {profile.resume.pdfUrl ? (
            <a
              href={profile.resume.pdfUrl}
              download={profile.resume.fileName}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition hover:shadow-purple-500/40"
            >
              <Download className="h-4 w-4" />
              Download Resume PDF
            </a>
          ) : (
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition hover:shadow-purple-500/40"
            >
              <Printer className="h-4 w-4" />
              Save / Print Resume PDF
            </button>
          )}
        </div>
      </div>

      <Reveal className="mt-10">
        <div className="print-resume-sheet glass-panel mx-auto max-w-4xl rounded-2xl p-6 sm:p-10">
          {/* Resume Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {profile.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-purple-300">
                {profile.tagline}
              </p>
              <p className="mt-1 text-xs text-[#8b93b3]">{profile.location}</p>
            </div>

            <div className="no-print inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#a1a8c2]">
              <FileText className="h-3.5 w-3.5 text-purple-300" />
              {profile.resume.pdfUrl
                ? `Linked PDF: ${profile.resume.fileName}`
                : "Live Verified Preview"}
            </div>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-12">
            {/* Main Column */}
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

            {/* Side Column */}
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
                  Skills (Beginner &amp; Foundational)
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

          <div className="no-print mt-6 border-t border-white/10 pt-4 text-xs text-[#8b93b3]">
            <span>
              Want to attach your own designed PDF? Place it at{" "}
              <code className="font-mono text-purple-300">
                public/resume/Anurag_Gupta_Resume.pdf
              </code>{" "}
              and set{" "}
              <code className="font-mono text-purple-300">resume.pdfUrl</code>{" "}
              in <code className="font-mono text-purple-300">src/data/profile.ts</code>.
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
