"use client";

import { FormEvent, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  Loader2,
  MessageSquare,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { PROFILE, PROFILE_LINKS } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";

const INTENT_OPTIONS = [
  "Hiring / Job Role",
  "Interview Request",
  "AI / Full-Stack Project",
  "Freelance / Collaboration",
  "General Inquiry",
];

interface ContactFooterProps {
  onOpenAsk: () => void;
  onOpenResume: () => void;
}

/**
 * Pure dnh2703.work-inspired editorial footer:
 * - Clean full-width headline + pill actions (no bulky side box)
 * - Theme-matched web message modal with Intent selector
 * - Calligraphic "Taniya Kamboj" signature on the right of the footer
 */
export function ContactFooter({ onOpenAsk, onOpenResume }: ContactFooterProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [intent, setIntent] = useState(INTENT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, intent, message }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Failed to send right now. You can email directly."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message sent!");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending. Please email directly.");
    }
  };

  return (
    <>
      <footer
        id="contact"
        className="relative z-30 scroll-mt-16 border-t border-[#f4efe6]/10 bg-[#0d0d0e]/95 px-4 pt-24 pb-12 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-4xl">
              <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-[#f4efe6] sm:text-7xl lg:text-[5.5rem]">
                Let&apos;s build
                <span className="mt-1 block">
                  <span className="font-serif-editorial font-normal italic text-[#f4efe6]">
                    something
                  </span>{" "}
                  <span className="text-[#e54826]">good.</span>
                </span>
              </h2>

              {/* Clean Pill Row matching dnh2703.work (Copy button removed) */}
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={`mailto:${PROFILE_LINKS.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4efe6] px-6 py-3.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-white sm:text-sm"
                >
                  <span>{PROFILE_LINKS.email}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => {
                    setStatus("idle");
                    setFeedback("");
                    setFormOpen(true);
                  }}
                  data-cursor="WRITE"
                  className="inline-flex items-center gap-2 rounded-full border border-[#e54826]/60 bg-[#e54826]/10 px-5 py-3.5 text-xs font-semibold text-[#ff6f4f] transition-colors hover:border-[#e54826] hover:bg-[#e54826] hover:text-[#f4efe6] sm:text-sm"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Send a message</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-full border border-[#f4efe6]/15 bg-transparent px-4 py-3.5 text-xs font-medium text-[#9d968d] transition-colors hover:border-[#f4efe6]/40 hover:text-[#f4efe6] sm:text-sm"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </button>
              </div>
            </div>

            {/* Handwritten Signature on Right Corner of Footer */}
            <div className="self-end text-right select-none">
              <div className="inline-block -rotate-2">
                <p className="font-signature text-4xl tracking-wide text-[#f4efe6]/90 sm:text-5xl">
                  {PROFILE.name}
                </p>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 18"
                  className="mt-0.5 ml-auto h-3.5 w-44 text-[#e54826]"
                  fill="none"
                >
                  <path
                    d="M4 12 C 62 3, 148 3, 214 9"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#706a62]">
                Full-Stack &amp; AI Engineer
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#f4efe6]/10 pt-8 text-xs text-[#8b857c]">
            <div className="flex flex-wrap items-center gap-6 font-sans font-medium text-[#d6cfc5]">
              <a
                href={PROFILE_LINKS.github || "#projects"}
                target={PROFILE_LINKS.github ? "_blank" : undefined}
                rel={PROFILE_LINKS.github ? "noreferrer" : undefined}
                className="inline-flex items-center gap-1 transition-colors hover:text-[#e54826]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE_LINKS.linkedin || "#experience"}
                target={PROFILE_LINKS.linkedin ? "_blank" : undefined}
                rel={PROFILE_LINKS.linkedin ? "noreferrer" : undefined}
                className="inline-flex items-center gap-1 transition-colors hover:text-[#e54826]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${PROFILE_LINKS.email}`}
                className="inline-flex items-center gap-1 transition-colors hover:text-[#e54826]"
              >
                <span>Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="font-mono text-[11px] text-[#706a62]">
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
            </p>

            <button
              type="button"
              onClick={onOpenAsk}
              data-cursor="ASK"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#f4efe6] py-1.5 pr-2 pl-4 text-xs font-semibold text-[#111111] shadow-lg transition-transform hover:scale-[1.03]"
            >
              <span>Ask me anything</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e54826] font-mono text-[10px] font-bold text-[#f4efe6]">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </footer>

      {/* Theme-matched Editorial Web Message Modal rendered at document.body */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {formOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setFormOpen(false)}
                className="no-print fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ y: 24, opacity: 0, scale: 0.97 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: 16, opacity: 0, scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  data-lenis-prevent
                  className="max-h-[90vh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-[#f4efe6]/15 bg-[#121214] p-6 text-[#f4efe6] shadow-2xl sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e54826]">
                        Start a Conversation
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                        Send a{" "}
                        <span className="font-serif-editorial font-normal italic text-[#e54826]">
                          message
                        </span>
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormOpen(false)}
                      aria-label="Close contact form"
                      className="rounded-full border border-[#f4efe6]/15 p-2 text-[#9d968d] transition-colors hover:border-[#e54826] hover:text-[#f4efe6]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] text-[#9d968d]">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full rounded-2xl border border-[#f4efe6]/15 bg-[#0b0b0d] px-4 py-3 text-sm text-[#f4efe6] placeholder:text-[#5c5750] focus:border-[#e54826] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] text-[#9d968d]">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full rounded-2xl border border-[#f4efe6]/15 bg-[#0b0b0d] px-4 py-3 text-sm text-[#f4efe6] placeholder:text-[#5c5750] focus:border-[#e54826] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] text-[#9d968d]">
                        What&apos;s this about?
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {INTENT_OPTIONS.map((opt) => {
                          const selected = opt === intent;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setIntent(opt)}
                              className={`rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                                selected
                                  ? "border-[#e54826] bg-[#e54826] font-semibold text-[#f4efe6]"
                                  : "border-[#f4efe6]/15 bg-[#0b0b0d] text-[#b9b2a8] hover:border-[#e54826]/60 hover:text-[#f4efe6]"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] text-[#9d968d]">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        required
                        minLength={8}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the role, team, or AI system you're building..."
                        className="w-full rounded-2xl border border-[#f4efe6]/15 bg-[#0b0b0d] px-4 py-3 text-sm text-[#f4efe6] placeholder:text-[#5c5750] focus:border-[#e54826] focus:outline-none"
                      />
                    </div>

                    {feedback && (
                      <p
                        className={`rounded-xl border px-3.5 py-2.5 font-mono text-xs ${
                          status === "success"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                        }`}
                      >
                        {feedback}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="inline-flex items-center gap-2 rounded-full bg-[#e54826] px-6 py-3 text-xs font-semibold text-[#f4efe6] transition-colors hover:bg-[#ff5733] disabled:opacity-60"
                      >
                        {status === "sending" ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-3.5 w-3.5" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`mailto:${PROFILE_LINKS.email}`}
                        className="font-mono text-[11px] text-[#8b857c] transition-colors hover:text-[#f4efe6]"
                      >
                        or email {PROFILE_LINKS.email} ↗
                      </a>
                    </div>
                  </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
