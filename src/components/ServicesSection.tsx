"use client";

import { useEffect, useState } from "react";
import { Check, KeyRound, Calendar } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

export type ServiceKey = "standard" | "recurring" | "deep" | "move";

interface ServiceCardConfig {
  key: ServiceKey;
  title: string;
  description: string;
}

const SERVICES: ServiceCardConfig[] = [
  {
    key: "recurring",
    title: "Recurring home cleaning",
    description: "A cleaner visits weekly or as often as you choose.",
  },
  {
    key: "standard",
    title: "One-time cleaning",
    description: "One visit when you need a reset.",
  },
  {
    key: "deep",
    title: "Deep cleaning",
    description: "The corners, grease and build-up that regular cleaning misses.",
  },
  {
    key: "move",
    title: "Move-in or move-out cleaning",
    description: "Leave the old place spotless or walk into a fresh one.",
  },
];

function RecurringVisual() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const cells = Array.from({ length: 21 }, (_, i) => i + 1);
  const visits = new Set([2, 5, 9, 12, 16, 19]);

  return (
    <div className="mx-auto w-full max-w-[360px] rounded-2xl border border-[#dfe4ec] bg-white p-5 shadow-[0_18px_36px_-20px_rgba(15,22,32,0.22)]">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-semibold text-[#0f1620]">Weekly schedule</span>
        <span className="rounded-md bg-[#eef3ff] px-2.5 py-1 text-[12px] font-medium text-[#2c46d1]">
          Repeats Tue &amp; Fri
        </span>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-2 text-center text-[11px] font-medium text-[#646e7d]">
        {days.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-2">
        {cells.map((day) => {
          const isVisit = visits.has(day);
          return (
            <div
              key={day}
              className={`flex h-10 items-center justify-center rounded-lg tabular-nums text-[12.5px] font-medium ${
                isVisit
                  ? "bg-[#2c46d1] text-white shadow-[0_4px_10px_-3px_rgba(44,70,209,0.45)]"
                  : "bg-[#f4f6fa] text-[#4a5462]"
              }`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OneTimeVisual() {
  return (
    <div className="mx-auto w-full max-w-[348px] space-y-3">
      <div className="flex items-center justify-between rounded-2xl border border-[#dfe4ec] bg-white px-5 py-4 shadow-[0_18px_36px_-20px_rgba(15,22,32,0.2)]">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef3ff] text-[#2c46d1]">
            <Calendar className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[11.5px] font-medium text-[#646e7d]">Selected date</p>
            <p className="tabular-nums text-[16px] font-semibold text-[#0f1620]">
              Sat, 10:00 AM
            </p>
          </div>
        </div>
        <span className="rounded-md bg-[#f4f6fa] px-2.5 py-1 text-[12px] font-medium text-[#4a5462]">
          One-off
        </span>
      </div>

      <div className="rounded-2xl border border-[#dfe4ec] bg-white px-5 py-4 shadow-[0_12px_28px_-18px_rgba(15,22,32,0.16)]">
        <div className="flex items-center justify-between text-[13px]">
          <span className="text-[#4a5462]">Home size</span>
          <span className="font-semibold text-[#0f1620]">2-bedroom flat</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[13px]">
          <span className="text-[#4a5462]">Arrival window</span>
          <span className="tabular-nums font-semibold text-[#0f1620]">10:00 – 10:30 AM</span>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-[#d5defc] bg-white px-5 py-3.5 shadow-[0_12px_28px_-18px_rgba(44,70,209,0.28)]">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2c46d1] text-white">
            <Check className="h-4 w-4 stroke-[2.75]" />
          </span>
          <span className="text-[14px] font-semibold text-[#0f1620]">
            Visit confirmed
          </span>
        </div>
        <span className="text-[12.5px] font-medium text-[#2c46d1]">Ready</span>
      </div>
    </div>
  );
}

const DEEP_TASKS = [
  "Kitchen hood & tiles",
  "Bathroom grout & fittings",
  "Baseboards & corners",
  "Interior windows",
  "Cabinet fronts & handles",
];

function DeepCleanVisual() {
  const [checkedCount, setCheckedCount] = useState(3);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setCheckedCount(DEEP_TASKS.length);
      return;
    }
    const timer = window.setInterval(() => {
      setCheckedCount((prev) => (prev >= DEEP_TASKS.length ? 0 : prev + 1));
    }, 1050);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto w-full max-w-[348px] rounded-2xl border border-[#dfe4ec] bg-white p-5 shadow-[0_18px_36px_-20px_rgba(15,22,32,0.22)]">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-semibold text-[#0f1620]">Room checklist</span>
        <span className="tabular-nums font-medium text-[#2c46d1]">
          {checkedCount} / {DEEP_TASKS.length}
        </span>
      </div>
      <ul className="mt-3.5 space-y-2.5">
        {DEEP_TASKS.map((task, idx) => {
          const done = idx < checkedCount;
          return (
            <li
              key={task}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-colors duration-200 ${
                done ? "bg-[#f4f7ff] text-[#0f1620]" : "bg-[#f7f8fa] text-[#646e7d]"
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 ${
                  done
                    ? "border-[#2c46d1] bg-[#2c46d1] text-white"
                    : "border-[#cfd6e2] bg-white"
                }`}
              >
                {done && <Check className="h-3.5 w-3.5 stroke-[2.75]" />}
              </span>
              <span className={done ? "font-medium" : ""}>{task}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const MOVE_TASKS = [
  "Kitchen cupboards",
  "Bathroom",
  "Floors and windows",
];

function MoveVisual() {
  const [mode, setMode] = useState<"out" | "in">("out");
  const [checkedCount, setCheckedCount] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setMode("in");
      setCheckedCount(MOVE_TASKS.length);
      return;
    }

    let step = 0;
    const timer = window.setInterval(() => {
      step = (step + 1) % 8;
      if (step < 4) {
        setMode("out");
        setCheckedCount(step);
      } else {
        setMode("in");
        setCheckedCount(step - 4);
      }
    }, 950);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto w-full max-w-[348px] rounded-2xl border border-[#dfe4ec] bg-white p-5 shadow-[0_18px_36px_-20px_rgba(15,22,32,0.22)]">
      {/* Two-option switch switching automatically between Moving out and Moving in */}
      <div className="grid grid-cols-2 gap-1 rounded-[10px] bg-[#f1f3f7] p-1">
        <div
          className={`flex h-9 items-center justify-center rounded-[7px] text-[12.5px] font-medium transition-all duration-200 ${
            mode === "out"
              ? "bg-white text-[#0f1620] shadow-[0_1px_3px_rgba(15,22,32,0.12)]"
              : "text-[#646e7d]"
          }`}
        >
          Moving out
        </div>
        <div
          className={`flex h-9 items-center justify-center rounded-[7px] text-[12.5px] font-medium transition-all duration-200 ${
            mode === "in"
              ? "bg-white text-[#0f1620] shadow-[0_1px_3px_rgba(15,22,32,0.12)]"
              : "text-[#646e7d]"
          }`}
        >
          Moving in
        </div>
      </div>

      {/* Large date tile with key icon and Key handover */}
      <div className="mt-3.5 flex items-center justify-between rounded-xl border border-[#e3e7ee] bg-[#f7f8fa] px-4 py-3.5">
        <div>
          <p className="font-display tabular-nums text-[22px] font-semibold leading-none tracking-[-0.02em] text-[#0f1620]">
            Fri 15 Jan
          </p>
          <p className="mt-1.5 text-[12.5px] font-medium text-[#4a5462]">
            Key handover
          </p>
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef3ff] text-[#2c46d1]">
          <KeyRound className="h-5 w-5" />
        </span>
      </div>

      {/* Three rows ticking off one by one */}
      <ul className="mt-3.5 space-y-2">
        {MOVE_TASKS.map((task, idx) => {
          const done = idx < checkedCount;
          return (
            <li
              key={task}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-colors duration-200 ${
                done ? "bg-[#f4f7ff] text-[#0f1620]" : "bg-[#f7f8fa] text-[#646e7d]"
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 ${
                  done
                    ? "border-[#2c46d1] bg-[#2c46d1] text-white"
                    : "border-[#cfd6e2] bg-white"
                }`}
              >
                {done && <Check className="h-3.5 w-3.5 stroke-[2.75]" />}
              </span>
              <span className={done ? "font-medium" : ""}>{task}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ServicesSection() {
  const renderVisual = (key: ServiceKey) => {
    switch (key) {
      case "recurring":
        return <RecurringVisual />;
      case "standard":
        return <OneTimeVisual />;
      case "deep":
        return <DeepCleanVisual />;
      case "move":
        return <MoveVisual />;
    }
  };

  return (
    <section
      id="services"
      className="bg-[#eef0f3] py-20 sm:py-24 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeader
          id="services-heading"
          tone="dark"
          heading="Our cleaning services"
          supportingText="Choose a regular visit, a one-off clean or help with a move. Pick what your home needs."
        />

        {/* 2 x 2 grid with nearly square desktop cards (~578px wide x 520px tall), no Book this clean buttons */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.key}
              className="flex flex-col rounded-[26px] border border-white bg-white p-2.5 shadow-[0_14px_38px_-20px_rgba(15,22,32,0.16)] lg:h-[520px]"
            >
              <div className="service-grid-wash relative flex flex-1 items-center justify-center overflow-hidden rounded-[18px] px-5 py-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/75 to-transparent"
                />
                <div className="relative z-10 w-full">{renderVisual(service.key)}</div>
              </div>

              <div className="px-4 pt-5 pb-4">
                <h3 className="font-display text-[21px] font-semibold leading-snug tracking-[-0.02em] text-[#0f1620]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4a5462]">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
