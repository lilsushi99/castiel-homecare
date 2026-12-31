"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

function RotatingPhoto({ photos, alt }: { photos: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const [split, setSplit] = useState(false);
  const quiet = useReducedMotion();
  useEffect(() => {
    if (quiet) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % photos.length);
      setSplit(false);
    }, 5000);
    return () => clearInterval(timer);
  }, [photos.length, quiet]);
  return (
    <span
      className={`inline-photo-flip ${split && !quiet ? "is-split" : ""}`}
      onMouseEnter={() => setSplit(true)}
    >
      <Image key={index} src={photos[index]} alt={alt} fill sizes="120px" />
      <span className="photo-half half-left" aria-hidden="true">
        <Image src={photos[index]} alt="" fill sizes="120px" />
      </span>
      <span className="photo-half half-right" aria-hidden="true">
        <Image src={photos[index]} alt="" fill sizes="120px" />
      </span>
    </span>
  );
}
export function AboutSection() {
  return (
    <section
      id="company"
      className="about-grid-bg about-section"
      aria-label="About Castiel"
    >
      <div className="page-width">
        <p className="about-paragraph">
          <span>Castiel connects busy people</span>{" "}
          <span
            className="avatar-moon"
            role="img"
            aria-label="Three original illustrated avatar heads"
          >
            {["mary", "james", "titi"].map((name) => (
              <Image
                key={name}
                src={`/images/avatars/${name}.png`}
                alt=""
                width={80}
                height={80}
              />
            ))}
          </span>{" "}
          <span className="about-muted">with cleaners they can count on,</span>{" "}
          so your weekends stay yours.{" "}
          <span className="about-muted">Tell us what needs doing</span>{" "}
          <RotatingPhoto
            photos={[
              "/images/editorial/home-1.jpg",
              "/images/editorial/home-2.jpg",
            ]}
            alt="A bright, sunlit home"
          />
          <span className="about-muted">, we find the right person,</span> and
          you come home to a fresh apartment{" "}
          <RotatingPhoto
            photos={[
              "/images/editorial/home-3.jpg",
              "/images/editorial/home-4.jpg",
            ]}
            alt="A freshly arranged living room"
          />
          .
        </p>
      </div>
    </section>
  );
}
