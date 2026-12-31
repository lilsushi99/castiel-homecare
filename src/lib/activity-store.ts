"use client";

import { useSyncExternalStore } from "react";
import { siteSettings } from "./settings";
export type ActivityType =
  "requested" | "matched" | "confirmed" | "paid" | "arrived";
export type PublicActivity = {
  id: string;
  type: ActivityType;
  firstName: string;
  area: string;
  sample: boolean;
};
let activities: PublicActivity[] = [];
const empty: PublicActivity[] = [];
const listeners = new Set<() => void>();
const samples: PublicActivity[] = [
  {
    id: "sample-1",
    type: "requested",
    firstName: "Amaka",
    area: "Ikeja",
    sample: true,
  },
  {
    id: "sample-2",
    type: "matched",
    firstName: "Tunde",
    area: "Yaba",
    sample: true,
  },
  {
    id: "sample-3",
    type: "confirmed",
    firstName: "Bola",
    area: "Lekki",
    sample: true,
  },
  {
    id: "sample-4",
    type: "paid",
    firstName: "Ada",
    area: "Ogudu",
    sample: true,
  },
  {
    id: "sample-5",
    type: "arrived",
    firstName: "Kemi",
    area: "Surulere",
    sample: true,
  },
];
/** Explicit opt-in only. No address, phone, surname, booking ID or notes enter this store.
 * In-memory only: a future backend must verify consent and coarse area on ingestion.
 */
export function publishActivity(input: {
  type: ActivityType;
  firstName?: string;
  area?: string;
  consent: boolean;
  simulated?: boolean;
}) {
  if (!input.consent || input.simulated || !input.firstName || !input.area)
    return false;
  const firstName = input.firstName.trim();
  const area = input.area.trim();
  const allowedAreas = [
    "Ikeja",
    "Yaba",
    "Surulere",
    "Lekki",
    "Gbagada",
    "Ogudu",
  ];
  if (!allowedAreas.includes(area)) return false;
  if (
    !/^[\p{L}'’-]{1,30}$/u.test(firstName) ||
    !/^[\p{L} -]{2,40}$/u.test(area)
  )
    return false;
  activities = [
    {
      id: crypto.randomUUID(),
      type: input.type,
      firstName,
      area,
      sample: false,
    },
    ...activities,
  ].slice(0, 20);
  listeners.forEach((listener) => listener());
  return true;
}
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
const snapshot = () => activities;
export function useActivities() {
  const real = useSyncExternalStore(subscribe, snapshot, () => empty);
  return real.length
    ? real
    : process.env.NODE_ENV !== "production" && siteSettings.sampleActivities
      ? samples
      : empty;
}
/** Read-only snapshot for consent-aware integrations and functional tests. */
export const activitySnapshot = (): readonly PublicActivity[] => activities;
