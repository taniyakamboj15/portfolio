"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [zoomMode, setZoomMode] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    document.body.classList.add("custom-cursor-ready");

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xRing = gsap.quickTo(ring, "x", { duration: 0.22, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.22, ease: "power3.out" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

    const onMove = (e: PointerEvent) => {
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>("[data-cursor]");
      const zoomTarget = target?.closest<HTMLElement>("[data-cursor-zoom]");
      const nextLabel = cursorTarget?.getAttribute("data-cursor") ?? "";
      const nextZoom = Boolean(zoomTarget);
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
      setZoomMode((prev) => (prev === nextZoom ? prev : nextZoom));
    };

    const onDown = () => {
      gsap.to(ring, { scale: 0.82, duration: 0.12 });
    };
    const onUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.18 });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      document.body.classList.remove("custom-cursor-ready");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[100] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-200 md:flex ${
          label
            ? "h-16 w-16 border-2 border-[#e54826] bg-[#e54826]/15 backdrop-blur-[2px]"
            : zoomMode
              ? "h-20 w-20 border border-[#f4efe6]/70 bg-[#f4efe6]/15 mix-blend-difference backdrop-blur-[1px]"
              : "h-9 w-9 border-2 border-[#e54826] bg-transparent"
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] font-bold tracking-wider text-[#e54826]">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[100] hidden -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-150 md:block ${
          zoomMode ? "h-1.5 w-1.5 bg-[#f4efe6]" : "h-2 w-2 bg-[#e54826]"
        }`}
      />
    </>
  );
}
