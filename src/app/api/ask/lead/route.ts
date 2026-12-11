import { NextResponse } from "next/server";
import { PROFILE_LINKS } from "@/data/portfolio";
import { forwardLeadToN8n } from "@/lib/n8n-client";
import { checkRateLimit, getClientIp } from "@/lib/redis-cache";
import { EMAIL_RE, sanitizeInput } from "@/lib/sanitize";

interface LeadBody {
  name?: string;
  email?: string;
  intent?: string;
  note?: string;
}

/**
 * n8n Webhook + Web3Forms + Email fallback lead-capture endpoint triggered from Ask AI drawer.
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

    const n8nResult = await forwardLeadToN8n({
      name,
      email,
      intent,
      note,
      source: "portfolio-ai-agent",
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
          subject: `[${intent}] AI Assistant Lead from ${name}`,
          from_name: name,
          email,
          message: `Intent: ${intent}\n\n${note}`,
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
          message: `[AI Chat Lead · ${intent}]\n${note}`,
          _subject: `[${intent}] AI Assistant Lead from ${name}`,
        }),
      }
    );

    if (!fsRes.ok) {
      return NextResponse.json(
        { error: "Unable to forward lead automatically right now." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      provider: "email-bridge",
      message: "Message sent to Taniya! She'll get back to you soon.",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit lead." },
      { status: 500 }
    );
  }
}
