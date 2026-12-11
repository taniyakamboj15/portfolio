"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface ShippedCreamSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * "Things I've shipped" — Warm cream editorial curtain band (#f4efe6)
 * with numbered project rows + cursor-following floating preview card.
 */
export function ShippedCreamSection({
  onSelectProject,
}: ShippedCreamSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const floatEl = floatRef.current;
    if (!floatEl) return;

    const xTo = gsap.quickTo(floatEl, "x", {
      duration: 0.28,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(floatEl, "y", {
      duration: 0.28,
      ease: "power3.out",
    });

    const onMove = (e: PointerEvent) => {
      const clampedX = Math.min(window.innerWidth - 340, e.clientX + 24);
      const clampedY = Math.min(
        window.innerHeight - 250,
        Math.max(16, e.clientY - 90)
      );
      xTo(clampedX);
      yTo(clampedY);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".shipped-row", {
        y: 26,
        opacity: 0,
        duration: 0.5,
        stagger: 0.055,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-30 scroll-mt-16 rounded-t-[2.5rem] border-t border-[#141414]/10 bg-[#f4efe6] px-4 py-24 text-[#141414] shadow-[0_-32px_90px_rgba(0,0,0,0.75)] sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#141414] sm:text-6xl">
              Things I&apos;ve{" "}
              <span className="font-serif-editorial font-normal italic text-[#e54826]">
                built
              </span>
            </h2>
            <div className="mt-2.5 h-[3px] w-16 bg-[#e54826]" />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#555049]">
            {String(PROJECTS.length).padStart(2, "0")} Selected Systems
          </span>
        </div>

        {/* Editorial Numbered List */}
        <div className="divide-y divide-[#141414]/15 border-t border-b border-[#141414]/15">
          {PROJECTS.map((project) => {
            const isHovered = hoveredProject?.id === project.id;
            return (
              <div
                key={project.id}
                data-cursor="VIEW ↗"
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="shipped-row group flex flex-col justify-between gap-4 py-6 transition-colors sm:flex-row sm:items-center sm:py-7"
              >
                <div className="flex items-start gap-5 sm:items-center sm:gap-8">
                  <span className="font-mono text-xs text-[#8b857c] transition-colors group-hover:text-[#e54826]">
                    {project.num}
                  </span>
                  <div>
                    <h3
                      className={`font-display text-2xl font-bold tracking-tight transition-all duration-200 sm:text-4xl ${
                        isHovered
                          ? "translate-x-2 text-[#e54826]"
                          : "text-[#141414]"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#141414]/15 bg-[#ece5d9] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#3d3a35]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-end font-mono text-xs font-semibold tracking-wider text-[#555049] transition-colors group-hover:text-[#e54826] sm:self-center">
                  <span>VIEW CASE STUDY</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cursor Preview Window */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-50 hidden w-80 overflow-hidden rounded-2xl border border-[#141414]/20 bg-[#141416] p-4 text-[#f4efe6] shadow-2xl transition-opacity duration-200 lg:block ${
          hoveredProject ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        {hoveredProject && (
          <div>
            <div className="flex items-center justify-between border-b border-[#f4efe6]/10 pb-2.5 font-mono text-[10px]">
              <span className="text-[#e54826]">{hoveredProject.fileName}</span>
              <span className="text-[#9d968d]">
                {hoveredProject.previewBadge}
              </span>
            </div>
            <p className="mt-3 font-display text-base font-bold text-[#f4efe6]">
              {hoveredProject.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#b9b2a8]">
              {hoveredProject.tagline}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {hoveredProject.previewNodes.map((node) => (
                <span
                  key={node}
                  className="rounded-lg border border-[#f4efe6]/10 bg-[#1d1d21] px-2 py-1 font-mono text-[10px] text-[#e7e1d7]"
                >
                  ● {node}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
