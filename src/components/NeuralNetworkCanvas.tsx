"use client";

import { useEffect, useRef } from "react";

interface LatticeNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: "cross" | "diamond";
  phase: number;
}

interface DriftAgent {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  trail: { x: number; y: number }[];
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Unique interactive AI Automation & Circuit Field <canvas>.
 * Combines a subtle magnetic lattice (+ / ◇) that bends & glows around the cursor,
 * drifting neural agents with comet trails, velocity-reactive synaptic links,
 * and click-triggered expanding neural pulse ripples.
 */
export function NeuralNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let lattice: LatticeNode[] = [];
    let agents: DriftAgent[] = [];
    const ripples: Ripple[] = [];

    const buildScene = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Geometric micro-lattice (+ and ◇ nodes)
      const spacing = width < 768 ? 96 : 86;
      lattice = [];
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          lattice.push({
            baseX: x,
            baseY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            kind: (Math.round(x + y) % 2 === 0 ? "cross" : "diamond"),
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      // Autonomous drifting neural agents with comet trails
      const agentCount = width < 768 ? 16 : 32;
      agents = Array.from({ length: agentCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        r: 1.8 + Math.random() * 1.4,
        trail: [],
      }));
    };

    buildScene();

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      speed: 0,
      active: false,
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointer.active) {
        pointer.vx = e.clientX - pointer.x;
        pointer.vy = e.clientY - pointer.y;
        pointer.speed = Math.min(30, Math.hypot(pointer.vx, pointer.vy));
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.85,
      });
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.speed = 0;
    };

    window.addEventListener("resize", buildScene);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      tick += 0.03;
      pointer.speed *= 0.92;
      ctx.clearRect(0, 0, width, height);

      // 1. Dual-tone cursor aura (vermilion core + warm amber halo)
      if (pointer.active) {
        const radius = 240 + pointer.speed * 3;
        const halo = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          radius
        );
        halo.addColorStop(0, "rgba(229, 72, 38, 0.2)");
        halo.addColorStop(0.35, "rgba(251, 146, 60, 0.08)");
        halo.addColorStop(1, "rgba(229, 72, 38, 0)");
        ctx.fillStyle = halo;
        ctx.fillRect(
          pointer.x - radius,
          pointer.y - radius,
          radius * 2,
          radius * 2
        );
      }

      // 2. Click-triggered expanding neural ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 5.5;
        rp.alpha *= 0.96;

        ctx.strokeStyle = `rgba(229, 72, 38, ${rp.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (rp.alpha < 0.03) ripples.splice(i, 1);
      }

      // 3. Magnetic lattice (+ and ◇) bending & lighting up around cursor and ripples
      for (const node of lattice) {
        let energy = 0;

        if (pointer.active) {
          const dx = node.baseX - pointer.x;
          const dy = node.baseY - pointer.y;
          const dist = Math.hypot(dx, dy);
          const maxR = 175;
          if (dist < maxR && dist > 1) {
            const force = (1 - dist / maxR) * (10 + pointer.speed * 0.4);
            node.vx += ((dx / dist) * force - (node.x - node.baseX)) * 0.14;
            node.vy += ((dy / dist) * force - (node.y - node.baseY)) * 0.14;
            energy = Math.max(energy, 1 - dist / maxR);
          }
        }

        // Check expanding click ripples
        for (const rp of ripples) {
          const d = Math.hypot(node.baseX - rp.x, node.baseY - rp.y);
          if (Math.abs(d - rp.radius) < 34) {
            energy = Math.max(energy, rp.alpha);
          }
        }

        // Spring back to anchor
        node.vx += (node.baseX - node.x) * 0.08;
        node.vy += (node.baseY - node.y) * 0.08;
        node.vx *= 0.8;
        node.vy *= 0.8;
        node.x += node.vx;
        node.y += node.vy;

        const baseAlpha = 0.1 + 0.04 * Math.sin(tick + node.phase);
        const size = 2.5 + energy * 2.5;

        if (energy > 0.08) {
          ctx.strokeStyle = `rgba(229, 72, 38, ${0.25 + energy * 0.65})`;
          ctx.lineWidth = 1.1;
        } else {
          ctx.strokeStyle = `rgba(244, 239, 230, ${baseAlpha})`;
          ctx.lineWidth = 0.8;
        }

        ctx.beginPath();
        if (node.kind === "cross") {
          ctx.moveTo(node.x - size, node.y);
          ctx.lineTo(node.x + size, node.y);
          ctx.moveTo(node.x, node.y - size);
          ctx.lineTo(node.x, node.y + size);
        } else {
          ctx.moveTo(node.x, node.y - size);
          ctx.lineTo(node.x + size, node.y);
          ctx.lineTo(node.x, node.y + size);
          ctx.lineTo(node.x - size, node.y);
          ctx.closePath();
        }
        ctx.stroke();
      }

      // 4. Drifting neural agents with glowing trails & cursor circuit links
      for (let i = 0; i < agents.length; i++) {
        const a = agents[i];

        if (pointer.active) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const d = Math.hypot(dx, dy);
          if (d > 28 && d < 220) {
            // Tangential swirl + gentle pull around cursor
            a.vx += (dx / d) * 0.022 - (dy / d) * 0.015;
            a.vy += (dy / d) * 0.022 + (dx / d) * 0.015;
          }
        }

        const sp = Math.hypot(a.vx, a.vy);
        if (sp > 1.35) {
          a.vx = (a.vx / sp) * 1.35;
          a.vy = (a.vy / sp) * 1.35;
        }

        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        a.trail.push({ x: a.x, y: a.y });
        if (a.trail.length > 10) a.trail.shift();

        // Comet trail
        for (let t = 1; t < a.trail.length; t++) {
          const p0 = a.trail[t - 1];
          const p1 = a.trail[t];
          const ratio = t / a.trail.length;
          ctx.strokeStyle = `rgba(251, 146, 60, ${ratio * 0.28})`;
          ctx.lineWidth = ratio * 1.5;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }

        // Cursor-to-agent synaptic edge + moving pulse
        const dCursor = pointer.active
          ? Math.hypot(a.x - pointer.x, a.y - pointer.y)
          : 9999;
        const lit = dCursor < 210;

        if (lit) {
          const alpha = (1 - dCursor / 210) * 0.65;
          ctx.strokeStyle = `rgba(229, 72, 38, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(a.x, a.y);
          ctx.stroke();

          // Signal packet gliding from cursor to node
          const packetT = (tick * 0.9 + i * 0.29) % 1;
          const px = pointer.x + (a.x - pointer.x) * packetT;
          const py = pointer.y + (a.y - pointer.y) * packetT;
          ctx.fillStyle = "rgba(255, 190, 140, 0.95)";
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = lit
          ? "rgba(229, 72, 38, 0.95)"
          : "rgba(244, 239, 230, 0.45)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, lit ? a.r * 1.4 : a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildScene);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[12] opacity-95"
    />
  );
}
