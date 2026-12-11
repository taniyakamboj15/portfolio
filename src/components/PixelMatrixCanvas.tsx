"use client";

import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  baseAlpha: number;
  isAccent: boolean;
}

/**
 * Pixel-art dot-matrix monogram with a vermilion scanline sweep & cursor repulsion,
 * inspired by aitezaz.xyz's interactive canvas portrait.
 */
export function PixelMatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 340;
    const height = 340;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // 19x19 bitmap rendering a crisp geometric "TK" + AI node aura
    const pattern = [
      "0000000000000000000",
      "0011111100110001100",
      "0011111100110011000",
      "0000110000110110000",
      "0000110000111100000",
      "0000110000111000000",
      "0000110000111100000",
      "0000110000110110000",
      "0000110000110011000",
      "0000110000110001100",
      "0000000000000000000",
      "0020202020202020200",
      "0002020202020202000",
      "0020202222222020200",
      "0002020200020202000",
      "0020202222222020200",
      "0002020202020202000",
      "0000000000000000000",
      "0000000000000000000",
    ];

    const dots: Dot[] = [];
    const cell = 16;
    const offsetX = (width - pattern[0].length * cell) / 2 + cell / 2;
    const offsetY = (height - pattern.length * cell) / 2 + cell / 2;

    for (let r = 0; r < pattern.length; r++) {
      for (let c = 0; c < pattern[r].length; c++) {
        const ch = pattern[r][c];
        dots.push({
          x: offsetX + c * cell,
          y: offsetY + r * cell,
          baseAlpha: ch === "1" ? 0.95 : ch === "2" ? 0.65 : 0.1,
          isAccent: ch === "2",
        });
      }
    }

    let mouseX = -999;
    let mouseY = -999;
    let scanY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * width;
      mouseY = ((e.clientY - rect.top) / rect.height) * height;
    };
    const onPointerLeave = () => {
      mouseX = -999;
      mouseY = -999;
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      scanY = (scanY + 1.4) % height;

      // Vermilion scanline sweep
      const grad = ctx.createLinearGradient(0, scanY - 24, 0, scanY + 4);
      grad.addColorStop(0, "rgba(229, 72, 38, 0)");
      grad.addColorStop(1, "rgba(229, 72, 38, 0.28)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 24, width, 28);

      ctx.strokeStyle = "rgba(229, 72, 38, 0.7)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(width, scanY);
      ctx.stroke();

      for (const d of dots) {
        const dx = d.x - mouseX;
        const dy = d.y - mouseY;
        const dist = Math.hypot(dx, dy);
        const nearMouse = dist < 72;
        const nearScan = Math.abs(d.y - scanY) < 18;

        const push = nearMouse && dist > 0 ? ((72 - dist) / 72) * 8 : 0;
        const px = d.x + (push * dx) / (dist || 1);
        const py = d.y + (push * dy) / (dist || 1);

        const radius = nearMouse ? 4.1 : d.baseAlpha > 0.5 ? 3.2 : 1.7;

        if (nearMouse || nearScan || d.isAccent) {
          const alpha = nearMouse
            ? 1
            : nearScan
              ? Math.min(1, d.baseAlpha + 0.45)
              : d.baseAlpha;
          ctx.fillStyle =
            d.isAccent || nearMouse || nearScan
              ? `rgba(229, 72, 38, ${alpha})`
              : `rgba(244, 239, 230, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(244, 239, 230, ${d.baseAlpha})`;
        }

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-[#f4efe6]/10 bg-[#141416] p-4 shadow-2xl transition-colors duration-300 hover:border-[#e54826]/35">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#9d968d]">
        <span>TANIYA.DEV // TK</span>
        <span className="inline-flex items-center gap-1.5 text-[#e54826]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e54826] animate-pulse" />
          SYSTEMS LIVE
        </span>
      </div>
      <canvas
        ref={canvasRef}
        data-cursor="MOVE"
        className="mx-auto block h-[280px] w-[280px] sm:h-[320px] sm:w-[320px]"
      />
      <div className="mt-2 flex items-center justify-between border-t border-[#f4efe6]/8 pt-2.5 font-mono text-[10px] text-[#8b857c]">
        <span>Full-Stack &amp; GenAI Architecture</span>
        <span className="text-[#b9b2a8]">React Flow · RAG</span>
      </div>
    </div>
  );
}
