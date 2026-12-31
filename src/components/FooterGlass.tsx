"use client";

import { useEffect, useRef, useState } from "react";
import { Eraser, RotateCcw, Pause, Play } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/** Native, alpha-only mask. The DOM wordmark is never rasterised or duplicated. */
export function FooterGlass() {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const frostRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const pausedRef = useRef(paused);
  const updateMotionRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    pausedRef.current = paused;
    updateMotionRef.current?.();
  }, [paused]);

  useEffect(() => {
    const surface = surfaceRef.current;
    const frost = frostRef.current;
    const canvas = maskRef.current;
    const footer = surface?.closest("footer");
    if (!surface || !frost || !canvas || !footer) return;
    const context = canvas.getContext("2d", { willReadFrequently: false });
    const restoration = document.createElement("canvas");
    // A deliberate Reveal/Frost action starts a new surface; pausing colours does not.
    canvas.width = 1;
    canvas.height = 1;
    let inView = false;
    let frame = 0;
    let dirty = false;
    let hasMarks = false;
    let lastStroke = 0;
    let lastPublish = 0;
    let restoreStart = 0;
    let disposed = false;
    let touchPointer: number | null = null;
    let previous: { x: number; y: number; id: number } | null = null;

    // Mask resolution is independent of the DOM's sharp text. Bound it even on
    // high-DPR phones: a feathered alpha mask gains nothing from a 4K backing store.
    function resize() {
      if (!context) return;
      const rect = surface!.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(Math.min(rect.width * ratio, 720)));
      const height = Math.max(
        1,
        Math.round((width * rect.height) / Math.max(rect.width, 1)),
      );
      if (canvas!.width === width && canvas!.height === height) return;
      // Preserve strokes across resize/orientation changes instead of snapping to frost.
      const snapshot = document.createElement("canvas");
      snapshot.width = canvas!.width;
      snapshot.height = canvas!.height;
      snapshot.getContext("2d")?.drawImage(canvas!, 0, 0);
      canvas!.width = width;
      canvas!.height = height;
      context.globalCompositeOperation = "source-over";
      context.fillStyle = "#fff";
      context.fillRect(0, 0, width, height);
      if (hasMarks) {
        context.clearRect(0, 0, width, height);
        context.drawImage(snapshot, 0, 0, width, height);
      }
      previous = null;
      restoreStart = 0;
      dirty = true;
      publish();
    }
    function publish() {
      if (!context || disposed) return;
      // Tiny alpha-only PNG, at most 24fps while actively drawing/restoring.
      // One mask feeds one backdrop-filter layer; no full-footer canvas or readback.
      const image = `url("${canvas!.toDataURL("image/png")}")`;
      frost!.style.maskImage = image;
      frost!.style.webkitMaskImage = image;
      dirty = false;
      surface!.dataset.maskReady = "true";
    }
    function schedule() {
      if (
        !frame &&
        inView &&
        !document.hidden &&
        !revealed &&
        context &&
        !disposed
      )
        frame = requestAnimationFrame(tick);
    }
    function tick(now: number) {
      frame = 0;
      // No timeout snaps: wait after the last stroke, then progressively refill
      // the existing mask. Any new stroke suspends restoration for the whole glass.
      if (hasMarks && !reducedMotion && now - lastStroke > 2200) {
        if (!restoreStart) {
          restoreStart = now;
          restoration.width = canvas!.width;
          restoration.height = canvas!.height;
          restoration.getContext("2d")?.drawImage(canvas!, 0, 0);
        }
        context!.globalCompositeOperation = "source-over";
        context!.clearRect(0, 0, canvas!.width, canvas!.height);
        context!.drawImage(restoration, 0, 0);
        context!.fillStyle = `rgba(255,255,255,${1 - Math.exp(-(now - restoreStart) / 600)})`;
        context!.fillRect(0, 0, canvas!.width, canvas!.height);
        dirty = true;
        if (now - restoreStart > 4200) {
          // At >99.8% frost this final normalization is visually imperceptible.
          context!.fillStyle = "#fff";
          context!.fillRect(0, 0, canvas!.width, canvas!.height);
          hasMarks = false;
          previous = null;
        }
      }
      if (dirty && now - lastPublish >= 1000 / 24) {
        publish();
        lastPublish = now;
      }
      if (dirty || (hasMarks && !reducedMotion)) schedule();
    }
    function dab(x: number, y: number, radius: number) {
      const brush = context!.createRadialGradient(x, y, 0, x, y, radius);
      brush.addColorStop(0, "rgba(0,0,0,1)");
      brush.addColorStop(0.46, "rgba(0,0,0,.98)");
      brush.addColorStop(0.78, "rgba(0,0,0,.4)");
      brush.addColorStop(1, "rgba(0,0,0,0)");
      context!.fillStyle = brush;
      context!.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    function draw(event: PointerEvent) {
      if (
        !context ||
        revealed ||
        (event.pointerType === "touch" && touchPointer !== event.pointerId)
      )
        return;
      const rect = surface!.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((event.clientX - rect.left) * canvas!.width) / rect.width;
      const y = ((event.clientY - rect.top) * canvas!.height) / rect.height;
      if (x < 0 || y < 0 || x > canvas!.width || y > canvas!.height) {
        previous = null;
        return;
      }
      const radius =
        (Math.min(86, Math.max(38, rect.width * 0.065)) * canvas!.width) /
        rect.width;
      context.globalCompositeOperation = "destination-out";
      if (previous?.id === event.pointerId) {
        const distance = Math.hypot(x - previous.x, y - previous.y);
        const steps = Math.min(
          120,
          Math.max(1, Math.ceil(distance / (radius * 0.22))),
        );
        for (let i = 1; i <= steps; i++)
          dab(
            previous.x + ((x - previous.x) * i) / steps,
            previous.y + ((y - previous.y) * i) / steps,
            radius,
          );
      } else dab(x, y, radius);
      previous = { x, y, id: event.pointerId };
      lastStroke = performance.now();
      restoreStart = 0;
      hasMarks = true;
      dirty = true;
      schedule();
    }
    function pointerMove(event: PointerEvent) {
      const events = event.getCoalescedEvents?.();
      if (events?.length) events.forEach(draw);
      else draw(event);
    }
    function pointerDown(event: PointerEvent) {
      if (!event.isPrimary) return;
      touchPointer = event.pointerId;
      previous = null;
      draw(event);
      // Intentionally no preventDefault / touch-action:none / pointer capture.
      // The browser may cancel a vertical touch gesture and scroll naturally.
    }
    function pointerEnd() {
      previous = null;
      touchPointer = null;
    }
    function updateVisibility() {
      footer!.dataset.footerMotion =
        inView && !document.hidden && !pausedRef.current && !reducedMotion
          ? "running"
          : "paused";
      if (document.hidden || !inView) {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = null;
      } else {
        schedule();
      }
    }
    updateMotionRef.current = updateVisibility;
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(footer);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(surface);
    document.addEventListener("visibilitychange", updateVisibility);
    surface.addEventListener("pointerdown", pointerDown, { passive: true });
    surface.addEventListener("pointermove", pointerMove, { passive: true });
    surface.addEventListener("pointerleave", pointerEnd);
    surface.addEventListener("pointercancel", pointerEnd);
    window.addEventListener("pointerup", pointerEnd, { passive: true });
    resize();
    return () => {
      disposed = true;
      updateMotionRef.current = null;
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", updateVisibility);
      surface.removeEventListener("pointerdown", pointerDown);
      surface.removeEventListener("pointermove", pointerMove);
      surface.removeEventListener("pointerleave", pointerEnd);
      surface.removeEventListener("pointercancel", pointerEnd);
      window.removeEventListener("pointerup", pointerEnd);
    };
  }, [reducedMotion, revealed]);

  return (
    <div className="footer-glass-experience">
      <div className="footer-glass-toolbar page-width">
        <p id="footer-glass-help">
          Wipe the glass. See things clearly.
          <span>
            Move your pointer or swipe sideways. Vertical swipes still scroll.
          </span>
        </p>
        <div className="footer-glass-actions">
          <button
            type="button"
            className="footer-motion-control"
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
            {paused ? "Resume colours" : "Pause colours"}
          </button>
          <button
            type="button"
            aria-controls="footer-glass-surface"
            aria-pressed={revealed}
            onClick={() => setRevealed((value) => !value)}
          >
            {revealed ? <RotateCcw size={17} /> : <Eraser size={17} />}
            {revealed ? "Frost wordmark" : "Reveal wordmark"}
          </button>
        </div>
      </div>
      <div
        ref={surfaceRef}
        id="footer-glass-surface"
        className="footer-glass-window"
        data-revealed={revealed}
        role="group"
        aria-label="Interactive Castiel wordmark"
        aria-describedby="footer-glass-help"
      >
        <span className="castiel-footer-wordmark" aria-hidden="true">
          CASTIEL
        </span>
        <div className="footer-frost" ref={frostRef} aria-hidden="true" />
        <canvas ref={maskRef} hidden aria-hidden="true" />
      </div>
    </div>
  );
}
