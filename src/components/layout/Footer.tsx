import Link from "next/link";
import { ProfileData } from "@/types/portfolio";
import { navigationItems } from "@/data/navigation";

export function Footer({ profile }: { profile: ProfileData }) {
  const configuredLinks = profile.socialLinks.filter((l) => Boolean(l.href));

  return (
    <footer className="no-print border-t border-white/10 bg-[#040407]/95">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 via-purple-500 to-blue-500 font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-white">
              {profile.initials}
            </span>
            <div>
              <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-white">
                {profile.name}
              </p>
              <p className="text-xs text-[#8b93b3]">{profile.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#a1a8c2]">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/#resume" className="transition hover:text-white">
              Resume
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 text-xs text-[#6c7491] sm:flex-row sm:items-center">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            {configuredLinks.map((link) => (
              <a
                key={link.id}
                href={link.href!}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9ca4c4] transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <span className="font-mono text-[11px] text-[#6c7491]">
              SVIET · IKGPTU · Orvylio
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
