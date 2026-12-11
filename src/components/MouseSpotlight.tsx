"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export function MouseSpotlight() {
  const rawX = useMotionValue(-1000);
  const rawY = useMotionValue(-1000);

  const smoothX = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 28, mass: 0.4 });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [rawX, rawY]);

  const primaryGlow = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(229, 72, 38, 0.12), rgba(229, 72, 38, 0.03) 45%, transparent 75%)`;
  const gridMask = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, rgba(0, 0, 0, 1) 0%, transparent 75%)`;

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: primaryGlow }}
      />
      <motion.div
        aria-hidden="true"
        className="bg-illuminated-vermilion absolute inset-0 opacity-75"
        style={{
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
        }}
      />
    </div>
  );
}
