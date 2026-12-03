"use client";

/*
 * HeroCursorGrid — cursor-reactive engineering grid (Canvas 2D, no dependencies).
 *
 * Ported from React Bits (https://reactbits.dev/animations/cursor-grid), MIT License.
 * Copyright (c) 2025 David Haz (DavidHDev/react-bits)
 *
 * Adaptations for this site:
 * - Pointer events are listened to on window and clipped to the canvas rect, because
 *   the canvas sits underneath the hero content and would otherwise miss most of the area.
 * - The canvas grid drifts in sync with the CSS `.hero-grid-animated` background
 *   (72px cells / 90s) so the highlighted cells stay aligned with the static grid.
 * - prefers-reduced-motion: no pointer listeners, no canvas frames; the static CSS grid remains.
 * - IntersectionObserver stops work when the hero scrolls out of view.
 * - Only lit cells are drawn; the static grid underneath remains visible when idle.
 */
import { useEffect, useRef } from "react";

type Falloff = "linear" | "smooth" | "sharp";

export interface HeroCursorGridProps {
  cellSize?: number;
  color?: string;
  radius?: number;
  falloff?: Falloff;
  holdTime?: number;
  fadeDuration?: number;
  lineWidth?: number;
  maxOpacity?: number;
  cellRadius?: number;
  clickPulse?: boolean;
  pulseSpeed?: number;
  driftDistance?: number;
  driftDuration?: number;
  gridSelector?: string;
  className?: string;
}

interface GridConfig {
  cellSize: number;
  color: string;
  radius: number;
  falloff: Falloff;
  holdTime: number;
  fadeDuration: number;
  lineWidth: number;
  maxOpacity: number;
  cellRadius: number;
  clickPulse: boolean;
  pulseSpeed: number;
}

interface Pulse {
  x: number;
  y: number;
  t0: number;
}

const FALLOFF_CURVES: Record<Falloff, (t: number) => number> = {
  linear: (t) => t,
  smooth: (t) => t * t * (3 - 2 * t),
  sharp: (t) => t * t * t,
};

