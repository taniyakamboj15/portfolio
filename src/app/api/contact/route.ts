import { NextResponse } from "next/server";
import { deliverLeadMessage } from "@/lib/lead-delivery";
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

    const delivery = await deliverLeadMessage({
      name,
      email,
      intent,
      message,
      source: "Portfolio Contact Modal",
      subjectPrefix: "Portfolio Message",
    });

    if (!delivery.delivered) {
      return NextResponse.json(
        { error: delivery.error },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      provider: delivery.provider,
      message: "Message sent to Taniya! She'll get back to you soon.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to send message right now. Please try email directly." },
      { status: 500 }
    );
  }
}
