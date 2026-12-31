"use client";

import GRASS_RELAX_IMAGE from "@/public/images/castiel_grass_relax_1798679346530.jpg";
import PHOTO_CLEANER_SARAH from "@/public/images/cleaner_sarah.jpg";
import PHOTO_CLEANER_JAMES from "@/public/images/cleaner_james.jpg";
import PHOTO_CLEANER_MARY from "@/public/images/cleaner_mary.jpg";
import PHOTO_CLEANER_MATTHEW from "@/public/images/cleaner_matthew.jpg";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { Check, MousePointer2 } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const LOOP_MS = 12200;

interface CleanerSample {
  name: string;
  area: string;
  photo: StaticImageData;
}

// Before launch: replace these sample cleaner photos, names, and locations with
// real vetted cleaners who have given written consent to appear on Castiel.
const CLEANER_REEL: CleanerSample[] = [
  { name: "Sarah", area: "Yaba", photo: PHOTO_CLEANER_SARAH },
  { name: "James", area: "Lekki", photo: PHOTO_CLEANER_JAMES },
  { name: "Mary", area: "Ikeja", photo: PHOTO_CLEANER_MARY },
  { name: "Matthew", area: "Surulere", photo: PHOTO_CLEANER_MATTHEW },
];

const FORM_FIELDS = [
  { label: "Name", value: "Tunde Bello", start: 0.2, end: 0.9 },
  { label: "Area", value: "Alagbado, Lagos", start: 0.95, end: 1.6 },
  { label: "Apartment size", value: "2-bedroom flat", start: 1.65, end: 2.25 },
  { label: "Date", value: "Saturday, 9:00 AM", start: 2.3, end: 2.9 },
];

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

