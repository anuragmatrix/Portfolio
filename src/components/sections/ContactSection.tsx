"use client";

import { useState } from "react";
import { Mail, Send, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import type { ProfileData } from "@/types/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function ContactSection({ profile }: { profile: ProfileData }) {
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
      setFeedback(
        data.message ||
          "Message validated and logged by the demo contact endpoint."
      );
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting the contact form.");
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 pb-28 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Contact"
        title="Let's Connect & Build"
        description={profile.availabilityNote}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Direct Email & Social Channels */}
        <Reveal className="space-y-4 lg:col-span-5">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-xs text-[#8b93b3] uppercase">
                  Direct Email
                </p>
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-semibold text-white transition hover:text-purple-300"
                  >
                    {profile.email}
                  </a>
                ) : (
                  <p className="text-sm text-[#a1a8c2]">
                    Add email in{" "}
                    <code className="font-mono text-xs text-purple-300">
                      src/data/profile.ts
                    </code>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white">
              Social &amp; Developer Profiles
            </h3>
            <div className="mt-4 space-y-2.5">
              {profile.socialLinks.map((link) =>
                link.href ? (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm transition hover:border-purple-400/40 hover:bg-white/[0.07]"
                  >
                    <span className="flex items-center gap-3 font-medium text-white">
                      <SocialIcon
                        platform={link.platform}
                        className="h-4 w-4 text-purple-300"
                      />
                      {link.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#8b93b3]" />
                  </a>
                ) : (
                  <div
                    key={link.id}
                    className="flex items-center justify-between rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-3 text-sm"
                  >
                    <span className="flex items-center gap-3 text-[#a1a8c2]">
                      <SocialIcon
                        platform={link.platform}
                        className="h-4 w-4 text-[#6c7491]"
                      />
                      {link.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#6c7491]">
                      Pending URL
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </Reveal>

        {/* Interactive Contact Form */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="glass-panel rounded-2xl p-6 sm:p-8"
          >
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[#a1a8c2]">
              Questions, hackathon collaborations, Orvylio feedback, or
              mentorship — drop a note below.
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

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[11px] text-[#6c7491]">
                API-ready handler at{" "}
                <code className="text-purple-300">/api/contact</code>
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition hover:shadow-purple-500/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
