"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PATH_TIMELINE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

/**
 * "The path so far." — Centered vertical timeline with alternating left/right cards
 * and GSAP ScrollTrigger scrub rail drawing downward (Image 4 top inspiration).
 */
export function PathTimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );

      gsap.from(".path-card", {
        y: 26,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-30 scroll-mt-16 bg-[#111111]/90 px-4 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-display text-4xl font-bold tracking-tight text-[#f4efe6] sm:text-5xl">
          The{" "}
          <span className="font-serif-editorial font-normal italic text-[#e54826]">
            path
          </span>{" "}
          so far.
        </h2>

        <div className="relative mt-16">
          {/* Static background spine */}
          <div className="absolute top-0 bottom-0 left-4 w-[1px] bg-[#f4efe6]/10 md:left-1/2 md:-translate-x-1/2" />
          {/* GSAP Scrubbed active vermilion spine */}
          <div
            ref={lineRef}
            className="absolute top-0 bottom-0 left-4 w-[2px] origin-top bg-[#e54826] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12">
            {PATH_TIMELINE.map((node) => {
              const isLeft = node.side === "left";
              return (
                <div
                  key={node.id}
                  className="path-card relative grid items-center gap-6 pl-10 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Center timeline dot */}
                  <span className="absolute top-6 left-[11px] h-3 w-3 rounded-full border-2 border-[#e54826] bg-[#111111] md:left-1/2 md:-translate-x-1/2" />

                  <div
                    className={
                      isLeft
                        ? "md:pr-8 md:text-right"
                        : "md:col-start-2 md:pl-8"
                    }
                  >
                    <div className="rounded-2xl border border-[#f4efe6]/10 bg-[#171719] p-6 transition-colors hover:border-[#e54826]/45">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? "md:justify-end" : ""
                        }`}
                      >
                        <span className="rounded-full bg-[#e54826]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#e54826]">
                          {node.badge}
                        </span>
                        <span className="font-mono text-[11px] text-[#9d968d]">
                          {node.period}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-[#f4efe6]">
                        {node.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#e54826]">
                        {node.org}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#b9b2a8] sm:text-sm">
                        {node.detail}
                      </p>

                      {node.metrics && (
                        <div
                          className={`mt-4 flex flex-wrap gap-1.5 ${
                            isLeft ? "md:justify-end" : ""
                          }`}
                        >
                          {node.metrics.map((m) => (
                            <span
                              key={m}
                              className="rounded-md border border-[#f4efe6]/10 bg-[#111112] px-2 py-0.5 font-mono text-[10px] text-[#e7e1d7]"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
