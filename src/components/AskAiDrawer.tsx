"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bot,
  CalendarCheck,
  Loader2,
  Send,
  Sparkles,
  User,
  Wrench,
  X,
} from "lucide-react";
import type { AgentTraceMeta, UiActionPayload } from "@/app/api/ask/route";
import { PROFILE } from "@/data/portfolio";

interface Message {
  role: "assistant" | "user";
  text: string;
  trace?: AgentTraceMeta;
}

const LEAD_INTENTS = [
  "Hiring / Job Role",
  "Interview Request",
  "AI / Full-Stack Project",
  "General Inquiry",
];

const SUGGESTED_PROMPTS = [
  "Show me NovaOps RAG architecture",
  "Fetch Taniya's live GitHub repositories",
  "What did she build at 75way Technologies?",
  "Send a hiring or project inquiry",
];

function InlineFormatted({ text }: { text: string }) {
  const tokens = text.split(
    /(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+)/g
  );
  return (
    <>
      {tokens.map((part, j) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={j} className="font-semibold text-[#f4efe6]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={j}
              className="mx-0.5 rounded bg-[#0d0d10] px-1.5 py-0.5 font-mono text-[10.5px] text-[#ff8b6e] ring-1 ring-[#f4efe6]/10"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (/^https?:\/\//.test(part)) {
          const cleanUrl = part.replace(/[.,;]+$/, "");
          return (
            <a
              key={j}
              href={cleanUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#e54826]/70 underline-offset-2 transition-colors hover:text-[#ff7b5c]"
            >
              {cleanUrl.replace(/^https?:\/\//, "")}
            </a>
          );
        }
        return <span key={j}>{part}</span>;
      })}
    </>
  );
}

function FormattedText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;

        if (/^[-•*]\s+/.test(trimmed)) {
          const itemText = trimmed.replace(/^[-•*]\s+/, "");
          return (
            <div key={i} className="flex items-start gap-2 leading-relaxed">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e54826]" />
              <span>
                <InlineFormatted text={itemText} />
              </span>
            </div>
          );
        }

        if (/^#{1,3}\s+/.test(trimmed)) {
          const heading = trimmed.replace(/^#{1,3}\s+/, "");
          return (
            <p key={i} className="font-semibold text-[#f4efe6] leading-relaxed">
              <InlineFormatted text={heading} />
            </p>
          );
        }

        return (
          <p key={i} className="leading-relaxed">
            <InlineFormatted text={trimmed} />
          </p>
        );
      })}
    </div>
  );
}

interface AskAiDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenProject: (projectId: string) => void;
  onOpenResume: () => void;
}

