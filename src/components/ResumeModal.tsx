"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Printer, X } from "lucide-react";
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROFILE_LINKS,
  PROJECTS,
} from "@/data/portfolio";

const RESUME_SKILLS = [
  {
    label: "Core Concepts",
    value:
      "Data Structures & Algorithms, OOP, DBMS, SQL, System Design Fundamentals, Microservices",
  },
  { label: "Languages", value: "JavaScript (ES6+), TypeScript, Python" },
  {
    label: "Frontend",
    value:
      "React.js, Next.js, Angular, HTML5, CSS3, SCSS, Tailwind CSS, React Flow, Responsive Design, Figma",
  },
  {
    label: "State & Performance",
    value:
      "Redux, Zustand, React Query (TanStack Query), GraphQL, Lazy Loading, Code Splitting, Webpack, Memoization",
  },
  {
    label: "Backend & Security",
    value:
      "Node.js, Express.js, FastAPI, REST APIs, WebSockets, Socket.IO, JWT, RBAC, API Rate Limiting, CORS, Google APIs",
  },
  {
    label: "Agentic AI & GenAI",
    value:
      "Multi-Agent Workflows, Tool/Function Calling, LangChain, RAG, Embeddings, Pinecone, OpenAI & Claude APIs, Prompt Engineering, n8n",
  },
  { label: "Databases", value: "MongoDB, PostgreSQL, MySQL, Redis" },
  {
    label: "Cloud & DevOps",
    value:
      "AWS (EC2, Lambda, S3), Docker, Docker Compose, Git, GitHub, GitHub Actions (CI/CD), Linux, Firebase",
  },
  { label: "Testing", value: "Jest, Vitest, React Testing Library, Supertest" },
  {
    label: "Tools & Practices",
    value: "Agile/Scrum, Postman, Swagger/OpenAPI, Slack, AI-assisted development tools",
  },
];

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const resumeProjects = PROJECTS.slice(0, 3);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="resume-print-root fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="resume-print-card flex max-h-[92vh] w-full max-w-[840px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-white text-zinc-900 shadow-2xl"
          >
            {/* Modal toolbar (hidden in @media print) */}
            <div className="no-print flex shrink-0 items-center justify-between border-b border-zinc-200 bg-zinc-50 px-5 py-3">
              <div>
                <h3 className="font-display text-sm font-bold text-zinc-950">
                  {PROFILE.name} — 1-Page Resume Preview
                </h3>
                <p className="font-mono text-[11px] text-zinc-500">
                  Formatted for single-page A4 print / PDF export
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#e54826] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#cc3c1d]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save 1-Page PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean Single-Page A4 Resume Sheet */}
            <div
              data-lenis-prevent
              className="resume-sheet min-h-0 flex-1 overflow-y-auto overscroll-contain bg-white px-6 py-5 text-[11.5px] leading-[1.38] text-zinc-800 sm:px-9 sm:py-6"
            >
              {/* Resume Header */}
              <header className="border-b border-zinc-300 pb-2.5 text-center">
                <h1 className="text-[22px] font-bold tracking-tight text-zinc-950">
                  {PROFILE.name}
                </h1>
                <p className="mt-0.5 text-[11px] text-zinc-700">
                  {PROFILE.location} |{" "}
                  <a
                    href={`mailto:${PROFILE_LINKS.email}`}
                    className="text-blue-700 underline"
                  >
                    {PROFILE_LINKS.email}
                  </a>
                </p>
                <p className="mt-0.5 text-[11px] text-blue-700">
                  {PROFILE_LINKS.linkedin && (
                    <a
                      href={PROFILE_LINKS.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      LinkedIn
                    </a>
                  )}
                  {PROFILE_LINKS.linkedin && PROFILE_LINKS.github && (
                    <span className="text-zinc-500"> | </span>
                  )}
                  {PROFILE_LINKS.github && (
                    <a
                      href={PROFILE_LINKS.github}
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      GitHub
                    </a>
                  )}
                  <span className="text-zinc-500"> | </span>
                  <a
                    href="https://taniyakamboj.pro"
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    taniyakamboj.pro
                  </a>
                </p>
              </header>

              {/* Summary */}
              <section className="mt-2.5">
                <h2 className="border-b border-zinc-300 pb-0.5 text-[11px] font-bold uppercase tracking-wider text-blue-900">
                  Summary
                </h2>
                <p className="mt-1 text-[11px] leading-[1.4] text-zinc-800">
                  {PROFILE.summary}
                </p>
              </section>

              {/* Technical Skills (All 9 Resume Categories) */}
              <section className="mt-2.5">
                <h2 className="border-b border-zinc-300 pb-0.5 text-[11px] font-bold uppercase tracking-wider text-blue-900">
                  Technical Skills
                </h2>
                <ul className="mt-1 space-y-0.5 text-[10.8px] leading-[1.35]">
                  {RESUME_SKILLS.map((sk) => (
                    <li key={sk.label}>
                      <strong className="text-zinc-950">{sk.label}:</strong>{" "}
                      <span>{sk.value}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Experience */}
              <section className="mt-2.5">
                <h2 className="border-b border-zinc-300 pb-0.5 text-[11px] font-bold uppercase tracking-wider text-blue-900">
                  Experience
                </h2>
                <div className="mt-1.5 space-y-2">
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[11.2px]">
                        <p className="font-bold text-zinc-950">
                          {exp.role}{" "}
                          <span className="font-normal text-zinc-700">
                            | {exp.company}
                          </span>
                        </p>
                        <span className="text-[10.5px] font-medium text-zinc-700">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.6px] leading-[1.35] text-zinc-800">
                        {exp.highlights.map((h, i) => (
                          <li key={i}>{h.text}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section className="mt-2.5">
                <h2 className="border-b border-zinc-300 pb-0.5 text-[11px] font-bold uppercase tracking-wider text-blue-900">
                  Projects
                </h2>
                <div className="mt-1.5 space-y-1.5">
                  {resumeProjects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[11.2px]">
                        <p className="font-bold text-zinc-950">
                          {proj.title}{" "}
                          <span className="font-normal text-zinc-700">
                            ({proj.stack.join(", ")})
                          </span>
                        </p>
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[10.5px] text-blue-700 underline"
                          >
                            GitHub
                          </a>
                        )}
                      </div>
                      <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.6px] leading-[1.35] text-zinc-800">
                        {proj.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section className="mt-2.5">
                <h2 className="border-b border-zinc-300 pb-0.5 text-[11px] font-bold uppercase tracking-wider text-blue-900">
                  Education
                </h2>
                <div className="mt-1 space-y-0.5 text-[10.8px]">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex flex-wrap items-baseline justify-between gap-2"
                    >
                      <span className="font-semibold text-zinc-950">
                        {edu.degree.split("-")[0].trim()} -{" "}
                        <span className="font-normal text-zinc-800">
                          {edu.institution}
                        </span>
                      </span>
                      <span className="text-[10.5px] text-zinc-700">
                        {edu.period} &nbsp; {edu.score}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