const hexToRgb = (hex: string): [number, number, number] => {
  const h = hex.replace("#", "");
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const num = parseInt(v.slice(0, 6), 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
};

export function HeroCursorGrid({
  cellSize = 72,
  color = "#f97316",
  radius = 210,
  falloff = "smooth",
  holdTime = 420,
  fadeDuration = 900,
  lineWidth = 1,
  maxOpacity = 0.5,
  cellRadius = 0,
  clickPulse = true,
  pulseSpeed = 620,
  driftDistance = 72,
  driftDuration = 90000,
  gridSelector = ".hero-grid-animated",
  className = "",
}: HeroCursorGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef<GridConfig>({} as GridConfig);
  const wakeRef = useRef<(() => void) | null>(null);

  propsRef.current = {
    cellSize,
    color,
    radius,
    falloff,
    holdTime,
    fadeDuration,
    lineWidth,
    maxOpacity,
    cellRadius,
    clickPulse,
    pulseSpeed,
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Keep the canvas grid aligned with the CSS grid drift.
    const gridEl =
      container.closest("section")?.querySelector<HTMLElement>(gridSelector) ??
      null;
    const gridAnim = gridEl?.getAnimations()[0] ?? null;
    let drift = 0;
    const syncDrift = () => {
      if (!gridAnim) return;
      const ct = gridAnim.currentTime;
      const ms = typeof ct === "number" ? ct : 0;
      drift =
        (driftDistance * (((ms % driftDuration) + driftDuration) % driftDuration)) /
        driftDuration;
    };

    let cols = 0;
    let rows = 0;
    let alphas = new Float32Array(0);
    let touched = new Float64Array(0);
    let w = 0;
    let h = 0;
    const pulses: Pulse[] = [];
    let raf = 0;
    let running = false;
    let lastFrame = 0;
    let visible = true;

    const rebuild = () => {
      const p = propsRef.current;
      w = container.offsetWidth;
      h = container.offsetHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / p.cellSize) + 1;
      rows = Math.ceil(h / p.cellSize) + 1;
      alphas = new Float32Array(cols * rows);
      touched = new Float64Array(cols * rows);
    };

    // Cell centers are anchored at (0,0) and follow the CSS grid drift offset.
    const cellCenter = (i: number): [number, number] => {
      const p = propsRef.current;
      const cx = drift + (i % cols) * p.cellSize + p.cellSize / 2;
      const cy = drift + Math.floor(i / cols) * p.cellSize + p.cellSize / 2;
      return [cx, cy];
    };

    const energize = (x: number, y: number) => {
      const p = propsRef.current;
      const r = Math.max(p.radius, 1);
      const ease = FALLOFF_CURVES[p.falloff] ?? FALLOFF_CURVES.linear;
      const now = performance.now();
      syncDrift();
      const half = p.cellSize / 2;
      const minCol = Math.max(0, Math.floor((x - r - drift - half) / p.cellSize));
      const maxCol = Math.min(cols - 1, Math.floor((x + r - drift - half) / p.cellSize));
      const minRow = Math.max(0, Math.floor((y - r - drift - half) / p.cellSize));
      const maxRow = Math.min(rows - 1, Math.floor((y + r - drift - half) / p.cellSize));
      for (let cRow = minRow; cRow <= maxRow; cRow++) {
        for (let cCol = minCol; cCol <= maxCol; cCol++) {
          const i = cRow * cols + cCol;
          const [cx, cy] = cellCenter(i);
          const dist = Math.hypot(cx - x, cy - y);
          if (dist > r) continue;
          const level = ease(1 - dist / r) * p.maxOpacity;
          if (level > alphas[i]) {
            alphas[i] = level;
            touched[i] = now;
          } else if (level > 0) {
            touched[i] = now;
          }
        }
      }
    };

    const draw = (now: number) => {
      const p = propsRef.current;
      const dt = Math.min(now - lastFrame, 50);
      lastFrame = now;
      ctx.clearRect(0, 0, w, h);
      const [cr, cg, cb] = hexToRgb(p.color);
      syncDrift();
      const half = p.cellSize / 2;

      // Expanding click pulses hand energy to the cells they pass.
      for (let pi = pulses.length - 1; pi >= 0; pi--) {
        const pulse = pulses[pi];
        const age = (now - pulse.t0) / 1000;
        const ringR = age * p.pulseSpeed;
        if (ringR > Math.hypot(w, h)) {
          pulses.splice(pi, 1);
          continue;
        }
        const band = p.cellSize;
        const minCol = Math.max(0, Math.floor((pulse.x - ringR - band - drift - half) / p.cellSize));
        const maxCol = Math.min(cols - 1, Math.floor((pulse.x + ringR + band - drift - half) / p.cellSize));
        const minRow = Math.max(0, Math.floor((pulse.y - ringR - band - drift - half) / p.cellSize));
        const maxRow = Math.min(rows - 1, Math.floor((pulse.y + ringR + band - drift - half) / p.cellSize));
        for (let cRow = minRow; cRow <= maxRow; cRow++) {
          for (let cCol = minCol; cCol <= maxCol; cCol++) {
            const i = cRow * cols + cCol;
            const [cx, cy] = cellCenter(i);
            const dist = Math.hypot(cx - pulse.x, cy - pulse.y);
            if (Math.abs(dist - ringR) < band / 2 && p.maxOpacity > alphas[i]) {
              alphas[i] = p.maxOpacity;
              touched[i] = now;
            }
          }
        }
      }

      let anyVisible = pulses.length > 0;
      const fadeStep = dt / Math.max(p.fadeDuration, 16);

      for (let i = 0; i < alphas.length; i++) {
        let a = alphas[i];
        if (a <= 0) continue;
        if (now - touched[i] > p.holdTime) {
          a = Math.max(0, a - fadeStep);
          alphas[i] = a;
          if (a <= 0) continue;
        }
        anyVisible = true;

        const [cx, cy] = cellCenter(i);
        const gradient = ctx.createRadialGradient(cx, cy, half * 0.1, cx, cy, p.cellSize);
        gradient.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${a})`);
        gradient.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);

        const x = cx - half + 0.5;
        const y = cy - half + 0.5;
        const s = p.cellSize - 1;

        ctx.beginPath();
        if (p.cellRadius > 0) {
          ctx.roundRect(x, y, s, s, p.cellRadius);
        } else {
          ctx.rect(x, y, s, s);
        }
        ctx.strokeStyle = gradient;
        ctx.lineWidth = p.lineWidth;
        ctx.stroke();
      }

      if (anyVisible) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
        ctx.clearRect(0, 0, w, h);
      }
    };

    const wake = () => {
      if (running) return;
      running = true;
      lastFrame = performance.now();
      raf = requestAnimationFrame(draw);
    };
    wakeRef.current = wake;

    const ro = new ResizeObserver(() => {
      rebuild();
      wake();
    });
    ro.observe(container);
    rebuild();

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
      };
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!visible) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      energize(x, y);
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!visible || !propsRef.current.clickPulse) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      pulses.push({ x, y, t0: performance.now() });
      wake();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        pulses.length = 0;
        alphas.fill(0);
      }
    });
    io.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [cellSize, driftDistance, driftDuration, gridSelector]);

  // Repaint when visual props change while idle.
  useEffect(() => {
    wakeRef.current?.();
  }, [color, lineWidth, maxOpacity, cellRadius]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none relative h-full w-full overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
