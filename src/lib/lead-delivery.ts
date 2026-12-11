import { PROFILE_LINKS } from "@/data/portfolio";

export interface LeadDeliveryPayload {
  name: string;
  email: string;
  intent: string;
  message: string;
  source: "Portfolio Contact Modal" | "Ask AI Assistant";
  subjectPrefix: string;
}

export interface LeadDeliveryResult {
  delivered: boolean;
  provider?: "web3forms" | "formsubmit";
  error?: string;
}

/**
 * Delivers portfolio contact and Ask AI inquiry leads via Web3Forms
 * (including structured intent, source, reply-to, and formatted message),
 * falling back to FormSubmit only if Web3Forms is unconfigured or unavailable.
 */
export async function deliverLeadMessage(
  payload: LeadDeliveryPayload
): Promise<LeadDeliveryResult> {
  const { name, email, intent, message, source, subjectPrefix } = payload;
  const formattedSubject = `[${intent}] ${subjectPrefix} from ${name}`;
  const submittedAt = new Date().toISOString();
  const formattedBody = [
    `Intent: ${intent}`,
    `Source: ${source}`,
    `From: ${name} <${email}>`,
    `Submitted At: ${submittedAt}`,
    "",
    message,
  ].join("\n");

  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3FormsKey) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: formattedSubject,
          from_name: `${name} · Taniya Portfolio`,
          name,
          email,
          replyto: email,
          intent,
          source,
          submitted_at: submittedAt,
          message: formattedBody,
        }),
      });

      const w3Data = (await w3Res.json().catch(() => null)) as {
        success?: boolean;
      } | null;

      if (w3Res.ok && w3Data?.success !== false) {
        return { delivered: true, provider: "web3forms" };
      }
    } catch {
      // Fall through to secondary email bridge
    } finally {
      clearTimeout(timer);
    }
  }

  const fallbackController = new AbortController();
  const fallbackTimer = setTimeout(() => fallbackController.abort(), 8000);
  try {
    const fsRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(PROFILE_LINKS.email)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: fallbackController.signal,
        body: JSON.stringify({
          name,
          email,
          intent,
          source,
          message: formattedBody,
          _subject: formattedSubject,
          _replyto: email,
        }),
      }
    );

    if (fsRes.ok) {
      return { delivered: true, provider: "formsubmit" };
    }
  } catch {
    // Handled below
  } finally {
    clearTimeout(fallbackTimer);
  }

  return {
    delivered: false,
    error: "Could not deliver automatically right now. Please email directly.",
  };
}
