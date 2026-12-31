import { bookingConfig } from "./booking-config";
import { isValidPhoneNumber } from "libphonenumber-js/min";

export const SERVICES = [
  "Recurring home cleaning",
  "One-time cleaning",
  "Deep cleaning",
  "Move-in or move-out cleaning",
] as const;
export const HOME_TYPES = ["Flat", "Bungalow", "Duplex"];
export const BEDROOMS = ["1", "2", "3", "4 or more"];
export const FREQUENCIES = ["Weekly", "Every two weeks", "Monthly"];
export const TIMES = [
  "Morning (8am–12pm)",
  "Afternoon (12pm–4pm)",
  "Evening (4pm–7pm)",
];
export const CHANNELS = ["WhatsApp", "Phone call"];
export type AnswerKey =
  | "address"
  | "home"
  | "bedrooms"
  | "service"
  | "frequency"
  | "date"
  | "channel"
  | "phone";
export type Answers = Partial<Record<AnswerKey, string>> & { time?: string };
export const QUESTIONS: Record<AnswerKey, string> = {
  address: "Where is your apartment?",
  home: "What type of home is it?",
  bedrooms: "How many bedrooms?",
  service: "What kind of cleaning?",
  frequency: "How often?",
  date: "When should we come?",
  channel: "How should we reach you?",
  phone: "What is your phone number?",
};
export const CHOICES: Partial<Record<AnswerKey, readonly string[]>> = {
  home: HOME_TYPES,
  bedrooms: BEDROOMS,
  service: SERVICES,
  frequency: FREQUENCIES,
  channel: CHANNELS,
};
export const PREMATCH_STEPS: AnswerKey[] = [
  "address",
  "home",
  "bedrooms",
  "service",
  "phone",
];
export function stepsFor(
  answers: Answers,
  stage: "pre" | "post" | "all" = "pre",
): AnswerKey[] {
  const after: AnswerKey[] = [
    ...(answers.service === SERVICES[0] ? ["frequency" as const] : []),
    "date",
    "channel",
  ];
  return stage === "all"
    ? [...PREMATCH_STEPS, ...after]
    : stage === "post"
      ? after
      : PREMATCH_STEPS;
}
export function todayISO() {
  const date = new Date();
  // The booking service operates in Nigeria; dates are calendar dates, not UTC instants.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
export function validateAnswer(
  key: AnswerKey,
  value: string,
  time?: string,
): string | null {
  if (key === "address")
    return value.trim().length < 8 || value.trim().split(/\s+/).length < 2
      ? "Enter your street and area, for example 12 Allen Avenue, Ikeja."
      : null;
  if (key === "phone")
    return isValidPhoneNumber(value, "NG")
      ? null
      : "Enter a valid Nigerian number or an international number with its country code.";
  if (key === "date") {
    const parsed = new Date(`${value}T12:00:00Z`);
    return !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      Number.isNaN(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== value ||
      value < todayISO() ||
      !TIMES.includes(time ?? "")
      ? "Choose today or a future date and a time of day."
      : null;
  }
  return CHOICES[key]?.includes(value)
    ? null
    : "Choose one of the available replies.";
}
export function firstMissing(
  answers: Answers,
  stage: "pre" | "post" | "all" = "pre",
) {
  return stepsFor(answers, stage).find(
    (key) => !answers[key] || validateAnswer(key, answers[key]!, answers.time),
  );
}
export function displayAnswer(key: AnswerKey, answers: Answers) {
  if (!answers[key]) return "";
  if (key === "date")
    return `${new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${answers.date}T12:00:00`))}, ${answers.time?.split(" (")[0] ?? ""}`;
  return answers[key]!;
}

const STORAGE_KEY = "castiel.booking.v1";
const MAX_AGE = 24 * 60 * 60 * 1000;
export function readDraft(): Answers {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (
      !saved ||
      typeof saved.savedAt !== "number" ||
      Date.now() - saved.savedAt > MAX_AGE ||
      typeof saved.answers !== "object" ||
      !saved.answers
    ) {
      localStorage.removeItem(STORAGE_KEY);
      return {};
    }
    const clean: Answers = {};
    if (TIMES.includes(saved.answers.time)) clean.time = saved.answers.time;
    for (const key of stepsFor(saved.answers, "all")) {
      const value = saved.answers[key];
      if (
        typeof value === "string" &&
        value.length <= 240 &&
        !validateAnswer(key, value, clean.time)
      )
        clean[key] = value;
    }
    if (!clean.date) delete clean.time;
    return clean;
  } catch {
    return {};
  }
}
export function saveDraft(answers: Answers): boolean {
  try {
    if (!Object.keys(answers).length) localStorage.removeItem(STORAGE_KEY);
    else
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ savedAt: Date.now(), answers }),
      );
    return true;
  } catch {
    return false;
  }
}

export type MatchStage =
  "Reviewing your request" | "Looking for a cleaner" | "Pairing";
export const MATCH_STAGES: MatchStage[] = [
  "Reviewing your request",
  "Looking for a cleaner",
  "Pairing",
];
export type MatchResult = { status: "preview"; simulated: true };

/** Explicit simulation in every environment. Replace with a real assignment API
 * only after backend and consent review. No request is transmitted here.
 */
export async function requestMatch(
  answers: Answers,
  options: {
    signal: AbortSignal;
    onStage: (stage: MatchStage) => void;
  },
): Promise<MatchResult> {
  if (firstMissing(answers))
    throw new Error("Complete your request before looking for a cleaner.");
  for (const stage of MATCH_STAGES) {
    if (options.signal.aborted)
      throw new DOMException("Cancelled", "AbortError");
    options.onStage(stage);
    await new Promise<void>((resolve, reject) => {
      const abort = () => {
        clearTimeout(timer);
        reject(new DOMException("Cancelled", "AbortError"));
      };
      const timer = setTimeout(() => {
        options.signal.removeEventListener("abort", abort);
        resolve();
      }, bookingConfig.stageMilliseconds);
      options.signal.addEventListener("abort", abort, { once: true });
    });
  }
  return { status: "preview", simulated: true };
}
