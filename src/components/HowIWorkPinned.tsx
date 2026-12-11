"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOW_I_WORK } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-pinned "How I work" narrative.
 * Uses CSS sticky inside a tall scroll track + GSAP ScrollTrigger progress tracking
 * (no DOM reparenting) so it stays 100% visible throughout the entire scroll range.
 */
export function HowIWorkPinned() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const bar = progressBarRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
        onUpdate: (self) => {
          const p = self.progress;
          if (bar) {
            bar.style.transform = `scaleX(${Math.max(0.05, p)})`;
          }
          const idx = Math.min(
            HOW_I_WORK.length - 1,
            Math.floor(p * HOW_I_WORK.length * 0.999)
          );
          setActiveIndex(idx);
        },
      });
    });

    return () => mm.revert();
  }, []);

  const current = HOW_I_WORK[activeIndex] ?? HOW_I_WORK[0];

  return (
    <section
      id="how-i-work"
      ref={trackRef}
      className="relative z-20 rounded-t-[2.25rem] border-t border-[#f4efe6]/10 bg-[#151516]/90 shadow-[0_-24px_80px_rgba(0,0,0,0.75)] backdrop-blur-[2px] lg:h-[260vh]"
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-center px-4 py-20 sm:px-8 lg:sticky lg:top-0 lg:min-h-screen lg:py-24">
        {/* Header matching Image 4 ("How" highlighted in vermilion + "I work" italic serif) */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-baseline gap-2.5 text-4xl font-bold tracking-tight sm:text-6xl">
              <span className="bg-[#e54826] px-3 py-0.5 font-display text-[#f4efe6]">
                How
              </span>
              <span className="font-serif-editorial font-normal italic text-[#f4efe6]">
                I work
              </span>
            </div>
            <p className="mt-3 max-w-2xl text-sm text-[#9d968d]">
              I own the full engineering lifecycle end-to-end—crafting responsive
              pages and modular UIs, architecting secured APIs and databases,
              orchestrating GenAI systems, and shipping tested builds.
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#9d968d]">
              <span>STAGE</span>
              <span className="text-[#e54826]">
                0{activeIndex + 1} / 0{HOW_I_WORK.length}
              </span>
            </div>
            <div className="hidden h-1 w-36 overflow-hidden rounded-full bg-[#f4efe6]/10 lg:block">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left scale-x-[0.05] bg-[#e54826] transition-transform duration-75"
              />
            </div>
          </div>
        </div>

        {/* Step selector pills (clickable + scroll-synced) */}
        <div className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {HOW_I_WORK.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                  isActive
                    ? "border-[#e54826] bg-[#e54826]/15 shadow-[0_0_24px_-8px_rgba(229,72,38,0.5)]"
                    : "border-[#f4efe6]/10 bg-[#1a1a1c] hover:border-[#f4efe6]/25"
                }`}
              >
                <span className="font-mono text-[11px] text-[#e54826]">
                  {step.num}
                </span>
                <p className="mt-1 font-display text-xs font-semibold text-[#f4efe6] sm:text-sm">
                  {step.phase}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Pinned Engineering Card */}
        <div
          key={current.num}
          className="grid gap-8 rounded-3xl border border-[#f4efe6]/15 bg-[#111112]/95 p-6 transition-all duration-300 sm:p-10 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#e54826]">
                {`Phase ${current.num} // ${current.phase}`}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#f4efe6] sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-3 font-serif-editorial text-xl italic text-[#e54826]">
                {current.subtitle}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#f4efe6]/15 bg-[#1a1a1c] px-3 py-1 font-mono text-[11px] text-[#d6cfc5]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-4 border-t border-[#f4efe6]/10 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {current.bullets.map((b, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-2xl border border-[#f4efe6]/10 bg-[#171719] p-4"
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#e54826]" />
                <p className="text-sm leading-relaxed text-[#d6cfc5]">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
