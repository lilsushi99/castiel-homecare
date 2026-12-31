"use client";
import {
  UserRound,
  ShieldCheck,
  MapPin,
  Check,
  CreditCard,
  ArrowRight,
} from "lucide-react";
import { Gradient } from "./booking/NextSteps";
import { useReducedMotion } from "../hooks/useReducedMotion";
const items = [
  {
    title: "Create an account",
    text: "Tell us about your experience and where you would like to work.",
    colors: ["#e9edff", "#bdc9fc", "#858ee9", "#dce9ff"],
    Icon: UserRound,
  },
  {
    title: "We verify your profile",
    text: "Your NIN is checked in a separate, secure verification step. Never in this application form.",
    colors: ["#f3f8ed", "#d9eabf", "#94ba8a", "#d7ebce"],
    Icon: ShieldCheck,
  },
  {
    title: "Get matched with jobs",
    text: "Choose your working days. We look for cleaning jobs near you.",
    colors: ["#fff0f7", "#f1c9df", "#d6a0c2", "#f5ddeb"],
    Icon: MapPin,
  },
  {
    title: "Get paid for your work",
    text: "Complete the clean and get paid. Payment schedule and terms: [CONFIRM].",
    colors: ["#f6f0ff", "#d7c5ef", "#ad9adb", "#e4dcf4"],
    Icon: CreditCard,
  },
];
export function CleanerSteps() {
  const quiet = useReducedMotion();
  return (
    <div className={`cleaner-steps ${quiet ? "is-quiet" : ""}`}>
      {items.map(({ title, text, colors, Icon }, i) => (
        <article key={title}>
          <div
            className={`cleaner-step-art cleaner-step-${i}`}
            aria-hidden="true"
          >
            <Gradient colors={colors} quiet={quiet} />
            <div className="cleaner-step-ui">
              <span className="step-ui-icon">
                <Icon size={25} strokeWidth={1.5} />
              </span>
              <strong>
                {
                  [
                    "Your profile",
                    "Identity verification",
                    "A job nearby",
                    "Work completed",
                  ][i]
                }
              </strong>
              <div className="ui-faux-line" />
              <div className="ui-faux-line short" />
              {i === 0 ? (
                <span className="step-ui-action">
                  Create account <ArrowRight size={14} />
                </span>
              ) : i === 1 ? (
                <span className="step-ui-action">
                  <ShieldCheck size={14} /> Secure NIN check
                </span>
              ) : i === 2 ? (
                <span className="step-ui-action">
                  <MapPin size={14} /> Your area
                </span>
              ) : (
                <span className="step-ui-action">
                  <Check size={14} /> Payment pending
                </span>
              )}
            </div>
          </div>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
