import { NextResponse } from "next/server";
import { PROFILE_LINKS } from "@/data/portfolio";
import { forwardLeadToN8n } from "@/lib/n8n-client";
import { checkRateLimit, getClientIp } from "@/lib/redis-cache";
import { EMAIL_RE, sanitizeInput } from "@/lib/sanitize";

interface ContactPayload {
  name?: string;
  email?: string;
  intent?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const rl = await checkRateLimit("contact", getClientIp(request), 6, 600);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Too many messages sent. Please try again in ${rl.retryAfterSec}s.`,
        },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
      );
    }

    const body = (await request.json()) as ContactPayload;
    const name = sanitizeInput(body.name, 100);
    const email = sanitizeInput(body.email, 160).toLowerCase();
    const intent = sanitizeInput(body.intent, 80) || "General Inquiry";
    const message = sanitizeInput(body.message, 2000);

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 8) {
      return NextResponse.json(
        { error: "Please write a message (at least 8 characters)." },
        { status: 400 }
      );
    }

    const n8nResult = await forwardLeadToN8n({
      name,
      email,
      intent,
      note: message,
      source: "portfolio-contact-form",
    });
    if (n8nResult.delivered) {
      return NextResponse.json({
        ok: true,
        provider: "n8n-webhook",
        message:
          n8nResult.message ||
          "Message sent to Taniya! She'll get back to you soon.",
      });
    }

    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3FormsKey) {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `[${intent}] Portfolio Message from ${name}`,
          from_name: name,
          email,
          message: `Intent: ${intent}\n\n${message}`,
        }),
      });

      if (w3Res.ok) {
        return NextResponse.json({
          ok: true,
          provider: "web3forms",
          message: "Message sent to Taniya! She'll get back to you soon.",
        });
      }
    }

    const fsRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(PROFILE_LINKS.email)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          intent,
          message,
          _subject: `[${intent}] Portfolio Inquiry from ${name}`,
        }),
      }
    );

    if (!fsRes.ok) {
      return NextResponse.json(
        {
          error:
            "Could not deliver automatically right now. Please email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      provider: "formsubmit",
      message: "Message sent to Taniya! She'll get back to you soon.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to send message right now. Please try email directly." },
      { status: 500 }
    );
  }
}
