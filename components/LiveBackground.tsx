"use client";

import { useEffect, useRef } from "react";

const SPACING = 44;
const MAX_DIST = 140;

/**
 * Dot-grid that reacts to the cursor.
 * Renders on demand (mouse move, resize, theme change) instead of redrawing 60 times a second,
 * so it costs nothing while idle and on touch devices. It is also sharp on HiDPI screens.
 */
export function LiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    const mouse = { x: -1000, y: -1000 };
    let accent = "#b7f36b";
    let line = "#222a38";

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue("--accent").trim() || "#b7f36b";
      line = cs.getPropertyValue("--line").trim() || "#222a38";
    };

    const draw = () => {
      raf = 0;
      ctx.clearRect(0, 0, width, height);

      for (let x = SPACING / 2; x < width; x += SPACING) {
        for (let y = SPACING / 2; y < height; y += SPACING) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.hypot(dx, dy);
          if (dist < MAX_DIST) {
            const ratio = 1 - dist / MAX_DIST;
            ctx.fillStyle = accent;
            ctx.globalAlpha = 0.12 + ratio * 0.45;
            ctx.beginPath();
            ctx.arc(x - dx * ratio * 0.08, y - dy * ratio * 0.08, 1.4 + ratio * 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = line;
            ctx.globalAlpha = 0.35;
            ctx.beginPath();
            ctx.arc(x, y, 1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      schedule();
    };

    const onLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      schedule();
    };

    // Re-colour the grid when the editor theme changes
    const observer = new MutationObserver(() => {
      readColors();
      schedule();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    readColors();
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70"
    />
  );
}
