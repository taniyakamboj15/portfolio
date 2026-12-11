"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PROFILE, PROFILE_LINKS } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { PixelMatrixCanvas } from "./PixelMatrixCanvas";

gsap.registerPlugin(ScrollTrigger);

function MetricCounter({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const hasNumeric = match !== null;
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;

  const spanRef = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || !hasNumeric) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    let delayTimer = 0;

    const startCount = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      delayTimer = window.setTimeout(() => {
        const durationMs = 1350;
        const startTime = performance.now();

        const step = (now: number) => {
          const progress = Math.min(1, (now - startTime) / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(target * eased));
          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          }
        };

        rafId = requestAnimationFrame(step);
      }, 220);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(delayTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [hasNumeric, target]);

  if (!hasNumeric) {
    return (
      <span className="font-display text-3xl font-bold text-[#f4efe6]">
        {value}
      </span>
    );
  }

  return (
    <span
      ref={spanRef}
      className="font-display text-3xl font-bold tabular-nums text-[#f4efe6]"
    >
      {display}
      {suffix}
    </span>
  );
}

interface EditorialHeroProps {
  onOpenAsk: () => void;
  onOpenResume: () => void;
}

export function EditorialHero({ onOpenAsk, onOpenResume }: EditorialHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [istTime, setIstTime] = useState("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: PROFILE.timezone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    const headline = headlineRef.current;
    if (!section || !inner || !headline) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.to(inner, {
        scale: 0.96,
        opacity: 0.45,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "25% top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    const xTo = gsap.quickTo(headline, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(headline, "y", { duration: 0.45, ease: "power3" });

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      xTo(nx * 16);
      yTo(ny * 8);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  const githubHref = PROFILE_LINKS.github || "#contact";
  const linkedinHref = PROFILE_LINKS.linkedin || "#contact";
  const aboutWords = PROFILE.summary.split(" ");

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-10 min-h-screen bg-[#111111]/75"
    >
      <div
        ref={innerRef}
        className="mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-4 pt-24 pb-10 sm:px-8"
      >
        {/* Top editorial telemetry */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-3 border-b border-[#f4efe6]/10 pb-4 font-mono text-[11px] text-[#9d968d]">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#e54826] animate-pulse" />
            <span>Associate Software Engineer @ 75way Technologies</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#e54826]" />
              {PROFILE.location}
            </span>
            <span className="rounded-md border border-[#f4efe6]/10 bg-[#1a1a1c] px-2 py-0.5 text-[#f4efe6]">
              IST {istTime}
            </span>
          </div>
        </div>

        {/* Main Split Editorial Hero */}
        <div className="my-auto grid items-center gap-10 py-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <p className="hero-stagger font-mono text-xs uppercase tracking-[0.2em] text-[#e54826]">
              About // Full-Stack &amp; GenAI Engineer
            </p>

            {/* Hover-zoom editorial display headline */}
            <h1
              ref={headlineRef}
              data-cursor-zoom="true"
              className="hero-stagger font-display text-5xl font-bold leading-[0.94] tracking-tight text-[#f4efe6] sm:text-7xl xl:text-[5.2rem]"
            >
              <span className="inline-block origin-left transition-transform duration-200 hover:scale-[1.03]">
                {PROFILE.name}
              </span>
              <span className="mt-2 block text-4xl sm:text-6xl">
                <span className="inline-block transition-transform duration-200 hover:scale-[1.05]">
                  builds
                </span>{" "}
                <span className="font-serif-editorial inline-block font-normal italic text-[#e54826] transition-transform duration-200 hover:scale-[1.08]">
                  intelligent
                </span>{" "}
                <span className="inline-block transition-transform duration-200 hover:scale-[1.05]">
                  systems.
                </span>
              </span>
            </h1>

            {/* Clean plain About paragraph normally — words zoom & brighten ONLY on hover */}
            <p
              data-cursor-zoom="true"
              className="hero-stagger max-w-2xl text-sm leading-[1.8] text-[#b9b2a8] sm:text-[17px]"
            >
              {aboutWords.map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block origin-center transition-all duration-150 hover:scale-[1.18] hover:text-[#ffffff] hover:drop-shadow-[0_0_12px_rgba(229,72,38,0.65)]"
                >
                  {word}
                  {idx < aboutWords.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </p>

            {/* Magnetic Action Row + Links */}
            <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton
                onClick={onOpenAsk}
                data-cursor="ASK"
                className="inline-flex items-center gap-2 rounded-full bg-[#e54826] px-6 py-3 text-xs font-semibold text-[#f4efe6] shadow-lg shadow-[#e54826]/25 transition-colors hover:bg-[#ff5733]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ask me anything</span>
              </MagneticButton>

              <MagneticButton
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full bg-[#f4efe6] px-5 py-3 text-xs font-semibold text-[#111111] transition-colors hover:bg-white"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </MagneticButton>

              <a
                href={githubHref}
                target={PROFILE_LINKS.github ? "_blank" : undefined}
                rel={PROFILE_LINKS.github ? "noreferrer" : undefined}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f4efe6]/15 px-4 py-2.5 font-mono text-xs text-[#d6cfc5] transition-colors hover:border-[#e54826] hover:text-[#f4efe6]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>

              <a
                href={linkedinHref}
                target={PROFILE_LINKS.linkedin ? "_blank" : undefined}
                rel={PROFILE_LINKS.linkedin ? "noreferrer" : undefined}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f4efe6]/15 px-4 py-2.5 font-mono text-xs text-[#d6cfc5] transition-colors hover:border-[#e54826] hover:text-[#f4efe6]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="hero-stagger flex justify-center lg:col-span-5 lg:justify-end">
            <PixelMatrixCanvas />
          </div>
        </div>

        {/* Bottom Stats + Scroll Cue */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-6 border-t border-[#f4efe6]/10 pt-5">
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            {PROFILE.metrics.map((m) => (
              <div
                key={m.label}
                data-cursor-zoom="true"
                className="transition-transform duration-200 hover:scale-105"
              >
                <div className="flex items-baseline gap-1.5">
                  <MetricCounter value={m.value} />
                  <span className="font-mono text-[10px] font-semibold text-[#e54826]">
                    {m.unit}
                  </span>
                </div>
                <p className="font-mono text-[10px] tracking-wider text-[#8b857c]">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#how-i-work"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#d6cfc5] transition-colors hover:text-[#e54826]"
          >
            <span>Scroll to enter pinned workflow</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#e54826]" />
          </a>
        </div>
      </div>
    </section>
  );
}
