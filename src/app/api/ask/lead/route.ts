import { NextResponse } from "next/server";
import { deliverLeadMessage } from "@/lib/lead-delivery";
import { checkRateLimit, getClientIp } from "@/lib/redis-cache";
import { EMAIL_RE, sanitizeInput } from "@/lib/sanitize";

interface LeadBody {
  name?: string;
  email?: string;
  intent?: string;
  note?: string;
}

/**
 * Web3Forms lead-capture endpoint triggered from the Ask AI drawer.
 */
export async function POST(req: Request) {
  try {
    const rl = await checkRateLimit("lead", getClientIp(req), 6, 600);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Too many inquiries. Please try again in ${rl.retryAfterSec}s.`,
        },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
      );
    }

    const body = (await req.json()) as LeadBody;
    const name = sanitizeInput(body.name, 100);
    const email = sanitizeInput(body.email, 160).toLowerCase();
    const intent = sanitizeInput(body.intent, 80) || "Interview / Hiring";
    const note = sanitizeInput(body.note, 2000);

    if (!name || name.length < 2 || !EMAIL_RE.test(email) || note.length < 5) {
      return NextResponse.json(
        { error: "Enter valid name, email, and short note." },
        { status: 400 }
      );
    }

    const delivery = await deliverLeadMessage({
      name,
      email,
      intent,
      message: note,
      source: "Ask AI Assistant",
      subjectPrefix: "AI Assistant Lead",
    });

    if (!delivery.delivered) {
      return NextResponse.json(
        { error: "Unable to forward inquiry automatically right now." },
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
      { error: "Failed to submit inquiry." },
      { status: 500 }
    );
  }
}
