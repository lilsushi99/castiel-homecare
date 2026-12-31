"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ClipboardList,
  UserRoundCheck,
  CalendarCheck,
  BellRing,
  LockKeyhole,
  Pause,
  Play,
} from "lucide-react";
import { useActivities, type ActivityType } from "../lib/activity-store";
import { useReducedMotion } from "../hooks/useReducedMotion";
const types = {
  requested: { title: "New request", Icon: ClipboardList },
  matched: { title: "Cleaner matched", Icon: UserRoundCheck },
  confirmed: { title: "Booking confirmed", Icon: CalendarCheck },
  arrived: { title: "Cleaner arrived", Icon: BellRing },
};
export function RecentBookingsPanel({ active }: { active: boolean }) {
  const activities = useActivities();
  const feed = activities.filter((item) => item.type !== "paid");
  const [arrival, setArrival] = useState(0);
  const [paused, setPaused] = useState(false);
  const quiet = useReducedMotion();
  const identity = feed.map((item) => item.id).join(",");
  useEffect(() => {
    setArrival(0);
  }, [active, identity]);
  useEffect(() => {
    if (!active || quiet || paused || feed.length < 2) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const sync = () => {
      clearInterval(timer);
      if (!document.hidden)
        timer = setInterval(() => setArrival((i) => i + 1), 2500);
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [active, quiet, paused, feed.length]);
  const count = Math.min(3, feed.length, arrival + 1);
  const visible = Array.from({ length: count }, (_, n) => {
    const sequence = arrival - count + 1 + n;
    return {
      item: feed[sequence % feed.length],
      key: `${feed[sequence % feed.length].id}-${sequence}`,
    };
  });
  return (
    <div className="activity-scene">
      <div className="activity-phone-scene">
        <Image
          src="/images/editorial/phone-grass.jpg"
          alt="A phone lying flat in real green grass"
          fill
          sizes="(max-width: 768px) 100vw, 1180px"
          className="activity-photo"
        />
        <div className="castiel-lockscreen" aria-hidden="true">
          <LockKeyhole size={15} />
          <strong>09:41</strong>
          <span>Castiel</span>
          <small>A little time for you.</small>
        </div>
      </div>
      <div
        className="activity-notifications"
        role="region"
        aria-label="Recent activities"
        aria-live="off"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map(({ item, key }) => {
            const { Icon, title } =
              types[item.type as Exclude<ActivityType, "paid">];
            return (
              <motion.div
                className="activity-toast"
                key={key}
                layout="position"
                initial={quiet ? false : { opacity: 0, y: 12 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    opacity: {
                      duration: quiet ? 0 : 0.24,
                      delay: quiet || arrival < 3 ? 0 : 0.18,
                    },
                  },
                }}
                exit={{
                  opacity: 0,
                  y: -12,
                  transition: {
                    opacity: { duration: quiet ? 0 : 0.16, delay: 0 },
                  },
                }}
                transition={
                  quiet
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 220, damping: 32, bounce: 0 }
                }
              >
                <span className="activity-icon">
                  <Icon size={21} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <p>
                    {item.firstName} in {item.area}
                  </p>
                </div>
                <span className="activity-time">
                  {item.sample ? "Sample" : "New"}
                </span>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {!visible.length && (
          <div className="activity-toast activity-empty">
            <span className="activity-icon">
              <BellRing size={21} />
            </span>
            <div>
              <strong>A little quieter here, for now.</strong>
              <p>Only consented activity appears here.</p>
            </div>
          </div>
        )}
      </div>
      {feed.some((item) => item.sample) && (
        <span className="scene-caption">
          Illustrative activity. Not live bookings.
        </span>
      )}
      {!quiet && feed.length > 1 && (
        <button
          className="activity-pause"
          type="button"
          aria-label={paused ? "Resume activity" : "Pause activity"}
          onClick={() => setPaused((v) => !v)}
        >
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      )}
    </div>
  );
}
