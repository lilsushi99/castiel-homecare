"use client";

import { useEffect, useRef } from "react";

interface Dot {
  originX: number;
  originY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  accentMix: number;
  isCluster: boolean;
  col: number;
  row: number;
}

const SPACING = 18;
const DOT_BASE_SIZE = 2;
const DOT_ACCENT_SIZE = 2.6;
const SCATTER_RADIUS = 136;
const SETTLE_IDLE_MS = 160;

function isInSteppedCluster(col: number, row: number, totalCols: number, totalRows: number): boolean {
  const cx = Math.floor(totalCols * 0.5);
  const cy = Math.floor(totalRows * 0.24);
  const dx = col - cx;
  const dy = row - cy;

  return (
    (dy >= -4 && dy <= -2 && dx >= 2 && dx <= 8) ||
    (dy >= -1 && dy <= 1 && dx >= -4 && dx <= 11) ||
    (dy >= 2 && dy <= 4 && dx >= -8 && dx <= 5) ||
    (dy >= 5 && dy <= 6 && dx >= -5 && dx <= 1)
  );
}

export function PixelGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let rafId: number | null = null;

    const pointer = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      speed: 0,
      lastMoveTime: 0,
      active: false,
    };

    const buildGrid = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = 10;

      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const originX = offsetX + c * SPACING;
          const originY = offsetY + r * SPACING;
          const isCluster = isInSteppedCluster(c, r, cols, rows);
          dots.push({
            originX,
            originY,
            x: originX,
            y: originY,
            vx: 0,
            vy: 0,
            accentMix: 0,
            isCluster,
            col: c,
            row: r,
          });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const verticalProgress = d.originY / Math.max(1, height);
        const edgeFade = verticalProgress > 0.72 ? Math.max(0.15, 1 - (verticalProgress - 0.72) / 0.34) : 1;

        if (d.accentMix > 0.04) {
          const size = DOT_BASE_SIZE + (DOT_ACCENT_SIZE - DOT_BASE_SIZE) * d.accentMix;
          const alpha = (0.14 + 0.62 * d.accentMix) * edgeFade;
          ctx.fillStyle = `rgba(44, 70, 209, ${alpha.toFixed(3)})`;
          ctx.fillRect(d.x - size * 0.5, d.y - size * 0.5, size, size);
        } else if (d.isCluster) {
          const alpha = 0.2 * edgeFade;
          ctx.fillStyle = `rgba(44, 70, 209, ${alpha.toFixed(3)})`;
          ctx.fillRect(d.x - 1.1, d.y - 1.1, 2.2, 2.2);
        } else {
          const alpha = 0.125 * edgeFade;
          ctx.fillStyle = `rgba(15, 22, 32, ${alpha.toFixed(3)})`;
          ctx.fillRect(d.x - DOT_BASE_SIZE * 0.5, d.y - DOT_BASE_SIZE * 0.5, DOT_BASE_SIZE, DOT_BASE_SIZE);
        }
      }
    };

    const tick = (now: number) => {
      const isMoving = pointer.active && now - pointer.lastMoveTime < SETTLE_IDLE_MS;
      if (!isMoving) {
        pointer.speed *= 0.85;
      }

      let needsAnotherFrame = false;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (isMoving) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < SCATTER_RADIUS * SCATTER_RADIUS && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / SCATTER_RADIUS;
            const impulse = (1.5 + Math.min(pointer.speed * 0.14, 3.6)) * falloff * falloff;
            const seedAngle = Math.atan2(dy, dx) + Math.sin(d.col * 1.7 + d.row * 2.3) * 0.55;
            d.vx += Math.cos(seedAngle) * impulse;
            d.vy += Math.sin(seedAngle) * impulse;
            d.accentMix = Math.min(1, d.accentMix + falloff * 0.36);
            needsAnotherFrame = true;
          }
        }

        const toOriginX = d.originX - d.x;
        const toOriginY = d.originY - d.y;
        const stiffness = isMoving ? 0.048 : 0.09;
        const damping = isMoving ? 0.84 : 0.78;

        d.vx = (d.vx + toOriginX * stiffness) * damping;
        d.vy = (d.vy + toOriginY * stiffness) * damping;
        d.x += d.vx;
        d.y += d.vy;
        d.accentMix *= isMoving ? 0.94 : 0.9;

        if (
          Math.abs(toOriginX) > 0.08 ||
          Math.abs(toOriginY) > 0.08 ||
          Math.abs(d.vx) > 0.05 ||
          Math.abs(d.vy) > 0.05 ||
          d.accentMix > 0.015
        ) {
          needsAnotherFrame = true;
        } else {
          d.x = d.originX;
          d.y = d.originY;
          d.vx = 0;
          d.vy = 0;
          d.accentMix = 0;
        }
      }

      draw();

      if (needsAnotherFrame || isMoving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) return;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updatePointer = (clientX: number, clientY: number) => {
      if (prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const nextX = clientX - rect.left;
      const nextY = clientY - rect.top;

      if (pointer.prevX > -9000) {
        pointer.speed = Math.min(48, Math.hypot(nextX - pointer.prevX, nextY - pointer.prevY));
      } else {
        pointer.speed = 6;
      }

      pointer.prevX = nextX;
      pointer.prevY = nextY;
      pointer.x = nextX;
      pointer.y = nextY;
      pointer.lastMoveTime = performance.now();
      pointer.active = nextX >= -20 && nextX <= width + 20 && nextY >= -20 && nextY <= height + 20;

      if (pointer.active) {
        startLoop();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) {
        updatePointer(touch.clientX, touch.clientY);
      }
    };

    const handleLeave = () => {
      pointer.active = false;
      pointer.prevX = -9999;
      pointer.prevY = -9999;
      startLoop();
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        for (const d of dots) {
          d.x = d.originX;
          d.y = d.originY;
          d.vx = 0;
          d.vy = 0;
          d.accentMix = 0;
        }
        draw();
      }
    };

    buildGrid();
    draw();

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
      draw();
    });
    resizeObserver.observe(parent);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleLeave, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleLeave);
      document.removeEventListener("pointerleave", handleLeave);
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
