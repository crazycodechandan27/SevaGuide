"use client";

import { useEffect, useRef } from "react";

interface RibbonPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

const MAX_POINTS = 26;
const POINT_DECAY = 0.045;
const INTERACTIVE_SELECTOR =
  'a, button, input, select, [role="button"], [role="option"], .interactive-card-lift, .interactive-tab';

/**
 * Renders a smooth, SevaGuide-themed (navy & teal) ribbon trail following the mouse cursor.
 * Respects `prefers-reduced-motion`, disables on coarse/touch pointers, and sleeps when idle.
 */
export function CursorRibbonTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const finePointerQuery = window.matchMedia("(pointer: fine)");

    if (reducedMotionQuery.matches || !finePointerQuery.matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number | null = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const points: RibbonPoint[] = [];
    const pointer = {
      x: -100,
      y: -100,
      smoothX: -100,
      smoothY: -100,
      active: false,
      hoveringInteractive: false,
      haloRadius: 8,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const startLoop = () => {
      if (animationFrameId === null) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      const wasActive = pointer.active;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      if (!wasActive) {
        pointer.smoothX = e.clientX;
        pointer.smoothY = e.clientY;
      }

      const target = e.target as Element | null;
      pointer.hoveringInteractive = Boolean(
        target?.closest(INTERACTIVE_SELECTOR)
      );

      startLoop();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.hoveringInteractive = false;
      startLoop();
    };

    const handleMotionChange = () => {
      if (reducedMotionQuery.matches) {
        points.length = 0;
        ctx.clearRect(0, 0, width, height);
        if (animationFrameId !== null) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      }
    };

    const drawRibbonStrand = (
      pts: RibbonPoint[],
      baseWidth: number,
      offsetScale: number,
      strokeGradient: CanvasGradient,
      alphaMultiplier: number
    ) => {
      if (pts.length < 3) return;

      for (let i = 1; i < pts.length - 1; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const next = pts[i + 1];

        const progress = i / (pts.length - 1);
        const taper = Math.sin(progress * Math.PI * 0.88) * curr.life;
        if (taper <= 0.01) continue;

        const midX1 = (prev.x + curr.x) * 0.5;
        const midY1 = (prev.y + curr.y) * 0.5;
        const midX2 = (curr.x + next.x) * 0.5;
        const midY2 = (curr.y + next.y) * 0.5;

        const nx = -curr.vy;
        const ny = curr.vx;
        const mag = Math.hypot(nx, ny) || 1;
        const offset = (nx / mag) * offsetScale * (1 - progress);
        const offsetY = (ny / mag) * offsetScale * (1 - progress);

        ctx.beginPath();
        ctx.moveTo(midX1 + offset, midY1 + offsetY);
        ctx.quadraticCurveTo(
          curr.x + offset,
          curr.y + offsetY,
          midX2 + offset,
          midY2 + offsetY
        );
        ctx.strokeStyle = strokeGradient;
        ctx.globalAlpha = Math.max(0, Math.min(1, curr.life * alphaMultiplier));
        ctx.lineWidth = Math.max(0.75, baseWidth * taper);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        const prevSmoothX = pointer.smoothX;
        const prevSmoothY = pointer.smoothY;
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.42;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.42;

        const dx = pointer.smoothX - prevSmoothX;
        const dy = pointer.smoothY - prevSmoothY;
        const dist = Math.hypot(dx, dy);

        if (dist > 0.6 || points.length === 0) {
          points.push({
            x: pointer.smoothX,
            y: pointer.smoothY,
            vx: dx,
            vy: dy,
            life: 1,
          });
          if (points.length > MAX_POINTS) {
            points.shift();
          }
        }
      }

      for (let i = points.length - 1; i >= 0; i--) {
        points[i].life -= POINT_DECAY;
        if (points[i].life <= 0) {
          points.splice(i, 1);
        }
      }

      if (points.length >= 3) {
        const tail = points[0];
        const head = points[points.length - 1];

        const ribbonGradient = ctx.createLinearGradient(
          tail.x,
          tail.y,
          head.x,
          head.y
        );
        ribbonGradient.addColorStop(0, "rgba(15, 23, 42, 0.15)");
        ribbonGradient.addColorStop(0.45, "rgba(13, 148, 136, 0.72)");
        ribbonGradient.addColorStop(1, "rgba(45, 212, 191, 0.95)");

        const secondaryGradient = ctx.createLinearGradient(
          tail.x,
          tail.y,
          head.x,
          head.y
        );
        secondaryGradient.addColorStop(0, "rgba(26, 45, 88, 0.1)");
        secondaryGradient.addColorStop(0.6, "rgba(20, 184, 166, 0.45)");
        secondaryGradient.addColorStop(1, "rgba(94, 234, 212, 0.7)");

        // Soft outer motion aura ribbon
        drawRibbonStrand(points, 12, 0, ribbonGradient, 0.22);
        // Primary tapered teal-navy ribbon
        drawRibbonStrand(points, 4.5, 0, ribbonGradient, 0.85);
        // Subtle parallel accent silk thread
        drawRibbonStrand(points, 1.8, 4.5, secondaryGradient, 0.55);
      }

      // Subtle leading focus halo around cursor
      if (pointer.active) {
        const targetRadius = pointer.hoveringInteractive ? 15 : 7;
        pointer.haloRadius += (targetRadius - pointer.haloRadius) * 0.2;

        ctx.save();
        ctx.beginPath();
        ctx.arc(
          pointer.smoothX,
          pointer.smoothY,
          pointer.haloRadius,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = pointer.hoveringInteractive
          ? "rgba(13, 148, 136, 0.55)"
          : "rgba(20, 184, 166, 0.35)";
        ctx.lineWidth = pointer.hoveringInteractive ? 1.75 : 1.25;
        ctx.globalAlpha = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(13, 148, 136, 0.85)";
        ctx.fill();
        ctx.restore();
      }

      ctx.globalAlpha = 1;

      const settled =
        !pointer.active &&
        points.length === 0;

      if (!settled) {
        animationFrameId = window.requestAnimationFrame(render);
      } else {
        animationFrameId = null;
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 select-none"
    />
  );
}
