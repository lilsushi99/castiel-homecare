"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ClipboardList,
  UserRoundCheck,
  CalendarCheck,
  CreditCard,
  BellRing,
  LockKeyhole,
} from "lucide-react";
import { useActivities, type ActivityType } from "../lib/activity-store";
import { useReducedMotion } from "../hooks/useReducedMotion";
const types: Record<
  ActivityType,
  { title: string; Icon: typeof ClipboardList }
> = {
  requested: { title: "Cleaner requested", Icon: ClipboardList },
  matched: { title: "Cleaner matched", Icon: UserRoundCheck },
  confirmed: { title: "Booking confirmed", Icon: CalendarCheck },
  paid: { title: "Payment made", Icon: CreditCard },
  arrived: { title: "Cleaner arrived", Icon: BellRing },
};
export function RecentBookingsPanel({ active }: { active: boolean }) {
  const feed = useActivities();
  const [index, setIndex] = useState(0);
  const quiet = useReducedMotion();
  useEffect(() => {
    if (!active || quiet || feed.length < 2) return;
    const interval = setInterval(
      () => setIndex((i) => (i + 1) % feed.length),
      4500,
    );
    return () => clearInterval(interval);
  }, [active, quiet, feed.length]);
  const visible = feed.length
    ? Array.from(
        { length: Math.min(3, feed.length) },
        (_, n) => feed[(index + n) % feed.length],
      )
    : [];
  return (
    <div className="activity-scene">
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
      <div
        className="activity-notifications"
        role="region"
        aria-label="Recent activities"
      >
        {visible.length ? (
          visible.map((item, n) => {
            const { Icon, title } = types[item.type];
            return (
              <div
                className="activity-toast"
                key={item.id}
                style={{ animationDelay: `${n * 80}ms` }}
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
              </div>
            );
          })
        ) : (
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
    </div>
  );
}
