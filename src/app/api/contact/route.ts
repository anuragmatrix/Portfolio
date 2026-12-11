import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { profileData } from "@/data/profile";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildMailtoUrl(
  to: string,
  name: string,
  senderEmail: string,
  subject: string,
  message: string
): string {
  const fullSubject = `[Portfolio] ${subject}`;
  const fullBody = `From: ${name} (${senderEmail})\n\n${message}`;
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(
    fullSubject
  )}&body=${encodeURIComponent(fullBody)}`;
}

/**
 * CONTACT & DIRECT INBOX DELIVERY HANDLER
 * ---------------------------------------
 * Delivers messages to anurag.engineering77@gmail.com via:
 * 1) Resend API (RESEND_API_KEY)
 * 2) Gmail / SMTP via Nodemailer (GMAIL_APP_PASSWORD or SMTP_HOST/USER/PASS)
 * 3) Pre-filled mailto handoff fallback when server email credentials aren't set yet.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.replace(/[\r\n]+/g, " ").trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, message: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length < 2 || message.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please include a subject and a message of at least 10 characters.",
        },
        { status: 400 }
      );
    }

    const recipient = profileData.email ?? "anurag.engineering77@gmail.com";
    const mailtoUrl = buildMailtoUrl(recipient, name, email, subject, message);

    // 1) Resend delivery
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL?.trim() ||
            "Portfolio Contact <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject: `[Portfolio Message] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
          html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Subject:</strong> ${escapeHtml(subject)}</p><hr /><p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>`,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          message: `Your message has been sent directly to ${recipient}.`,
        });
      }
    }

    // 2) Gmail App Password or custom SMTP via Nodemailer
    const gmailUser = process.env.GMAIL_USER?.trim() || recipient;
    const gmailPass = process.env.GMAIL_APP_PASSWORD?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();

    if (gmailPass || (smtpHost && smtpUser && smtpPass)) {
      const transporter = gmailPass
        ? nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: gmailUser,
              pass: gmailPass,
            },
          })
        : nodemailer.createTransport({
            host: smtpHost,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_SECURE === "true",
            auth: {
              user: smtpUser,
              pass: smtpPass,
            },
          });

      await transporter.sendMail({
        from: `"${name.replace(/"/g, "")} (Portfolio)" <${gmailPass ? gmailUser : smtpUser}>`,
        to: recipient,
        replyTo: email,
        subject: `[Portfolio Message] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Subject:</strong> ${escapeHtml(subject)}</p><hr /><p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>`,
      });

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: `Your message has been sent directly to ${recipient}.`,
      });
    }

    // 3) Graceful pre-filled mailto handoff when SMTP/Resend env vars are not configured yet
    return NextResponse.json({
      ok: true,
      delivered: false,
      mailtoUrl,
      message: `Form validated! Click "Send to ${recipient}" below to send directly from your email app, or configure Gmail App Password in .env.local for instant background delivery.`,
    });
  } catch (err) {
    console.error("Contact delivery error:", err);
    return NextResponse.json(
      { ok: false, message: "Could not process message right now. Please try emailing directly." },
      { status: 500 }
    );
  }
}
