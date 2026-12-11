"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "About" },
  { id: "how-i-work", label: "Process" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Built" },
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
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenAsk();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenAsk]);

  // Deterministic viewport-probe scroll spy so tall pinned tracks (#how-i-work, #stack)
  // highlight reliably without IntersectionObserver ratio thresholds skipping them.
  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      setScrolled(window.scrollY > 40);

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 28;
      if (nearBottom) {
        setActiveId("contact");
        return;
      }

      const probeY = window.innerHeight * 0.35;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = item.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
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
          {/* Left balanced slot: Minimal wordmark */}
          <div className="flex items-center md:min-w-[132px]">
            <a
              href="#home"
              onClick={() => setActiveId("home")}
              className="group flex items-center gap-2.5 rounded-full py-1 pr-2 pl-1 transition-colors"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e54826] font-mono text-[11px] font-bold text-[#f4efe6] transition-transform duration-200 group-hover:scale-105">
                TK
              </span>
              <span className="hidden font-display text-xs font-semibold tracking-tight text-[#f4efe6] sm:inline">
                taniya<span className="text-[#e54826]">.</span>dev
              </span>
            </a>
          </div>

          {/* Center slot: Section-aligned text links with active indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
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

          {/* Right balanced slot: Ask AI pill */}
          <div className="flex items-center justify-end md:min-w-[132px]">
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
        </div>
      </header>

      {/* Compact mobile bottom bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-4 left-1/2 z-40 flex max-w-[94vw] -translate-x-1/2 items-center gap-0.5 rounded-full border border-[#f4efe6]/20 bg-[#121214]/95 px-1.5 py-1.5 shadow-2xl backdrop-blur-lg md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`rounded-full px-2.5 py-1.5 text-[10.5px] font-medium whitespace-nowrap transition-colors ${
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
