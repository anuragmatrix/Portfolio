"use client";

import { useMemo, useRef, useState } from "react";
import {
  Search,
  Award,
  FileText,
  Image as ImageIcon,
  Download,
  Maximize2,
  ExternalLink,
  Upload,
  X,
  FolderPlus,
  Trash2,
} from "lucide-react";
import type { CertificateCategory, CertificateItem } from "@/types/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const CATEGORIES: ("All" | CertificateCategory)[] = [
  "All",
  "Technical",
  "Hackathon",
  "Startup & Entrepreneurship",
  "Coursework",
  "Other",
];

export function CertificatesSection({
  certificates,
}: {
  certificates: CertificateItem[];
}) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | CertificateCategory
  >("All");
  const [sessionDemos, setSessionDemos] = useState<CertificateItem[]>([]);
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const [showSetupGuide, setShowSetupGuide] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allCertificates = useMemo(
    () => [...certificates, ...sessionDemos],
    [certificates, sessionDemos]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allCertificates.filter((cert) => {
      const matchesCategory =
        selectedCategory === "All" || cert.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.category.toLowerCase().includes(q) ||
        cert.description.toLowerCase().includes(q) ||
        (cert.credentialId?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [allCertificates, query, selectedCategory]);

  const handleLocalPreviewFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    const demoItem: CertificateItem = {
      id: `session-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ""),
      issuer: "Local Browser Preview (Session Only)",
      issueDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      }),
      category: selectedCategory === "All" ? "Technical" : selectedCategory,
      description:
        "Temporary in-browser preview so you can test image/PDF rendering, search, filter, full-size modal, and download before saving permanently in src/data/certificates.ts.",
      fileUrl: objectUrl,
      fileType: isPdf ? "pdf" : "image",
    };

    setSessionDemos((prev) => [demoItem, ...prev]);
    e.target.value = "";
  };

  const removeSessionDemo = (id: string) => {
    setSessionDemos((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.fileUrl);
      return prev.filter((item) => item.id !== id);
    });
    if (activeCert?.id === id) setActiveCert(null);
  };

  return (
    <section
      id="certificates"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Certificates & Credentials"
          title="Verified Credential Vault"
          description="Supports certificate images and PDFs with instant search, category filtering, full-size modal viewing, optional credential IDs, and direct downloads. Zero fake certificates."
        />

        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,application/pdf"
            onChange={handleLocalPreviewFile}
            className="hidden"
            aria-label="Test preview local certificate file"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-purple-400/35 bg-purple-500/15 px-4 py-2.5 text-xs font-semibold text-purple-100 transition hover:bg-purple-500/25"
          >
            <Upload className="h-4 w-4" />
            Test Preview File (Image / PDF)
          </button>

          <button
            type="button"
            onClick={() => setShowSetupGuide((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-[#c7cde4] transition hover:bg-white/[0.08]"
          >
            <FolderPlus className="h-4 w-4 text-blue-300" />
            {showSetupGuide ? "Hide Add Guide" : "How to Add Permanently"}
          </button>
        </div>
      </div>

      {showSetupGuide && (
        <div className="glass-panel mt-6 rounded-2xl border-purple-500/25 p-5 sm:p-6">
          <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-white">
            Adding Unlimited Certificates Without Touching UI Code
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#b7bed6]">
            1. Copy your certificate image (<code>.png</code>,{" "}
            <code>.jpg</code>, <code>.webp</code>) or PDF (<code>.pdf</code>)
            into{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-purple-300">
              public/certificates/
            </code>
            .<br />
            2. Add an item to{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-purple-300">
              src/data/certificates.ts
            </code>{" "}
            with title, issuer, issueDate, category, description, fileUrl,
            fileType, and optional credentialId / verificationUrl.
          </p>
        </div>
      )}

      {/* Search & Category Filter Bar */}
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6c7491]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, issuer, or credential ID..."
            aria-label="Search certificates"
            className="w-full rounded-xl border border-white/10 bg-[#090a12] py-2.5 pr-4 pl-10 text-sm text-white placeholder-[#6c7491] transition focus:border-purple-400 focus:outline-none"
          />
        </div>

        <div
          role="group"
          aria-label="Filter certificates by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md shadow-purple-500/20"
                    : "border border-white/10 bg-white/[0.03] text-[#a1a8c2] hover:border-white/20 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Grid or Honest Ready State */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => {
            const isSession = cert.id.startsWith("session-");
            return (
              <Reveal key={cert.id} delay={idx * 0.05}>
                <article className="glass-panel glass-panel-hover flex h-full flex-col overflow-hidden rounded-2xl p-5">
                  {/* Certificate Preview Box */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#06070c]">
                    {cert.fileType === "image" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={cert.fileUrl}
                        alt={cert.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#121427] to-[#0a0b12] p-4 text-center">
                        <FileText className="h-9 w-9 text-purple-300" />
                        <span className="font-mono text-xs text-white">
                          PDF Credential
                        </span>
                        <span className="text-[11px] text-[#8b93b3]">
                          Click Full View to inspect document
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      aria-label={`Open full-size preview of ${cert.title}`}
                      className="absolute right-2.5 bottom-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 bg-black/75 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-md transition hover:bg-purple-600/80"
                    >
                      <Maximize2 className="h-3 w-3" />
                      Full View
                    </button>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[10px] text-purple-200 uppercase">
                        {cert.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#8b93b3]">
                        {cert.issueDate}
                      </span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-blue-300">
                      {cert.issuer}
                    </p>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#a1a8c2]">
                      {cert.description}
                    </p>

                    {cert.credentialId && (
                      <p className="mt-3 font-mono text-[11px] text-[#8b93b3]">
                        ID: {cert.credentialId}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                      <div className="flex items-center gap-2">
                        <a
                          href={cert.fileUrl}
                          download
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition hover:border-purple-400/40"
                        >
                          <Download className="h-3.5 w-3.5 text-purple-300" />
                          Download
                        </a>
                        {cert.verificationUrl && (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#c7cde4] transition hover:text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Verify
                          </a>
                        )}
                      </div>

                      {isSession && (
                        <button
                          type="button"
                          onClick={() => removeSessionDemo(cert.id)}
                          aria-label="Remove temporary preview"
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-rose-300 hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      ) : (
        <Reveal className="mt-8">
          <div className="glass-panel rounded-2xl border border-dashed border-white/15 p-8 text-center sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
              <Award className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
              {allCertificates.length === 0
                ? "No Certificates Added Yet — Ready for Your Real Credentials"
                : "No Matching Certificates Found"}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#a1a8c2]">
              {allCertificates.length === 0
                ? "To keep your portfolio 100% authentic, no placeholder or fabricated certificates are shown. Add real image or PDF certificates in src/data/certificates.ts, or test the gallery viewer right now using a local file."
                : "Try clearing your search query or switching back to the All category."}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {allCertificates.length === 0 ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-purple-500/20"
                >
                  <ImageIcon className="h-4 w-4" />
                  Try Previewing a Local Image or PDF
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedCategory("All");
                  }}
                  className="cursor-pointer rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>
        </Reveal>
      )}

      {/* Full-Size Modal Viewer */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="glass-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col rounded-2xl p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[11px] text-purple-300 uppercase">
                  {activeCert.category} · {activeCert.issueDate}
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                  {activeCert.title}
                </h3>
                <p className="text-xs text-[#a1a8c2]">{activeCert.issuer}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate viewer"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-white hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex-1 overflow-auto rounded-xl border border-white/10 bg-[#050508]">
              {activeCert.fileType === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeCert.fileUrl}
                  alt={activeCert.title}
                  className="mx-auto max-h-[62vh] w-auto object-contain p-2"
                />
              ) : (
                <iframe
                  src={activeCert.fileUrl}
                  title={activeCert.title}
                  className="h-[62vh] w-full"
                />
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#a1a8c2]">
                {activeCert.credentialId
                  ? `Credential ID: ${activeCert.credentialId}`
                  : activeCert.description}
              </p>
              <div className="flex items-center gap-2">
                {activeCert.verificationUrl && (
                  <a
                    href={activeCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Verify Credential
                  </a>
                )}
                <a
                  href={activeCert.fileUrl}
                  download
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
