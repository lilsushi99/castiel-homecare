"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, ImageIcon, MapPin, ArrowRight } from "lucide-react";
import { demoCleaners } from "../lib/cleaners";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { SectionHeader } from "./SectionHeader";

export function HowCastielWorksSection() {
  const [tick, setTick] = useState(0);
  const quiet = useReducedMotion();
  useEffect(() => {
    if (quiet) return;
    const timer = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [quiet]);
  const second = quiet ? 0 : tick % 16;
  const person = demoCleaners[Math.floor(tick / 16) % demoCleaners.length];
  const sent = second >= 5;
  const spinning = second >= 5 && second < 9;
  const matched = second >= 9;
  const fields = [
    ["Name", person.customer],
    ["Area", person.area],
    ["Home size", person.home],
    ["Date", person.date],
  ];
  return (
    <section
      className="home-how page-width"
      aria-labelledby="how-castiel-heading"
    >
      <SectionHeader
        id="how-castiel-heading"
        heading="A little help. A lot more day."
        supportingText="Tell us about your home. We find a cleaner nearby, so you can spend your time on something else."
      />
      <div
        data-motion={quiet ? "reduced" : "animated"}
        className="home-how-grid"
        role="group"
        aria-label="Illustrative booking sequence"
      >
        <article className="story-card">
          <div className="story-copy">
            <span className="corner-tag tag-blue" aria-hidden="true" />
            <h3>Make room for a clean home</h3>
            <p>A few details are all it takes to get started.</p>
          </div>
          <div className="story-visual story-blue">
            <div className="story-request" aria-hidden="true">
              <strong>Your next clean</strong>
              {fields.map(([label, value], i) => (
                <div className="story-field" key={label}>
                  <span>{label}</span>
                  <b>{second >= i + 1 ? value : " "}</b>
                </div>
              ))}
              <div className={`story-send ${sent ? "is-sent" : ""}`}>
                {sent ? (
                  <>
                    <Check size={15} /> Request sent
                  </>
                ) : (
                  <>
                    Send request <ArrowRight size={15} />
                  </>
                )}
              </div>
            </div>
          </div>
        </article>
        <article className="story-card">
          <div className="story-copy">
            <span className="corner-tag tag-pink" aria-hidden="true" />
            <h3>Get matched with a cleaner</h3>
            <p>Someone close to you, ready to lend a hand.</p>
          </div>
          <div className="story-visual story-pink">
            <div
              className={`cleaner-slot ${spinning ? "is-spinning" : ""}`}
              role="img"
              aria-label={
                matched
                  ? `Example: ${person.name} in ${person.area}`
                  : spinning
                    ? "Illustration: looking for a cleaner"
                    : "Empty cleaner profile"
              }
            >
              <div className="slot-portrait">
                {matched ? (
                  <Image
                    src={person.photo}
                    width={84}
                    height={84}
                    alt={`${person.name}, illustrative cleaner profile`}
                  />
                ) : (
                  <ImageIcon size={38} strokeWidth={1} />
                )}
              </div>
              <strong className={matched ? "" : "slot-placeholder"}>
                {matched ? person.name : "Cleaner name"}
              </strong>
              <span className={matched ? "" : "slot-placeholder"}>
                <MapPin size={13} />
                {matched ? person.area : "Location"}
              </span>
              <small>
                {matched
                  ? "Preview match"
                  : spinning
                    ? "Finding a fit…"
                    : "Waiting for your request"}
              </small>
            </div>
          </div>
        </article>
        <article className="story-card">
          <div className="story-copy">
            <span className="corner-tag tag-green" aria-hidden="true" />
            <h3>Your time is yours again</h3>
            <p>Come home to a fresh space. Get on with your day.</p>
          </div>
          <div className="story-visual story-photo">
            <Image
              src="/images/editorial/home-4.jpg"
              alt="A bright, tidy living room"
              fill
              sizes="(max-width: 800px) 100vw, 370px"
            />
            {matched && (
              <div className="story-complete">
                <Check size={16} /> A little less on your list.
              </div>
            )}
          </div>
        </article>
      </div>
      <p className="illustration-note">
        Illustration only. Names and stock portraits do not represent assigned
        cleaners.
      </p>
    </section>
  );
}
