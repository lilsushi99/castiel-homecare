"use client";

import HERO_GARDEN_IMAGE from "@/public/images/castiel_activity_garden_1798679347650.jpg";
import Image from "next/image";
import { useEffect, useState } from "react";
import { CalendarCheck, UserCheck, Brush } from "lucide-react";

// Before launch: these notifications must come from real bookings and activities,
// shown only with customer consent. If there are no consented activities yet, hide this tab.
type ActivityKind = "booking" | "matched" | "completed";

interface ActivityItem {
  id: number;
  kind: ActivityKind;
  title: string;
  detail: string;
  time: string;
}

const ACTIVITIES: ActivityItem[] = [
  {
    id: 1,
    kind: "booking",
    title: "New booking",
    detail: "Amaka booked a 2-bedroom clean in Ikeja.",
    time: "Just now",
  },
  {
    id: 2,
    kind: "matched",
    title: "Cleaner matched",
    detail: "Sarah was matched to a flat in Yaba.",
    time: "2m ago",
  },
  {
    id: 3,
    kind: "completed",
    title: "Cleaning completed",
    detail: "James finished a deep clean in Lekki.",
    time: "8m ago",
  },
  {
    id: 4,
    kind: "booking",
    title: "New booking",
    detail: "Tunde scheduled a move-in clean in Surulere.",
    time: "14m ago",
  },
  {
    id: 5,
    kind: "matched",
    title: "Cleaner matched",
    detail: "Mary was matched to a studio in Ikeja.",
    time: "19m ago",
  },
  {
    id: 6,
    kind: "completed",
    title: "Cleaning completed",
    detail: "Matthew wrapped up a home clean in Surulere.",
    time: "26m ago",
  },
];

const ACTIVITY_META: Record<
  ActivityKind,
  { Icon: typeof CalendarCheck; bg: string; fg: string }
> = {
  booking: {
    Icon: CalendarCheck,
    bg: "bg-[#eef1ff]",
    fg: "text-[#5258f2]",
  },
  matched: {
    Icon: UserCheck,
    bg: "bg-[#e7f7ef]",
    fg: "text-[#15803d]",
  },
  completed: {
    Icon: Brush,
    bg: "bg-[#fff4e6]",
    fg: "text-[#b45309]",
  },
};

const SLOT_STYLES = [
  { opacity: 0.62, scale: 0.955, translateY: -6 },
  { opacity: 0.86, scale: 0.982, translateY: -3 },
  { opacity: 1, scale: 1, translateY: 0 },
];

export function RecentBookingsPanel({ active }: { active: boolean }) {
  const [headIndex, setHeadIndex] = useState(2);
  const [imgFailed, setImgFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!active || reducedMotion) return;
    const timer = window.setInterval(() => {
      setHeadIndex((prev) => (prev + 1) % ACTIVITIES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [active, reducedMotion]);

  const visible = [2, 1, 0].map((offset) => {
    const idx = (headIndex - offset + ACTIVITIES.length) % ACTIVITIES.length;
    return ACTIVITIES[idx];
  });

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl bg-[#dce6d5]"
      role="tabpanel"
      aria-label="Recent Castiel activities"
    >
      {!imgFailed ? (
        <Image
          quality={100}
          src={HERO_GARDEN_IMAGE}
          alt="Sunny illustrated vegetable garden with raised wooden beds, tomatoes, a gravel path, and a phone resting on a wooden tray"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-bottom"
        />
      ) : (
        <div className="h-full w-full bg-[#dce6d5]" />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0f1620]/10 via-transparent to-[#0f1620]/18" />

      {/* Translucent frosted notifications stacked above the phone in the foreground */}
      <div className="absolute inset-x-0 top-0 bottom-[26%] flex flex-col items-center justify-center px-4 sm:px-8">
        <div className="flex w-full max-w-[440px] flex-col gap-2.5 sm:gap-3">
          {visible.map((activity, slotIdx) => {
            const style = SLOT_STYLES[slotIdx];
            const isNewest = slotIdx === 2;
            const { Icon, bg, fg } = ACTIVITY_META[activity.kind];

            return (
              <div
                key={`${activity.id}-${slotIdx}`}
                className={`flex items-center gap-3.5 rounded-2xl border border-white/80 px-4 py-3 backdrop-blur-xl transition-[opacity,transform,box-shadow] duration-500 ease-out sm:px-4.5 sm:py-3.5 ${
                  isNewest
                    ? "bg-white/78 shadow-[0_18px_40px_-14px_rgba(15,22,32,0.28)]"
                    : "bg-white/64 shadow-[0_10px_24px_-12px_rgba(15,22,32,0.18)]"
                }`}
                style={{
                  opacity: style.opacity,
                  transform: `translateY(${style.translateY}px) scale(${style.scale})`,
                }}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/90 ${bg} ${fg}`}
                  aria-hidden="true"
                >
                  <Icon className="h-4.5 w-4.5 stroke-[2.2]" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[14px] font-semibold leading-snug text-[#0f1620]">
                      {activity.title}
                    </p>
                    <span className="shrink-0 tabular-nums text-[12px] font-medium text-[#3b4452]">
                      {isNewest ? "Just now" : activity.time}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[12.5px] leading-snug text-[#2f3845]">
                    {activity.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
