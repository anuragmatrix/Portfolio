import Link from "next/link";
import { ProfileData } from "@/types/portfolio";
import { navigationItems } from "@/data/navigation";

export function Footer({ profile }: { profile: ProfileData }) {
  const configuredLinks = profile.socialLinks.filter((l) => Boolean(l.href));

  return (
    <footer className="no-print border-t border-white/10 bg-[#040407]/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 via-blue-500 to-pink-500 font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-white">
                {profile.initials}
              </span>
              <div>
                <p className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white">
                  {profile.name}
                </p>
                <p className="text-xs text-[#6c7491]">{profile.tagline}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#a1a8c2]">
              Built with a centralized, growth-ready architecture designed to
              evolve alongside my engineering education, Orvylio, projects, and
              credentials.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#a1a8c2]">
              {navigationItems.slice(0, 6).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            {configuredLinks.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {configuredLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-[#a1a8c2] transition hover:border-purple-400/40 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#6c7491] sm:flex-row sm:items-center">
          <p>
            © 2026 {profile.name}. All content managed via{" "}
            <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-purple-300">
              src/data/
            </code>
            .
          </p>
          <p className="font-mono text-[11px]">
            SVIET · IKGPTU · Founder of Orvylio
          </p>
        </div>
      </div>
    </footer>
  );
}
