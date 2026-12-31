"use client";

import HERO_HILLS_IMAGE from "@/public/images/castiel_hero_hills_3d_1798679347142.jpg";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

interface StepItem {
  number: number;
  title: string;
  description: string;
}

const STEPS: StepItem[] = [
  {
    number: 1,
    title: "Request a cleaner",
    description: "Choose your apartment size, date, and arrival window.",
  },
  {
    number: 2,
    title: "Get matched with a cleaner",
    description: "We pair you with a vetted cleaner near your area.",
  },
  {
    number: 3,
    title: "Make your payment",
    description: "Confirm safely before your scheduled visit.",
  },
  {
    number: 4,
    title: "Enjoy a cleaner home",
    description: "Come back to a fresh, tidy apartment.",
  },
];

const RING_MS = 1000;
const CHECK_HOLD_MS = 240;
const CONNECTOR_MS = 500;
const COMPLETE_HOLD_MS = 2000;

interface AnimState {
  stepIndex: number;
  ringProgress: number;
  connectorProgress: number;
  completedCount: number;
}

const INITIAL_ANIM: AnimState = {
  stepIndex: 0,
  ringProgress: 0,
  connectorProgress: 0,
  completedCount: 0,
};

const RING_RADIUS = 13;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function HowItWorksPanel({ active }: { active: boolean }) {
  const [anim, setAnim] = useState<AnimState>(INITIAL_ANIM);
  const [imgFailed, setImgFailed] = useState(false);

  const reducedMotionRef = useRef(false);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);

  const stepDuration = (index: number) =>
    index < STEPS.length - 1 ? RING_MS + CHECK_HOLD_MS + CONNECTOR_MS : RING_MS + CHECK_HOLD_MS;

  const totalLoopMs =
    STEPS.reduce((acc, _, i) => acc + stepDuration(i), 0) + COMPLETE_HOLD_MS;

  const computeState = (elapsed: number): AnimState => {
    const t = elapsed % totalLoopMs;
    let cursor = 0;

    for (let i = 0; i < STEPS.length; i++) {
      const dur = stepDuration(i);
      if (t < cursor + dur) {
        const local = t - cursor;
        if (local <= RING_MS) {
          const eased = 1 - Math.pow(1 - local / RING_MS, 2.2);
          return { stepIndex: i, ringProgress: eased, connectorProgress: 0, completedCount: i };
        }
        if (local <= RING_MS + CHECK_HOLD_MS) {
          return { stepIndex: i, ringProgress: 1, connectorProgress: 0, completedCount: i + 1 };
        }
        const connRaw = (local - RING_MS - CHECK_HOLD_MS) / CONNECTOR_MS;
        return {
          stepIndex: i,
          ringProgress: 1,
          connectorProgress: Math.min(1, Math.max(0, 1 - Math.pow(1 - connRaw, 2))),
          completedCount: i + 1,
        };
      }
      cursor += dur;
    }

    return {
      stepIndex: STEPS.length,
      ringProgress: 1,
      connectorProgress: 1,
      completedCount: STEPS.length,
    };
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    if (mq.matches) {
      setAnim({
        stepIndex: STEPS.length,
        ringProgress: 1,
        connectorProgress: 1,
        completedCount: STEPS.length,
      });
    }
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) {
        setAnim({
          stepIndex: STEPS.length,
          ringProgress: 1,
          connectorProgress: 1,
          completedCount: STEPS.length,
        });
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!active || reducedMotionRef.current) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const frame = (now: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const delta = Math.min(80, now - lastFrameRef.current);
      lastFrameRef.current = now;
      elapsedRef.current = (elapsedRef.current + delta) % totalLoopMs;
      setAnim(computeState(elapsedRef.current));
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [active, totalLoopMs]);

  const progressPct = Math.round(
    ((anim.completedCount +
      (anim.stepIndex < STEPS.length && anim.completedCount === anim.stepIndex
        ? anim.ringProgress
        : 0)) /
      STEPS.length) *
      100
  );

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl bg-[#dbe5f7]"
      role="tabpanel"
      aria-label="How Castiel works"
    >
      {!imgFailed ? (
        <Image
          quality={100}
          src={HERO_HILLS_IMAGE}
          alt="Rolling lush green hills dotted with pink, red, and purple wildflowers beneath a pale blue sky"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <div className="h-full w-full bg-[#dbe5f7]" />
      )}

      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-[448px] rounded-2xl border border-white/90 bg-white/96 p-6 shadow-[0_24px_60px_-16px_rgba(15,22,32,0.22)] backdrop-blur-md sm:p-7">
          <div>
            <h2 className="font-display text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
              How Castiel works
            </h2>
            <p className="mt-1 text-[13px] leading-snug text-[#4a5462]">
              Four simple steps from request to spotless
            </p>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#edf0f5]"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPct}
              aria-label="Booking progress"
            >
              <div
                className="h-full rounded-full bg-[#2c46d1]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="w-9 text-right tabular-nums text-[12px] font-medium text-[#4a5462]">
              {progressPct}%
            </span>
          </div>

          <ol className="mt-5">
            {STEPS.map((step, index) => {
              const isCompleted = index < anim.completedCount;
              const isCurrent = index === anim.stepIndex && !isCompleted;
              const isPending = !isCompleted && !isCurrent;
              const strokeOffset = isCurrent
                ? RING_CIRCUMFERENCE * (1 - anim.ringProgress)
                : isCompleted
                ? 0
                : RING_CIRCUMFERENCE;
              const connectorFill =
                index < anim.stepIndex ? 1 : index === anim.stepIndex ? anim.connectorProgress : 0;

              return (
                <li key={step.number} className="relative flex items-start gap-3.5">
                  <div className="relative flex flex-col items-center">
                    <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                      <svg
                        viewBox="0 0 32 32"
                        className="absolute inset-0 h-8 w-8 -rotate-90"
                        aria-hidden="true"
                      >
                        <circle
                          cx="16"
                          cy="16"
                          r={RING_RADIUS}
                          fill={isCompleted ? "#2c46d1" : "#ffffff"}
                          stroke="#dce1ea"
                          strokeWidth="2"
                          className="transition-[fill] duration-200"
                        />
                        {(isCurrent || isCompleted) && (
                          <circle
                            cx="16"
                            cy="16"
                            r={RING_RADIUS}
                            fill="none"
                            stroke="#2c46d1"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeDasharray={RING_CIRCUMFERENCE}
                            strokeDashoffset={strokeOffset}
                          />
                        )}
                      </svg>
                      {isCompleted ? (
                        <Check className="relative z-10 h-3.5 w-3.5 stroke-[2.75] text-white" />
                      ) : (
                        <span
                          className={`relative z-10 tabular-nums text-[12px] font-semibold ${
                            isCurrent ? "text-[#0f1620]" : "text-[#646e7d]"
                          }`}
                        >
                          {step.number}
                        </span>
                      )}
                    </div>
                    {index < STEPS.length - 1 && (
                      <div className="relative my-1 h-7 w-[2px] overflow-hidden rounded-full bg-[#e3e7ee]">
                        <div
                          className="absolute inset-x-0 top-0 origin-top rounded-full bg-[#2c46d1]"
                          style={{ height: "100%", transform: `scaleY(${connectorFill})` }}
                        />
                      </div>
                    )}
                  </div>

                  <div
                    className={`flex-1 pb-4 text-left transition-opacity duration-200 ${
                      index === STEPS.length - 1 ? "pb-0" : ""
                    } ${isPending ? "opacity-60" : "opacity-100"}`}
                  >
                    <p
                      className={`text-[14px] font-semibold leading-snug ${
                        isCurrent || isCompleted ? "text-[#0f1620]" : "text-[#4a5462]"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-[#4a5462]">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
