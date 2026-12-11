"use client";

import { CSSProperties, PointerEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { TechIcon } from "./TechIcon";

gsap.registerPlugin(ScrollTrigger);

const ALL_SKILLS = SKILL_CATEGORIES.flatMap((cat) =>
  cat.items.map((item) => ({ ...item, category: cat.title }))
);
const SPLIT_IDX = Math.ceil(ALL_SKILLS.length / 2);
const MARQUEE_ROW_A = [
  ...ALL_SKILLS.slice(0, SPLIT_IDX),
  ...ALL_SKILLS.slice(0, SPLIT_IDX),
];
const MARQUEE_ROW_B = [
  ...ALL_SKILLS.slice(SPLIT_IDX),
  ...ALL_SKILLS.slice(SPLIT_IDX),
];

interface HoveredSkill {
  name: string;
  category: string;
  iconId: string;
}

/**
 * "What I reach for" — Scroll-pinned editorial showcase (zero boxy cards):
 * - Left rail: scroll-synced vertical progress rail + clickable chapters
 * - Right canvas: open hairline stage with tactile back-glow keycaps
 * - Bottom stage: dual opposite-direction GSAP scroll-scrubbed marquee tracks
 * - Extra hold buffer on the final chapter (0.64 -> 1.0) before Shipped glides over
 */
export function KeyboardSkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAllMode, setShowAllMode] = useState(false);
  const [hovered, setHovered] = useState<HoveredSkill | null>(null);

  const trackRef = useRef<HTMLElement>(null);
  const stickyInnerRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const cursorAuraRef = useRef<HTMLDivElement>(null);
  const marqueeARef = useRef<HTMLDivElement>(null);
  const marqueeBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stickyInner = stickyInnerRef.current;
    const railFill = railFillRef.current;
    const rowA = marqueeARef.current;
    const rowB = marqueeBRef.current;
    const projectsEl = document.getElementById("projects");
    if (!track || !stickyInner) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!showAllMode) {
        ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
          onUpdate: (self) => {
            const p = self.progress;
            if (railFill) {
              railFill.style.transform = `scaleY(${Math.max(0.06, p)})`;
            }
            // Hold final chapter (index 4) smoothly across progress 0.64 -> 1.0
            const activeProgress = Math.min(1, p / 0.8);
            const idx = Math.min(
              SKILL_CATEGORIES.length - 1,
              Math.floor(activeProgress * SKILL_CATEGORIES.length * 0.999)
            );
            setActiveIndex(idx);
          },
        });
      }

      if (rowA) {
        gsap.fromTo(
          rowA,
          { xPercent: 0 },
          {
            xPercent: -26,
            ease: "none",
            scrollTrigger: {
              trigger: track,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.35,
            },
          }
        );
      }

      if (rowB) {
        gsap.fromTo(
          rowB,
          { xPercent: -24 },
          {
            xPercent: 2,
            ease: "none",
            scrollTrigger: {
              trigger: track,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.35,
            },
          }
        );
      }

      if (projectsEl) {
        gsap.to(stickyInner, {
          scale: 0.94,
          opacity: 0.28,
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: projectsEl,
            start: "top 92%",
            end: "top 18%",
            scrub: true,
          },
        });
      }
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => mm.revert();
  }, [showAllMode]);

  const handleStagePointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = trackRef.current;
    const aura = cursorAuraRef.current;
    if (!el || !aura) return;

    const rect = el.getBoundingClientRect();
    aura.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    aura.style.setProperty("--sy", `${e.clientY - rect.top}px`);
    aura.style.opacity = "1";
  };

  const handleStagePointerLeave = () => {
    if (cursorAuraRef.current) {
      cursorAuraRef.current.style.opacity = "0";
    }
    setHovered(null);
  };

  const jumpToChapter = (idx: number) => {
    setActiveIndex(idx);
    const track = trackRef.current;
    if (!track || showAllMode || window.innerWidth < 1024) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetFraction = ((idx + 0.35) / SKILL_CATEGORIES.length) * 0.8;
    window.scrollTo({
      top: trackTop + scrollable * targetFraction,
      behavior: "smooth",
    });
  };

  const current = SKILL_CATEGORIES[activeIndex] ?? SKILL_CATEGORIES[0];

  return (
    <section
      id="stack"
      ref={trackRef}
      onPointerMove={handleStagePointerMove}
      onPointerLeave={handleStagePointerLeave}
      className={`relative z-20 scroll-mt-20 overflow-x-clip bg-[#111111]/95 ${
        showAllMode ? "" : "lg:h-[280vh]"
      }`}
    >
      {/* Subtle mouse-tracking radial spotlight */}
      <div
        ref={cursorAuraRef}
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(560px circle at var(--sx, 50%) var(--sy, 50%), rgba(229, 72, 38, 0.09), transparent 65%)",
        }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
      />

      <div
        ref={stickyInnerRef}
        className="relative z-10 mx-auto flex max-w-6xl flex-col justify-between px-4 py-20 will-change-transform sm:px-8 lg:sticky lg:top-0 lg:min-h-screen lg:py-20"
      >
        {/* Top Header Bar (Editorial, zero boxes) */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#f4efe6]/12 pb-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#e54826]">
              02 // Production Arsenal
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#f4efe6] sm:text-5xl">
              What I{" "}
              <span className="font-serif-editorial font-normal italic text-[#e54826]">
                reach
              </span>{" "}
              for
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Live hovered module readout */}
            <div className="hidden items-center gap-2 font-mono text-[11px] text-[#9d968d] sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e54826]" />
              {hovered ? (
                <span>
                  <strong className="text-[#f4efe6]">{hovered.name}</strong> ·{" "}
                  {hovered.category}
                </span>
              ) : (
                <span>{ALL_SKILLS.length} modules · Scroll or click chapters</span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowAllMode((v) => !v)}
              className={`rounded-full border px-4 py-1.5 font-mono text-[11px] transition-colors ${
                showAllMode
                  ? "border-[#e54826] bg-[#e54826] font-semibold text-[#f4efe6]"
                  : "border-[#f4efe6]/20 text-[#d6cfc5] hover:border-[#e54826] hover:text-[#f4efe6]"
              }`}
            >
              {showAllMode ? "Pinned Chapters" : `View All (${ALL_SKILLS.length})`}
            </button>
          </div>
        </div>

        {/* Desktop Mode A: Scroll-Pinned Split Editorial Showcase */}
        {!showAllMode ? (
          <div className="my-auto hidden gap-12 py-10 lg:grid lg:grid-cols-12">
            {/* Left: Scroll-scrubbed chapter list with vertical vermilion rail */}
            <div className="relative pl-6 lg:col-span-4">
              <div className="absolute top-1 bottom-1 left-0 w-[1px] bg-[#f4efe6]/12" />
              <div
                ref={railFillRef}
                className="absolute top-1 bottom-1 left-0 w-[2px] origin-top scale-y-[0.06] bg-[#e54826] transition-transform duration-75"
              />

              <div className="space-y-2">
                {SKILL_CATEGORIES.map((cat, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`group flex w-full items-center justify-between border-b border-[#f4efe6]/8 py-3.5 text-left transition-all ${
                        isActive
                          ? "translate-x-1.5 text-[#f4efe6]"
                          : "text-[#7a746c] hover:text-[#d6cfc5]"
                      }`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono text-[11px] ${
                            isActive ? "text-[#e54826]" : "text-[#5c5750]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-base font-semibold tracking-tight">
                          {cat.filterKey}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? "text-[#e54826]" : "text-[#5c5750]"
                        }`}
                      >
                        {String(cat.items.length).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Open Typographic Stage + Tactile Keycaps (no wrapping box!) */}
            <div className="flex flex-col justify-center lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-[#e54826]">
                        Chapter 0{activeIndex + 1} / 0{SKILL_CATEGORIES.length}
                      </span>
                      <h3 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#f4efe6]">
                        {current.title}
                      </h3>
                    </div>
                    <span className="font-serif-editorial text-2xl italic text-[#8b857c]">
                      {current.items.length} tools
                    </span>
                  </div>

                  <div className="mt-7 grid grid-cols-3 gap-3 xl:grid-cols-4">
                    {current.items.map((item, iIdx) => (
                      <motion.button
                        key={item.name}
                        type="button"
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          duration: 0.24,
                          delay: iIdx * 0.03,
                          ease: "easeOut",
                        }}
                        data-cursor="KEY"
                        onPointerEnter={() =>
                          setHovered({
                            name: item.name,
                            category: current.title,
                            iconId: item.iconId,
                          })
                        }
                        onFocus={() =>
                          setHovered({
                            name: item.name,
                            category: current.title,
                            iconId: item.iconId,
                          })
                        }
                        style={{ "--key-glow": item.glow } as CSSProperties}
                        className="keycap-tile group flex items-center gap-2.5 rounded-xl border border-[#f4efe6]/10 px-3.5 py-3 text-left select-none"
                      >
                        <TechIcon iconId={item.iconId} />
                        <span className="truncate font-sans text-xs font-medium text-[#e7e1d7] transition-colors group-hover:text-white">
                          {item.name}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        ) : null}

        {/* Open Hairline List (shown on mobile always, or desktop when "View All" clicked) */}
        <div
          className={`divide-y divide-[#f4efe6]/10 py-6 ${
            showAllMode ? "block" : "lg:hidden"
          }`}
        >
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              className="grid gap-4 py-6 lg:grid-cols-12 lg:items-center"
            >
              <div className="flex items-baseline gap-3 lg:col-span-4">
                <span className="font-mono text-xs text-[#e54826]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-bold text-[#f4efe6]">
                  {cat.title}
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:col-span-8">
                {cat.items.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    data-cursor="KEY"
                    onPointerEnter={() =>
                      setHovered({
                        name: item.name,
                        category: cat.title,
                        iconId: item.iconId,
                      })
                    }
                    style={{ "--key-glow": item.glow } as CSSProperties}
                    className="keycap-tile group flex items-center gap-2.5 rounded-xl border border-[#f4efe6]/10 px-3 py-2.5 text-left select-none"
                  >
                    <TechIcon iconId={item.iconId} />
                    <span className="truncate font-sans text-xs font-medium text-[#e7e1d7] transition-colors group-hover:text-white">
                      {item.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll-Scrubbed Dual Kinetic Marquee Strip (bottom of sticky frame) */}
        {!showAllMode && (
          <div className="mt-4 hidden space-y-2.5 overflow-hidden border-t border-[#f4efe6]/10 pt-5 lg:block">
            <div
              ref={marqueeARef}
              className="flex w-max items-center gap-2.5 will-change-transform"
            >
              {MARQUEE_ROW_A.map((item, i) => (
                <div
                  key={`a-${item.name}-${i}`}
                  onPointerEnter={() =>
                    setHovered({
                      name: item.name,
                      category: item.category,
                      iconId: item.iconId,
                    })
                  }
                  style={{ "--key-glow": item.glow } as CSSProperties}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#f4efe6]/10 bg-[#17171a]/80 px-3 py-1.5 text-[11px] text-[#c8c1b7] transition-colors hover:border-[#e54826]/60 hover:text-[#f4efe6]"
                >
                  <TechIcon iconId={item.iconId} />
                  <span className="font-mono whitespace-nowrap">{item.name}</span>
                </div>
              ))}
            </div>

            <div
              ref={marqueeBRef}
              className="flex w-max items-center gap-2.5 will-change-transform"
            >
              {MARQUEE_ROW_B.map((item, i) => (
                <div
                  key={`b-${item.name}-${i}`}
                  onPointerEnter={() =>
                    setHovered({
                      name: item.name,
                      category: item.category,
                      iconId: item.iconId,
                    })
                  }
                  style={{ "--key-glow": item.glow } as CSSProperties}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#f4efe6]/10 bg-[#17171a]/80 px-3 py-1.5 text-[11px] text-[#c8c1b7] transition-colors hover:border-[#e54826]/60 hover:text-[#f4efe6]"
                >
                  <TechIcon iconId={item.iconId} />
                  <span className="font-mono whitespace-nowrap">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
