"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Sparkles,
  Trophy,
  Rocket,
  Award,
  Camera,
} from "lucide-react";
import type { ProfileData } from "@/types/portfolio";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { TiltCard } from "@/components/ui/MotionPrimitives";

export function HeroSection({ profile }: { profile: ProfileData }) {
  const activeLinks = profile.socialLinks.filter((l) => Boolean(l.href));

  return (
    <section className="relative mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 sm:pt-14 sm:pb-28 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Typography & Identity */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1.5 text-xs font-medium text-purple-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>Founder of Orvylio</span>
            <span className="text-purple-400/60">·</span>
            <span className="text-[#a1a8c2]">B.Tech Engineering Student</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-[family-name:var(--font-space-grotesk)] text-5xl font-bold tracking-tight uppercase sm:text-6xl lg:text-7xl lg:leading-[1.02]"
          >
            <span className="text-gradient-brand block">
              {profile.name}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-wrap gap-2"
          >
            {profile.identities.map((identity) => (
              <span
                key={identity}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#c7cde4]"
              >
                {identity}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#a1a8c2] sm:text-lg"
          >
            {profile.heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-[length:200%_auto] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:bg-right hover:shadow-purple-500/40"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {profile.resume.pdfUrl ? (
              <a
                href={profile.resume.pdfUrl}
                download={profile.resume.fileName}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-purple-400/50 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-purple-300" />
                Download Resume
              </a>
            ) : (
              <Link
                href="/#resume"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-purple-400/50 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-purple-300" />
                View &amp; Download Resume
              </Link>
            )}
          </motion.div>

          {/* Social Links Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {activeLinks.length > 0 ? (
              activeLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#a1a8c2] transition hover:border-purple-400/40 hover:bg-white/[0.07] hover:text-white"
                >
                  <SocialIcon platform={link.platform} className="h-4 w-4 text-purple-300" />
                  <span>{link.label}</span>
                </a>
              ))
            ) : (
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-3.5 py-2 font-mono text-xs text-[#8b93b3] transition hover:border-purple-400/40 hover:text-purple-200"
              >
                <span>Social &amp; email links configurable in</span>
                <code className="text-purple-300">src/data/profile.ts</code>
              </Link>
            )}
          </motion.div>
        </div>

        {/* Right column: Futuristic Profile Frame + Floating Highlights */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <TiltCard className="p-5 sm:p-6" maxTilt={5}>
            <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#121426] via-[#090a12] to-[#160f24]">
              {profile.photo.src ? (
                <Image
                  src={profile.photo.src}
                  alt={profile.photo.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                  <div className="flex w-full items-center justify-between font-mono text-[11px] text-[#6c7491]">
                    <span>FOUNDER PROFILE</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      ACTIVE
                    </span>
                  </div>

                  <div className="relative my-auto flex flex-col items-center">
                    <div className="relative flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-to-br from-purple-500 via-blue-500 to-pink-500 p-[1.5px] shadow-[0_0_50px_-10px_rgba(139,92,246,0.55)]">
                      <div className="flex h-full w-full items-center justify-center rounded-[22px] bg-[#07080f]">
                        <span className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-wider text-gradient-brand">
                          {profile.initials}
                        </span>
                      </div>
                    </div>
                    <p className="mt-5 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-white">
                      {profile.name}
                    </p>
                    <p className="mt-1 text-xs text-[#a1a8c2]">
                      SVIET · IKGPTU · Founder of Orvylio
                    </p>
                  </div>

                  <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.03] px-3 py-2 text-[11px] text-[#8b93b3]">
                    <Camera className="h-3.5 w-3.5 shrink-0 text-purple-300" />
                    <span>
                      Photo ready: drop image in{" "}
                      <code className="font-mono text-purple-300">
                        public/images/
                      </code>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Verified Snapshot Highlights (Real Data Only) */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="flex items-center gap-2 text-xs font-medium text-purple-300">
                  <Rocket className="h-3.5 w-3.5" />
                  <span>Venture</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-white">
                  Orvylio Founder
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                  <Trophy className="h-3.5 w-3.5" />
                  <span>Eureka 1.0</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-white">
                  1st Place · ₹2,500
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="flex items-center gap-2 text-xs font-medium text-pink-300">
                  <Award className="h-3.5 w-3.5" />
                  <span>SIH 2026</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-white">
                  Top 50 · Round 1
                </p>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
