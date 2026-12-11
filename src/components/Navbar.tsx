"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "About" },
  { id: "how-i-work", label: "Process" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Shipped" },
  { id: "experience", label: "Path" },
  { id: "contact", label: "Contact" },
];

interface NavbarProps {
  onOpenAsk: () => void;
}

export function Navbar({ onOpenAsk }: NavbarProps) {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenAsk();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenAsk]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Razor-thin top scroll progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#e54826]"
      />

      {/* Unified sleek floating editorial bar */}
      <header className="pointer-events-none fixed top-4 left-0 right-0 z-40 px-4 sm:px-6">
        <div
          className={`pointer-events-auto mx-auto flex max-w-4xl items-center justify-between gap-4 rounded-full border px-3 py-1.5 transition-all duration-300 ${
            scrolled
              ? "border-[#f4efe6]/20 bg-[#121214]/90 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              : "border-[#f4efe6]/10 bg-[#121214]/75 backdrop-blur-md"
          }`}
        >
          {/* Minimal wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 rounded-full py-1 pr-2 pl-1 transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e54826] font-mono text-[11px] font-bold text-[#f4efe6] transition-transform duration-200 group-hover:scale-105">
              TK
            </span>
            <span className="hidden font-display text-xs font-semibold tracking-tight text-[#f4efe6] sm:inline">
              taniya<span className="text-[#e54826]">.</span>dev
            </span>
          </a>

          {/* Clean text-only links with subtle active dot */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-[#f4efe6]"
                      : "text-[#9d968d] hover:text-[#f4efe6]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute right-0 bottom-0.5 left-0 mx-auto h-1 w-1 rounded-full bg-[#e54826]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Sleek single Ask AI pill with Cmd/Ctrl+K hint */}
          <button
            type="button"
            onClick={onOpenAsk}
            data-cursor="ASK"
            className="group flex items-center gap-2 rounded-full border border-[#f4efe6]/15 bg-[#1b1b1e] px-3.5 py-1.5 text-xs font-medium text-[#f4efe6] transition-all hover:border-[#e54826]/70 hover:bg-[#e54826]/15"
          >
            <Sparkles className="h-3 w-3 text-[#e54826] transition-transform duration-200 group-hover:rotate-12" />
            <span>Ask AI</span>
            <span className="hidden rounded border border-[#f4efe6]/15 bg-[#111113] px-1.5 py-0.5 font-mono text-[9px] text-[#9d968d] sm:inline">
              ⌘K
            </span>
          </button>
        </div>
      </header>

      {/* Compact text-only mobile bottom bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#f4efe6]/20 bg-[#121214]/95 px-2 py-1.5 shadow-2xl backdrop-blur-lg md:hidden"
      >
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors ${
                isActive
                  ? "bg-[#e54826] text-[#f4efe6]"
                  : "text-[#9d968d] hover:text-[#f4efe6]"
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
