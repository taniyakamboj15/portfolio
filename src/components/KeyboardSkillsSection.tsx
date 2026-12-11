"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { TechIcon } from "./TechIcon";

gsap.registerPlugin(ScrollTrigger);

const FILTERS = [
  "All Categories",
  ...SKILL_CATEGORIES.map((c) => c.filterKey),
];

/**
 * "What I reach for" — backlit tactile keyboard keycap skill grid.
 * Pins dynamically at its bottom edge so "Things I've shipped" slides smoothly over it.
 */
export function KeyboardSkillsSection() {
  const [activeFilter, setActiveFilter] = useState("All Categories");
  const [stickyTop, setStickyTop] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const visibleCategories =
    activeFilter === "All Categories"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.filterKey === activeFilter);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const updateStickyTop = () => {
      if (window.innerWidth < 1024) {
        setStickyTop(0);
        return;
      }
      const offset = Math.min(0, window.innerHeight - el.offsetHeight);
      setStickyTop(offset);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    updateStickyTop();
    const ro = new ResizeObserver(updateStickyTop);
    ro.observe(el);
    window.addEventListener("resize", updateStickyTop);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateStickyTop);
    };
  }, [activeFilter]);

  // Subtle recede/dim as "Things I've shipped" (#projects) glides up over this section
  useEffect(() => {
    const inner = innerRef.current;
    const projectsEl = document.getElementById("projects");
    if (!inner || !projectsEl) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.to(inner, {
        scale: 0.94,
        opacity: 0.3,
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: projectsEl,
          start: "top bottom",
          end: "top 15%",
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="stack"
      ref={sectionRef}
      style={{ top: `${stickyTop}px` }}
      className="relative z-20 scroll-mt-20 bg-[#111111]/95 px-4 py-20 backdrop-blur-[2px] sm:px-8 lg:sticky"
    >
      <div ref={innerRef} className="mx-auto max-w-6xl will-change-transform">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-[#f4efe6] sm:text-5xl">
            What I{" "}
            <span className="font-serif-editorial font-normal italic text-[#e54826]">
              reach
            </span>{" "}
            for
          </h2>
          <div className="mt-2 h-[3px] w-14 bg-[#e54826]" />
          <p className="mt-4 text-sm text-[#9d968d]">
            These are the tools, runtimes, and AI frameworks I ship with most
            often. Hover any keycap to inspect the back-glow.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-7 flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const active = filter === activeFilter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "border-[#f4efe6] bg-[#f4efe6] text-[#111111]"
                    : "border-[#f4efe6]/15 bg-[#171719] text-[#b9b2a8] hover:border-[#e54826]/60 hover:text-[#f4efe6]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Category Bento Grid with Keyboard-Style Keycap Tiles */}
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className={`rounded-3xl border border-[#f4efe6]/10 bg-[#161618] p-6 ${
                cat.items.length >= 9 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="mb-5 flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#f4efe6]">
                  {cat.title}
                </h3>
                <span className="font-mono text-[11px] text-[#8b857c]">
                  {String(cat.items.length).padStart(2, "0")} tools
                </span>
              </div>

              <div
                className={`grid gap-3 ${
                  cat.items.length >= 9
                    ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                    : "grid-cols-2 sm:grid-cols-4"
                }`}
              >
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    data-cursor="KEY"
                    style={{ "--key-glow": item.glow } as CSSProperties}
                    className="keycap-tile group flex items-center gap-2.5 rounded-xl border border-[#f4efe6]/10 px-3 py-2.5 select-none"
                  >
                    <TechIcon iconId={item.iconId} />
                    <span className="truncate font-sans text-xs font-medium text-[#e7e1d7] transition-colors group-hover:text-white">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
