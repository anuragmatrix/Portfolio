"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Search,
  Award,
  FileText,
  Download,
  Maximize2,
  ExternalLink,
  Upload,
  X,
  Trash2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { CertificateCategory, CertificateItem } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/MotionPrimitives";
import { ensureGsapScrollTrigger } from "@/lib/gsap";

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
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | CertificateCategory
  >("All");
  const [sessionDemos, setSessionDemos] = useState<CertificateItem[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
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

  const bookList = filtered.length > 0 ? filtered : allCertificates;
  const activeCert =
    activeIndex !== null && bookList[activeIndex]
      ? bookList[activeIndex]
      : null;

  const openBookAt = (idx: number) => {
    setFlipDirection(1);
    setActiveIndex(idx);
  };

  const closeBook = () => setActiveIndex(null);

  const goPrev = () => {
    if (activeIndex === null || bookList.length <= 1) return;
    setFlipDirection(-1);
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + bookList.length) % bookList.length
    );
  };

  const goNext = () => {
    if (activeIndex === null || bookList.length <= 1) return;
    setFlipDirection(1);
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % bookList.length
    );
  };

  // Keyboard navigation inside the 3D Folio Book modal
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBook();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, bookList.length]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap, ScrollTrigger } = ensureGsapScrollTrigger();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = el.querySelectorAll("[data-cert-card]");
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 24, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el.querySelector("[data-cert-stage]"),
                start: "top 84%",
                once: true,
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, el);

    return () => ctx.revert();
  }, [filtered.length]);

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
      issuer: "Local Preview",
      issueDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      }),
      category: selectedCategory === "All" ? "Technical" : selectedCategory,
      description: "Temporary preview loaded from your device.",
      fileUrl: objectUrl,
      fileType: isPdf ? "pdf" : "image",
    };

    setSessionDemos((prev) => [demoItem, ...prev]);
    e.target.value = "";
  };

  const removeSessionDemo = (id: string) => {
    if (activeCert?.id === id) setActiveIndex(null);
    setSessionDemos((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.fileUrl);
      return prev.filter((item) => item.id !== id);
    });
  };

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          chapter="06"
          eyebrow="Certificates"
          title="Credentials & Certificates"
          description="Verified academic, hackathon, and technical credentials — browse the grid or open the interactive credential book."
        />

        <div className="flex flex-wrap items-center gap-2.5">
          {bookList.length > 0 && (
            <button
              type="button"
              onClick={() => openBookAt(0)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#050508] shadow-md transition hover:bg-purple-100"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Open Credential Book ({bookList.length})
            </button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,application/pdf"
            onChange={handleLocalPreviewFile}
            className="hidden"
            aria-label="Preview a certificate file"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#d4daf0] transition hover:border-purple-400/40 hover:text-white"
          >
            <Upload className="h-3.5 w-3.5 text-purple-300" />
            Preview File
          </button>
        </div>
      </div>

      {/* Search & Category Filter */}
      {allCertificates.length > 0 && (
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6c7491]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(null);
              }}
              placeholder="Search certificates..."
              aria-label="Search certificates"
              className="w-full rounded-full border border-white/10 bg-[#090a12] py-2.5 pr-4 pl-10 text-sm text-white placeholder-[#6c7491] transition focus:border-purple-400 focus:outline-none"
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
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveIndex(null);
                  }}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-white text-[#050508]"
                      : "border border-white/10 bg-white/[0.03] text-[#a1a8c2] hover:border-white/20 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div data-cert-stage>
        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cert, idx) => {
              const isSession = cert.id.startsWith("session-");
              return (
                <article
                  key={cert.id}
                  data-cert-card
                  className="glass-panel glass-panel-hover flex h-full flex-col overflow-hidden rounded-2xl p-5"
                >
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
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => openBookAt(idx)}
                      aria-label={`Open ${cert.title} in credential book viewer`}
                      className="absolute right-2.5 bottom-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md transition hover:bg-purple-600/80"
                    >
                      <Maximize2 className="h-3 w-3" />
                      Flip View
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

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                      <div className="flex items-center gap-2">
                        <a
                          href={cert.fileUrl}
                          download
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition hover:border-purple-400/40"
                        >
                          <Download className="h-3.5 w-3.5 text-purple-300" />
                          Download
                        </a>
                        {cert.verificationUrl && (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#c7cde4] transition hover:text-white"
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
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-[11px] text-rose-300 hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            data-cert-card
            className="glass-panel mt-10 flex flex-col items-center justify-between gap-6 rounded-3xl p-8 text-center sm:flex-row sm:text-left"
          >
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                  {allCertificates.length === 0
                    ? "Verified Certificates Coming Soon"
                    : "No Matching Certificates"}
                </h3>
                <p className="mt-1 max-w-xl text-sm text-[#a1a8c2]">
                  {allCertificates.length === 0
                    ? "Official certificates from competitions and coursework will be published here directly."
                    : "Try clearing your search or switching back to All categories."}
                </p>
              </div>
            </div>

            {allCertificates.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="cursor-pointer rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* 3D Interactive Credential Book Viewer Modal */}
      {activeCert && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Credential Book — ${activeCert.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 backdrop-blur-md sm:p-6"
          onClick={closeBook}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col rounded-3xl border border-white/15 bg-[#090b13] p-4 shadow-[0_30px_100px_rgba(0,0,0,0.9)] sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Book Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-4 w-4 text-purple-300" />
                <span className="font-mono text-xs tracking-wider text-[#c7cde4] uppercase">
                  Credential Folio · Page{" "}
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(bookList.length).padStart(2, "0")}
                </span>
              </div>

              <button
                type="button"
                onClick={closeBook}
                aria-label="Close credential book"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 3D Page-Flip Spread */}
            <div
              className="relative mt-4 flex-1 overflow-y-auto sm:overflow-hidden"
              style={{ perspective: "1600px" }}
            >
              <AnimatePresence mode="wait" custom={flipDirection}>
                <motion.div
                  key={activeCert.id}
                  custom={flipDirection}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          rotateY: flipDirection > 0 ? 18 : -18,
                          x: flipDirection > 0 ? 36 : -36,
                          scale: 0.98,
                        }
                  }
                  animate={{
                    opacity: 1,
                    rotateY: 0,
                    x: 0,
                    scale: 1,
                  }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          rotateY: flipDirection > 0 ? -16 : 16,
                          x: flipDirection > 0 ? -32 : 32,
                          scale: 0.98,
                        }
                  }
                  transition={{
                    duration: prefersReduced ? 0.15 : 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="grid gap-5 rounded-2xl border border-white/10 bg-[#0d101c] p-4 sm:p-6 lg:grid-cols-12"
                >
                  {/* Left Book Page: Story & Metadata */}
                  <div className="flex flex-col justify-between border-white/10 lg:col-span-5 lg:border-r lg:pr-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-0.5 font-mono text-[10px] text-purple-200 uppercase">
                          {activeCert.category}
                        </span>
                        <span className="font-mono text-xs text-[#9ca4c4]">
                          {activeCert.issueDate}
                        </span>
                      </div>

                      <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white sm:text-3xl">
                        {activeCert.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-blue-300">
                        {activeCert.issuer}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#c4cbe3]">
                        {activeCert.description}
                      </p>

                      {activeCert.credentialId && (
                        <div className="mt-5 rounded-xl border border-white/10 bg-black/35 p-3">
                          <p className="font-mono text-[10px] tracking-wider text-[#8b93b3] uppercase">
                            Credential ID
                          </p>
                          <p className="mt-1 break-all font-mono text-xs text-purple-200">
                            {activeCert.credentialId}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                      <a
                        href={activeCert.fileUrl}
                        download
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#050508] transition hover:bg-purple-100"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download
                      </a>
                      {activeCert.verificationUrl && (
                        <a
                          href={activeCert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition hover:border-purple-400/40"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Verify
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Book Page: Certificate Plate */}
                  <div className="relative flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#050508] p-2 lg:col-span-7">
                    {/* Subtle book gutter shadow on left edge */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 hidden w-8 bg-gradient-to-r from-black/50 to-transparent lg:block"
                    />
                    {activeCert.fileType === "image" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={activeCert.fileUrl}
                        alt={activeCert.title}
                        className="max-h-[54vh] w-auto rounded-lg object-contain"
                      />
                    ) : (
                      <iframe
                        src={activeCert.fileUrl}
                        title={activeCert.title}
                        className="h-[54vh] w-full rounded-lg"
                      />
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Page Turn Controls */}
            {bookList.length > 1 && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition hover:border-purple-400/45 hover:bg-white/[0.1]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous Page
                </button>

                <div className="hidden items-center gap-1.5 sm:flex">
                  {bookList.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setFlipDirection(idx >= activeIndex ? 1 : -1);
                        setActiveIndex(idx);
                      }}
                      aria-label={`Go to page ${idx + 1}: ${item.title}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-6 bg-white"
                          : "w-2 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#050508] transition hover:bg-purple-100"
                >
                  Next Page
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
