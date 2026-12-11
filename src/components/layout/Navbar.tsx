"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { navigationItems } from "@/data/navigation";

export function Navbar({ ownerName = "Anurag Gupta" }: { ownerName?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2.5" : "py-4"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-purple-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-full px-4 py-2 transition-all duration-300 sm:px-5 ${
            scrolled
              ? "border border-white/15 bg-[#090a12]/85 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl"
              : "border border-white/10 bg-black/35 backdrop-blur-md"
          }`}
        >
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 via-purple-500 to-blue-500 p-[1px]">
              <span className="flex h-full w-full items-center justify-center rounded-full bg-[#07080d] font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-white">
                AG
              </span>
            </span>
            <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold tracking-wide text-white transition-colors group-hover:text-purple-200">
              {ownerName}
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#b5bdd8] transition-colors hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/#resume"
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-[#d4daf0] transition hover:border-purple-400/40 hover:text-white sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5 text-purple-300" />
              Resume
            </Link>
            <Link
              href="/#contact"
              className="hidden items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#050508] transition hover:bg-purple-100 sm:inline-flex"
            >
              Connect
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/[0.12] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="glass-panel mt-2 rounded-2xl p-4 md:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#c7cde4] transition hover:bg-white/[0.08] hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#resume"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#c7cde4] transition hover:bg-white/[0.08] hover:text-white"
                >
                  Resume
                </Link>
              </li>
              <li>
                <Link
                  href="/#certificates"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#c7cde4] transition hover:bg-white/[0.08] hover:text-white"
                >
                  Certificates
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
