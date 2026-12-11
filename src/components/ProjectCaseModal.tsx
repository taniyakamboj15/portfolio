"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";

interface ProjectCaseModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Top-level Project Case Study modal rendered outside <main> stacking contexts
 * so it always overlays the Navbar cleanly and supports wheel scrolling.
 */
export function ProjectCaseModal({ project, onClose }: ProjectCaseModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="no-print fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 12, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#f4efe6]/15 bg-[#121214] text-[#f4efe6] shadow-2xl"
          >
            {/* Fixed modal header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#f4efe6]/10 bg-[#17171a] px-6 py-5 sm:px-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#e54826]">
                  {`${project.num} // ${project.category}`}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="rounded-full border border-[#f4efe6]/15 p-2 text-[#b9b2a8] transition-colors hover:border-[#e54826] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div
              data-lenis-prevent
              className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-6 sm:p-8"
            >
              <p className="text-sm leading-relaxed text-[#b9b2a8]">
                {project.tagline}
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {project.architectureNotes.map((n) => (
                  <div
                    key={n.label}
                    className="rounded-2xl border border-[#f4efe6]/10 bg-[#18181b] p-3.5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b857c]">
                      {n.label}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#f4efe6]">
                      {n.value}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="space-y-2.5">
                {project.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#d6cfc5]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e54826]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <pre className="overflow-x-auto rounded-2xl border border-[#f4efe6]/10 bg-[#0b0b0d] p-4 font-mono text-xs leading-relaxed text-[#e7e1d7]">
                <code>{project.architectureSnippet}</code>
              </pre>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f4efe6]/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#f4efe6]/10 bg-[#1a1a1d] px-2.5 py-0.5 font-mono text-[11px] text-[#d6cfc5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#e54826] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#ff5733]"
                    >
                      <span>Visit Live Platform</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#e54826] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#ff5733]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>View Repository</span>
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-[#8b857c]">
                      Client work @ 75way Technologies
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