export function AskAiDrawer({
  open,
  onClose,
  onOpenProject,
  onOpenResume,
}: AskAiDrawerProps) {
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [showTrace, setShowTrace] = useState(true);
  const [showLeadCard, setShowLeadCard] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadIntent, setLeadIntent] = useState(LEAD_INTENTS[0]);
  const [leadNote, setLeadNote] = useState("");
  const [leadStatus, setLeadStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [leadFeedback, setLeadFeedback] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: `Hi! I'm **${PROFILE.name}'s RAG + Tool-Calling AI**. Ask about **NovaOps**, **React Flow (50+ nodes)**, live **GitHub repos**, or **send a direct inquiry**.`,
    },
  ]);

  const scrollBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = scrollBoxRef.current;
    if (box) {
      box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
    }
  }, [messages, streaming, showLeadCard]);

  const runUiAction = (act: UiActionPayload) => {
    if (act.type === "open_project" && act.target) {
      onClose();
      onOpenProject(act.target);
    } else if (act.type === "open_resume") {
      onClose();
      onOpenResume();
    } else if (act.type === "scroll_to" && act.target) {
      onClose();
      document.getElementById(act.target)?.scrollIntoView({ behavior: "smooth" });
    } else if (act.type === "open_lead_form") {
      setShowLeadCard(true);
    }
  };

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "assistant", text: "" },
    ]);
    setInput("");
    setStreaming(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });

      if (!res.ok || !res.body) {
        let errText = "Unable to stream right now. Please try again.";
        try {
          const errJson = (await res.json()) as { error?: string };
          if (errJson.error) errText = errJson.error;
        } catch {
          // ignore
        }
        setMessages((prev) => {
          const next = [...prev];
          const last = next[next.length - 1];
          if (last?.role === "assistant") {
            next[next.length - 1] = { ...last, text: errText };
          }
          return next;
        });
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.trim()) continue;
          const evt = JSON.parse(line) as {
            type: "meta" | "delta" | "done";
            trace?: AgentTraceMeta;
            text?: string;
          };

          if (evt.type === "meta" && evt.trace) {
            const trace = evt.trace;
            if (
              trace.uiActions.some((a) => a.type === "open_lead_form")
            ) {
              setShowLeadCard(true);
            }
            setMessages((prev) => {
              const next = [...prev];
              const last = next[next.length - 1];
              if (last?.role === "assistant") {
                next[next.length - 1] = { ...last, trace };
              }
              return next;
            });
          } else if (evt.type === "delta" && evt.text) {
            const chunk = evt.text;
            setMessages((prev) => {
              const next = [...prev];
              const last = next[next.length - 1];
              if (last?.role === "assistant") {
                next[next.length - 1] = { ...last, text: last.text + chunk };
              }
              return next;
            });
          }
        }
      }
    } catch {
      setMessages((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last?.role === "assistant") {
          next[next.length - 1] = {
            ...last,
            text: "Unable to stream right now. Please try again or use the footer form.",
          };
        }
        return next;
      });
    } finally {
      setStreaming(false);
    }
  };

  const handleLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLeadStatus("sending");
    setLeadFeedback("");

    try {
      const res = await fetch("/api/ask/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName,
          email: leadEmail,
          intent: leadIntent,
          note: leadNote,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setLeadStatus("error");
        setLeadFeedback(data.error || "Could not send inquiry.");
        return;
      }
      setLeadStatus("sent");
      setLeadFeedback(data.message || "Sent!");
      setLeadName("");
      setLeadEmail("");
      setLeadNote("");
    } catch {
      setLeadStatus("error");
      setLeadFeedback("Network error while forwarding inquiry.");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendPrompt(input);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="no-print fixed inset-0 z-[90] flex items-end justify-end bg-black/75 p-0 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[86vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-[#f4efe6]/15 bg-[#121214] shadow-2xl sm:rounded-3xl"
          >
            {/* Header + Agent Trace toggle */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#f4efe6]/10 bg-[#17171a] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e54826]/15 text-[#e54826]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#f4efe6]">
                    Ask About Taniya
                  </h3>
                  <p className="font-mono text-[10px] text-[#8b857c]">
                    Streaming RAG · Tool Calling · Portfolio AI
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowTrace((t) => !t)}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                    showTrace
                      ? "border-[#e54826]/60 bg-[#e54826]/15 text-[#ff7b5c]"
                      : "border-[#f4efe6]/15 text-[#8b857c] hover:text-[#f4efe6]"
                  }`}
                >
                  <Activity className="h-3 w-3" />
                  <span>Trace</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close assistant"
                  className="rounded-lg p-1.5 text-[#9d968d] transition-colors hover:bg-white/10 hover:text-[#f4efe6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable messages */}
            <div
              ref={scrollBoxRef}
              data-lenis-prevent
              className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5"
            >
              {messages.map((msg, idx) => (
                <div key={idx} className="space-y-2">
                  <div
                    className={`flex gap-2.5 ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e54826]/15 text-[#e54826]">
                        <Bot className="h-3.5 w-3.5" />
                      </span>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs ${
                        msg.role === "user"
                          ? "bg-[#e54826] font-medium text-[#f4efe6]"
                          : "border border-[#f4efe6]/10 bg-[#19191d] text-[#d6cfc5]"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        msg.text ? (
                          <FormattedText text={msg.text} />
                        ) : (
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9d968d]">
                            <Loader2 className="h-3 w-3 animate-spin text-[#e54826]" />
                            Retrieving chunks...
                          </span>
                        )
                      ) : (
                        <p className="leading-relaxed">{msg.text}</p>
                      )}
                    </div>
                    {msg.role === "user" && (
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-zinc-300">
                        <User className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>

                  {/* Action Buttons from Tool Calling */}
                  {msg.role === "assistant" &&
                    msg.trace &&
                    msg.trace.uiActions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pl-9">
                        {msg.trace.uiActions.map((act, aIdx) => (
                          <button
                            key={aIdx}
                            type="button"
                            onClick={() => runUiAction(act)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#e54826]/45 bg-[#e54826]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#ff7b5c] transition-colors hover:bg-[#e54826] hover:text-white"
                          >
                            <Wrench className="h-2.5 w-2.5" />
                            <span>{act.label}</span>
                            <ArrowUpRight className="h-2.5 w-2.5" />
                          </button>
                        ))}
                      </div>
                    )}

                  {/* Point 5: Live Agent Trace Inspector */}
                  {showTrace && msg.role === "assistant" && msg.trace && (
                    <div className="ml-9 rounded-xl border border-[#f4efe6]/10 bg-[#0d0d10] p-2.5 font-mono text-[10px] text-[#9d968d]">
                      <div className="flex items-center justify-between gap-2 text-[#d6cfc5]">
                        <span>
                          RAG ({msg.trace.retrievalBackend}) ·{" "}
                          {msg.trace.generator}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`rounded px-1.5 py-0.5 text-[9px] ${
                              msg.trace.cacheStatus === "hit"
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-[#18181c] text-[#8b857c]"
                            }`}
                          >
                            {msg.trace.cacheStatus === "hit"
                              ? `CACHE HIT (${msg.trace.cacheBackend})`
                              : `RL:${msg.trace.rateLimitRemaining} (${msg.trace.cacheBackend})`}
                          </span>
                          <span className="text-[#e54826]">
                            {msg.trace.latencyMs}ms
                          </span>
                        </div>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {msg.trace.chunks.map((c) => (
                          <span
                            key={c.id}
                            className="rounded bg-[#18181c] px-1.5 py-0.5 text-[9px] text-[#b9b2a8]"
                          >
                            {c.id} ({c.score})
                          </span>
                        ))}
                      </div>
                      {msg.trace.toolsExecuted.length > 0 && (
                        <div className="mt-1.5 border-t border-[#f4efe6]/10 pt-1.5 text-[9px] text-emerald-400">
                          Tools:{" "}
                          {msg.trace.toolsExecuted
                            .map((t) => `${t.name} [${t.status}]`)
                            .join(" · ")}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Inline Direct Inquiry & Interview Connector */}
              {showLeadCard && (
                <form
                  onSubmit={handleLeadSubmit}
                  className="ml-9 space-y-2.5 rounded-2xl border border-[#e54826]/35 bg-[#17171b] p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#e54826]">
                      <CalendarCheck className="h-3.5 w-3.5" />
                      Direct Inquiry / Interview
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowLeadCard(false)}
                      className="text-[10px] text-[#8b857c] hover:text-[#f4efe6]"
                    >
                      Hide
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-lg border border-[#f4efe6]/12 bg-[#0d0d10] px-2.5 py-1.5 text-xs text-[#f4efe6] placeholder:text-[#6f6960] focus:border-[#e54826] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="Your Email"
                    className="w-full rounded-lg border border-[#f4efe6]/12 bg-[#0d0d10] px-2.5 py-1.5 text-xs text-[#f4efe6] placeholder:text-[#6f6960] focus:border-[#e54826] focus:outline-none"
                  />
                  <select
                    value={leadIntent}
                    onChange={(e) => setLeadIntent(e.target.value)}
                    aria-label="Inquiry intent"
                    className="w-full rounded-lg border border-[#f4efe6]/12 bg-[#0d0d10] px-2.5 py-1.5 text-xs text-[#f4efe6] focus:border-[#e54826] focus:outline-none"
                  >
                    {LEAD_INTENTS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={leadNote}
                    onChange={(e) => setLeadNote(e.target.value)}
                    placeholder="Role / interview slot / message"
                    className="w-full rounded-lg border border-[#f4efe6]/12 bg-[#0d0d10] px-2.5 py-1.5 text-xs text-[#f4efe6] placeholder:text-[#6f6960] focus:border-[#e54826] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={leadStatus === "sending"}
                    className="w-full rounded-lg bg-[#e54826] py-1.5 text-xs font-semibold text-[#f4efe6] hover:bg-[#ff5733] disabled:opacity-60"
                  >
                    {leadStatus === "sending"
                      ? "Sending message..."
                      : "Send Message"}
                  </button>
                  {leadFeedback && (
                    <p
                      className={`font-mono text-[10px] ${
                        leadStatus === "sent"
                          ? "text-emerald-400"
                          : "text-rose-400"
                      }`}
                    >
                      {leadFeedback}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Footer suggested prompts + input */}
            <div className="shrink-0 border-t border-[#f4efe6]/10 bg-[#141419] p-4">
              <div
                data-lenis-prevent
                className="mb-3 flex max-h-20 flex-wrap gap-1.5 overflow-y-auto"
              >
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendPrompt(prompt)}
                    className="rounded-full border border-[#f4efe6]/15 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#d6cfc5] transition-colors hover:border-[#e54826] hover:text-[#f4efe6]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about NovaOps, GitHub repos, or hire..."
                  className="flex-1 rounded-xl border border-[#f4efe6]/15 bg-[#0b0b0d] px-3.5 py-2.5 text-xs text-[#f4efe6] placeholder:text-[#8b857c] focus:border-[#e54826] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={streaming}
                  aria-label="Send question"
                  className="flex items-center justify-center rounded-xl bg-[#e54826] px-3.5 text-[#f4efe6] transition-colors hover:bg-[#ff5733] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
