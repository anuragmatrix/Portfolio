import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

/**
 * FUTURE-READY CONTACT API HANDLER
 * --------------------------------
 * Validates contact submissions cleanly on the server.
 * Connect Resend, Nodemailer, or a database table here when deploying to production.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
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

    return NextResponse.json({
      ok: true,
      message:
        "Thank you! Your message passed validation (demo mode — connect an email provider in src/app/api/contact/route.ts for live inbox delivery).",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