function easeInOutQuad(t: number) {
  const c = clamp01(t);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

function easeOutBack(t: number) {
  const c = clamp01(t);
  const c1 = 1.2;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

/**
 * Clean messenger bird silhouette carrying a tiny envelope as it flies from Card 1 to Card 2.
 */
function MessengerBird({ flapFrame }: { flapFrame: number }) {
  const wingPath =
    flapFrame === 0
      ? "M24 22 C16 6 26 2 34 15 Z"
      : flapFrame === 1
      ? "M24 22 C14 14 21 9 33 19 Z"
      : "M24 24 C14 28 20 35 32 23 Z";

  return (
    <svg
      viewBox="0 0 56 44"
      className="h-10 w-12 drop-shadow-[0_6px_14px_rgba(15,22,32,0.28)]"
      aria-hidden="true"
    >
      <path
        d="M8 26 C14 18 27 16 37 19 C41 20 44 17 47 16 C48 19 46 22 43 23 C40 31 28 34 16 31 C12 30 9 32 6 33 C7 30 7 28 8 26 Z"
        fill="#ffffff"
        stroke="#0f1620"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d={wingPath}
        fill="#d5defc"
        stroke="#0f1620"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="40.5" cy="20" r="1.4" fill="#0f1620" />
      <g transform="translate(36, 26)">
        <rect
          x="0"
          y="0"
          width="14"
          height="10"
          rx="1.8"
          fill="#ffffff"
          stroke="#5258f2"
          strokeWidth="1.5"
        />
        <path
          d="M1 1.5 L7 6 L13 1.5"
          fill="none"
          stroke="#5258f2"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * Computes vertical offset and subtle motion blur for one row of the zoomed slot screen.
 * Each row stops sequentially from top to bottom on the target cleaner index.
 */
function computeRowReel(
  t: number,
  startSec: number,
  stopSec: number,
  rowHeight: number,
  startIndex: number,
  targetIndex: number,
  extraCycles: number
) {
  const count = CLEANER_REEL.length;
  const startOffset = startIndex * rowHeight;
  const totalSteps =
    extraCycles * count + ((targetIndex - startIndex + count) % count || count);
  const endOffset = startOffset + totalSteps * rowHeight;

  if (t < startSec) {
    return { offset: startOffset, blur: 0, locked: false };
  }
  if (t >= stopSec + 0.24) {
    return { offset: endOffset, blur: 0, locked: true };
  }
  if (t >= stopSec) {
    const bt = clamp01((t - stopSec) / 0.24);
    const bounce = Math.sin(bt * Math.PI) * 4;
    return { offset: endOffset + bounce, blur: 0, locked: true };
  }
  const p = clamp01((t - startSec) / (stopSec - startSec));
  const eased = easeOutBack(p * 0.96 + 0.04 * Math.sin(p * Math.PI * 0.5));
  const speed = 1 - p;
  return {
    offset: startOffset + eased * (endOffset - startOffset),
    blur: speed > 0.22 ? Math.min(3, (speed - 0.22) * 4.2) : 0,
    locked: false,
  };
}

export function HowCastielWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [cycleIndex, setCycleIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const elapsedMsRef = useRef(0);
  const cycleRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) setElapsedSec(10.6);

    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setElapsedSec(10.6);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const delta = Math.min(80, now - lastFrameRef.current);
      lastFrameRef.current = now;

      const nextMs = elapsedMsRef.current + delta;
      if (nextMs >= LOOP_MS) {
        cycleRef.current = (cycleRef.current + 1) % CLEANER_REEL.length;
        setCycleIndex(cycleRef.current);
      }
      elapsedMsRef.current = nextMs % LOOP_MS;
      setElapsedSec(elapsedMsRef.current / 1000);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [inView, reducedMotion]);

  const t = reducedMotion ? 10.6 : elapsedSec;

  // Phase 1: Auto-filling form (0 - 3.9s)
  const cursorVisible = t >= 2.7 && t <= 4.15;
  const cursorProgress = easeInOutQuad((t - 2.7) / 0.65);
  const buttonPressed = t >= 3.42 && t <= 3.74;
  const requestSent = t >= 3.74;

  // Phase 2: Messenger bird carrying envelope (3.85 - 5.05s)
  const birdVisible = t >= 3.85 && t <= 5.05;
  const birdT = easeInOutQuad((t - 3.88) / 1.05);
  const flapFrame = Math.floor(t * 11) % 3;

  // Phase 3: Zoomed-in 3-row slot display screen stopping top-to-bottom on one cleaner
  const targetIdx = reducedMotion ? 0 : cycleIndex;
  const prevIdx =
    (targetIdx - 1 + CLEANER_REEL.length) % CLEANER_REEL.length;

  const photoRowH = 92;
  const nameRowH = 54;
  const areaRowH = 44;

  const photoReel = computeRowReel(t, 5.0, 6.45, photoRowH, prevIdx, targetIdx, 2);
  const nameReel = computeRowReel(t, 5.0, 7.15, nameRowH, prevIdx, targetIdx, 2);
  const areaReel = computeRowReel(t, 5.0, 7.85, areaRowH, prevIdx, targetIdx, 3);

  const allMatched = t >= 7.85;
  const extendedReel = [
    ...CLEANER_REEL,
    ...CLEANER_REEL,
    ...CLEANER_REEL,
    ...CLEANER_REEL,
    ...CLEANER_REEL,
  ];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="how-we-work-heading"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeader
          id="how-we-work-heading"
          tone="dark"
          heading="How we work"
          supportingText="Tell us what needs cleaning, we match you with a cleaner, and you get on with your day."
        />

        {/* Three equal-size cards matching cards-ref.png: pale grey top, square corner tag, gradient/photo lower */}
        <div className="relative mt-12">
          {/* Desktop Messenger Bird flying from Card 1 button to Card 2 display */}
          {birdVisible && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-30 hidden lg:block"
              style={{
                left: `${22 + birdT * 24}%`,
                top: `${74 - Math.sin(birdT * Math.PI) * 30}%`,
                transform: `translate(-50%, -50%) rotate(${-14 + birdT * 20}deg)`,
                opacity:
                  t < 4.0 ? (t - 3.85) / 0.15 : t > 4.9 ? (5.05 - t) / 0.15 : 1,
              }}
            >
              <MessengerBird flapFrame={flapFrame} />
            </div>
          )}

          {/* Mobile Messenger Bird flying downward */}
          {birdVisible && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 z-30 lg:hidden"
              style={{
                top: `${31 + birdT * 6}%`,
                transform: "translate(-50%, -50%) rotate(82deg)",
                opacity:
                  t < 4.0 ? (t - 3.85) / 0.15 : t > 4.9 ? (5.05 - t) / 0.15 : 1,
              }}
            >
              <MessengerBird flapFrame={flapFrame} />
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-3 lg:grid-rows-[auto_320px]">
            {/* CARD 1: Request a cleaner (blue & violet grainy mesh gradient) */}
            <article className="grid overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.18)] lg:row-span-2 lg:grid-rows-subgrid">
              <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5 sm:px-7 sm:pt-7">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-gradient-to-br from-[#607bfa] to-[#4356f0] shadow-[0_1px_3px_rgba(67,86,240,0.4)]"
                />
                <h3 className="font-display pr-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                  Request a cleaner
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#4a5462]">
                  Tell us about your apartment and pick a date.
                </p>
              </div>

              <div className="mesh-blue-violet mesh-grain flex h-[320px] items-center justify-center overflow-hidden p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative z-10 w-full max-w-[286px] select-none rounded-2xl border border-white/85 bg-white/94 p-4 shadow-[0_18px_40px_-14px_rgba(24,33,108,0.3)] backdrop-blur-md"
                >
                  <div className="space-y-2">
                    {FORM_FIELDS.map((field) => {
                      const ratio = clamp01((t - field.start) / (field.end - field.start));
                      const shown = requestSent
                        ? field.value
                        : field.value.slice(0, Math.round(field.value.length * ratio));
                      const activeField = t >= field.start && t < field.end;

                      return (
                        <div key={field.label}>
                          <div className="mb-0.5 text-[10.5px] font-medium text-[#646e7d]">
                            {field.label}
                          </div>
                          <div
                            className={`flex h-8 items-center rounded-lg border px-2.5 text-[12.5px] font-medium text-[#0f1620] ${
                              activeField
                                ? "border-[#5258f2] bg-[#f4f6ff]"
                                : "border-[#e3e7ee] bg-[#f8f9fb]"
                            }`}
                          >
                            <span className="truncate">{shown}</span>
                            {activeField && (
                              <span className="ml-0.5 inline-block h-3.5 w-[1.5px] bg-[#5258f2]" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="relative mt-3">
                    <div
                      className={`flex h-9 w-full items-center justify-center rounded-[9px] text-[12.5px] font-medium text-white transition-transform duration-100 ${
                        buttonPressed ? "translate-y-[1.5px] bg-[#3f44d1]" : "bg-[#5258f2]"
                      }`}
                    >
                      {requestSent ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          Request sent
                        </span>
                      ) : (
                        "Send request"
                      )}
                    </div>

                    {cursorVisible && (
                      <div
                        className="absolute right-7 z-20"
                        style={{
                          top: `${-24 + cursorProgress * 32}px`,
                          transform: `translate(${20 - cursorProgress * 18}px, 0) scale(${
                            buttonPressed ? 0.88 : 1
                          })`,
                          opacity: t > 3.98 ? Math.max(0, (4.15 - t) / 0.17) : 1,
                        }}
                      >
                        <MousePointer2 className="h-5 w-5 fill-[#0f1620] text-white drop-shadow-sm" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 2: Get matched with a cleaner (green grainy mesh gradient + zoomed-in slot display screen ONLY) */}
            <article className="grid overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.18)] lg:row-span-2 lg:grid-rows-subgrid">
              <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5 sm:px-7 sm:pt-7">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-gradient-to-br from-[#65e898] to-[#22c55e] shadow-[0_1px_3px_rgba(34,197,94,0.4)]"
                />
                <h3 className="font-display pr-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                  Get matched with a cleaner
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#4a5462]">
                  We pair you with someone near you.
                </p>
              </div>

              <div className="mesh-green mesh-grain flex h-[320px] items-center justify-center overflow-hidden p-5">
                {/* Zoomed-in slot display screen ONLY: slim glossy straight-on frame, no cabinet, lever, buttons, or tilt */}
                <div
                  className={`relative z-10 w-full max-w-[232px] rounded-[22px] p-[6px] transition-shadow duration-300 ${
                    allMatched
                      ? "shadow-[0_20px_44px_-12px_rgba(16,122,68,0.45),0_0_0_2px_rgba(255,255,255,0.92)]"
                      : "shadow-[0_20px_44px_-14px_rgba(15,22,32,0.34)]"
                  }`}
                  style={{
                    background:
                      "linear-gradient(160deg, #ffffff 0%, #e4e9f0 38%, #c9d2df 100%)",
                  }}
                  aria-label="Cleaner matching display cycling through Sarah, James, Mary, and Matthew"
                >
                  <div className="relative overflow-hidden rounded-[16px] border border-[#b9c3d4] bg-white shadow-[inset_0_3px_10px_rgba(15,22,32,0.14)]">
                    {/* Row 1: Real cleaner portrait photo */}
                    <div
                      className="relative overflow-hidden border-b border-[#e8ecf2] bg-[#eef1f5]"
                      style={{ height: `${photoRowH}px` }}
                    >
                      <div
                        style={{
                          transform: `translateY(${-photoReel.offset}px)`,
                          filter: photoReel.blur > 0 ? `blur(${photoReel.blur}px)` : "none",
                        }}
                      >
                        {extendedReel.map((item, idx) => (
                          <div
                            key={`ph-${idx}`}
                            className="flex items-center justify-center"
                            style={{ height: `${photoRowH}px` }}
                          >
                            <Image
                              quality={100}
                              src={item.photo}
                              alt={`${item.name}, cleaner in ${item.area}`}
                              referrerPolicy="no-referrer"
                              className="h-[74px] w-[74px] rounded-full object-cover object-top ring-2 ring-white shadow-[0_4px_12px_rgba(15,22,32,0.14)]"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Row 2: First name only */}
                    <div
                      className="relative overflow-hidden border-b border-[#e8ecf2] bg-white"
                      style={{ height: `${nameRowH}px` }}
                    >
                      <div
                        style={{
                          transform: `translateY(${-nameReel.offset}px)`,
                          filter: nameReel.blur > 0 ? `blur(${nameReel.blur}px)` : "none",
                        }}
                      >
                        {extendedReel.map((item, idx) => (
                          <div
                            key={`nm-${idx}`}
                            className="flex items-center justify-center px-3"
                            style={{ height: `${nameRowH}px` }}
                          >
                            <span className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0f1620]">
                              {item.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Row 3: Location */}
                    <div
                      className="relative overflow-hidden bg-[#f8fafc]"
                      style={{ height: `${areaRowH}px` }}
                    >
                      <div
                        style={{
                          transform: `translateY(${-areaReel.offset}px)`,
                          filter: areaReel.blur > 0 ? `blur(${areaReel.blur}px)` : "none",
                        }}
                      >
                        {extendedReel.map((item, idx) => (
                          <div
                            key={`loc-${idx}`}
                            className="flex items-center justify-center px-3"
                            style={{ height: `${areaRowH}px` }}
                          >
                            <span className="text-[14px] font-medium text-[#15803d]">
                              {item.area}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Subtle glossy display glass sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.45)_0%,rgba(255,255,255,0)_24%,rgba(255,255,255,0)_82%,rgba(15,22,32,0.06)_100%)]"
                    />
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 3: Enjoy a cleaner home (edge-to-edge grass photo, pink square tag) */}
            <article className="grid overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.18)] lg:row-span-2 lg:grid-rows-subgrid">
              <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5 sm:px-7 sm:pt-7">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-gradient-to-br from-[#f9a8d4] to-[#ec4899] shadow-[0_1px_3px_rgba(236,72,153,0.4)]"
                />
                <h3 className="font-display pr-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                  Enjoy a cleaner home
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#4a5462]">
                  You can go outside and touch grass.
                </p>
              </div>

              <div className="relative h-[320px] w-full overflow-hidden bg-[#dbe7cf]">
                <Image
                  quality={100}
                  src={GRASS_RELAX_IMAGE}
                  alt="Smiling person relaxing on their back in long green grass dotted with wildflowers"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
