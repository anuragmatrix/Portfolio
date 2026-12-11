"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Compass,
  Copy,
  Check,
} from "lucide-react";
import type { ProfileData } from "@/types/portfolio";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ensureGsapScrollTrigger } from "@/lib/gsap";

export function ContactSection({ profile }: { profile: ProfileData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const visionQuoteRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleSocials = profile.socialLinks.filter(
    (l) => Boolean(l.href) || (l.handle && !l.handle.includes("src/data/"))
  );

  const handleCopyHandle = async (id: string, handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const { gsap, ScrollTrigger } = ensureGsapScrollTrigger();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (visionQuoteRef.current) {
          gsap.fromTo(
            visionQuoteRef.current,
            { opacity: 0.2, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: visionQuoteRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        const blocks = el.querySelectorAll("[data-finale-block]");
        if (blocks.length > 0) {
          gsap.fromTo(
            blocks,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el.querySelector("[data-finale-grid]"),
                start: "top 82%",
                once: true,
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, el);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message || "Could not send message. Please check your entries."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Thank you! Your message has been received.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting the contact form.");
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 pb-32 sm:px-6 sm:pt-32 lg:px-8"
    >
      {/* Closing Future Vision Manifesto */}
      <div
        ref={visionQuoteRef}
        className="glass-panel relative overflow-hidden rounded-3xl border-purple-500/20 p-8 sm:p-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[32rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-rose-500/15 via-purple-500/20 to-blue-500/15 blur-[100px]"
        />

        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1 font-mono text-xs tracking-wider text-purple-200 uppercase">
            <Compass className="h-3.5 w-3.5 text-rose-300" />
            <span>08 // Future Vision</span>
          </div>

          <h2 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-white sm:text-4xl lg:leading-[1.12]">
            {profile.about.visionStatement}
          </h2>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#b7bed6] sm:text-base">
            {profile.about.closingStatement}
          </p>
        </div>
      </div>

      {/* Contact Form & Direct Channels */}
      <div data-finale-grid className="mt-10 grid gap-8 lg:grid-cols-12">
        <div data-finale-block className="space-y-5 lg:col-span-5">
          <div className="glass-panel rounded-3xl p-6 sm:p-7">
            <p className="font-mono text-xs tracking-wider text-purple-300 uppercase">
              Let&apos;s Connect
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
              Open to Collaborations &amp; Ideas
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#a8b0cb]">
              {profile.availabilityNote}
            </p>

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-white transition hover:border-purple-400/40"
              >
                <Mail className="h-4 w-4 text-purple-300" />
                {profile.email}
              </a>
            )}

            {visibleSocials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {visibleSocials.map((link) =>
                  link.href ? (
                    <a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition hover:border-purple-400/40 hover:bg-white/[0.08]"
                    >
                      <SocialIcon
                        platform={link.platform}
                        className="h-3.5 w-3.5 text-purple-300"
                      />
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#8b93b3]" />
                    </a>
                  ) : (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => handleCopyHandle(link.id, link.handle)}
                      title={`Copy ${link.label} username`}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition hover:border-purple-400/40 hover:bg-white/[0.08]"
                    >
                      <SocialIcon
                        platform={link.platform}
                        className="h-3.5 w-3.5 text-purple-300"
                      />
                      <span>
                        {link.label}: {link.handle}
                      </span>
                      {copiedId === link.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[#8b93b3]" />
                      )}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>

        <div data-finale-block className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="glass-panel rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[#a1a8c2]">
              Hackathon collaborations, Orvylio feedback, or mentorship — reach
              out directly below.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-[#a1a8c2]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-[#07080f] px-4 py-3 text-sm text-white placeholder-[#565e7a] transition focus:border-purple-400 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-[#a1a8c2]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#07080f] px-4 py-3 text-sm text-white placeholder-[#565e7a] transition focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-xs text-[#a1a8c2]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, subject: e.target.value }))
                }
                placeholder="Collaboration / Orvylio / Opportunity"
                className="w-full rounded-xl border border-white/10 bg-[#07080f] px-4 py-3 text-sm text-white placeholder-[#565e7a] transition focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-[#a1a8c2]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Share a quick message..."
                className="w-full resize-y rounded-xl border border-white/10 bg-[#07080f] px-4 py-3 text-sm text-white placeholder-[#565e7a] transition focus:border-purple-400 focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                  status === "success"
                    ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                    : "border-rose-400/30 bg-rose-500/10 text-rose-200"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#050508] shadow-lg transition hover:bg-purple-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
