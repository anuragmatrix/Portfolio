"use client";

import { useEffect, useState } from "react";
import { ensureGsapScrollTrigger } from "@/lib/gsap";

const STORY_CHAPTERS = [
  { id: "hero", label: "Top" },
  { id: "about", label: "Intro" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Orvylio" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Awards" },
  { id: "certificates", label: "Certificates" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Connect" },
];

export function ScrollProgressRail() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const { ScrollTrigger } = ensureGsapScrollTrigger();

    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    const triggers: ScrollTrigger[] = [];

    STORY_CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveId(chapter.id),
          onEnterBack: () => setActiveId(chapter.id),
        })
      );
    });

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Subtle 2px top progress bar */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/[0.04]"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-rose-500 via-purple-500 to-blue-400 transition-transform duration-75 will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Minimal dot rail on large screens */}
      <aside
        aria-label="Section navigation"
        className="no-print fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
      >
        {STORY_CHAPTERS.map((chapter) => {
          const isActive = chapter.id === activeId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleJump(chapter.id)}
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? "true" : undefined}
              className="group flex cursor-pointer items-center gap-2.5 py-0.5"
            >
              <span
                className={`rounded-full bg-[#090a12]/90 px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase backdrop-blur-md transition-opacity ${
                  isActive
                    ? "text-white opacity-100"
                    : "text-[#9ca4c4] opacity-0 group-hover:opacity-100"
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  isActive
                    ? "h-2.5 w-2.5 bg-gradient-to-r from-rose-400 via-purple-400 to-blue-400 shadow-[0_0_10px_rgba(167,139,250,0.8)]"
                    : "h-1.5 w-1.5 bg-white/25 group-hover:scale-125 group-hover:bg-white/70"
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
