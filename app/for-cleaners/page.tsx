import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/src/components/Navbar";
import { FooterSection } from "@/src/components/FooterSection";
import { CleanerApplication } from "@/src/components/CleanerApplication";
import { CleanerSteps } from "@/src/components/CleanerSteps";
import { ExpectationsVideo } from "@/src/components/ExpectationsVideo";
import { PageSupport } from "@/src/components/PageSupport";
import { FaqSection } from "@/src/components/FaqSection";
import { SectionHeader } from "@/src/components/SectionHeader";
export const metadata: Metadata = {
  title: "Build your cleaning career — Castiel",
  description:
    "Apply to clean with Castiel. Choose your working days, find jobs near you and learn about our verification process.",
  alternates: { canonical: "/for-cleaners" },
};
const PhotoTile = ({
  photo,
  name,
  className = "",
}: {
  photo: string;
  name: string;
  className?: string;
}) => (
  <div className={`cleaner-hero-tile photo-tile ${className}`}>
    <Image
      src={`/images/editorial/${photo}.jpg`}
      alt={`${name}, illustrative stock portrait`}
      fill
      sizes="(max-width: 700px) 30vw, 210px"
    />
    <span className="cleaner-name-label">
      <strong>{name}</strong>
      <small>Cleaner</small>
    </span>
  </div>
);
export default function ForCleanersPage() {
  return (
    <>
      <Navbar />
      <main id="top">
        <section className="cleaner-hero page-width">
          <div className="cleaner-hero-copy">
            <h1>
              Build your cleaning career with Castiel<span>.</span>
            </h1>
            <p>
              Good work deserves a good opportunity. Find cleaning jobs close to
              you, on days that work for you.
            </p>
            <div className="cleaner-hero-cta">
              <a className="black-button" href="#apply">
                Apply to be a cleaner <ArrowUpRight size={18} />
              </a>
              <div
                className="cleaner-avatar-stack"
                role="img"
                aria-label="Illustrative cleaner portraits"
              >
                {["mary", "james", "titi"].map((name) => (
                  <Image
                    key={name}
                    src={`/images/editorial/${name}.jpg`}
                    alt=""
                    width={42}
                    height={42}
                  />
                ))}
              </div>
            </div>
            <p className="stock-disclosure">
              Stock portraits with illustrative names. Not current Castiel
              staff.
            </p>
          </div>
          <div className="cleaner-hero-mosaic">
            <div className="mosaic-column">
              <PhotoTile photo="mary" name="Mary" />
              <div className="cleaner-hero-tile text-tile tile-lilac">
                <span className="tile-dial" aria-hidden="true" />
                <h2>
                  Your days.
                  <br />
                  Your rhythm.
                </h2>
                <p>Choose your own working days.</p>
              </div>
            </div>
            <div className="mosaic-column">
              <div className="cleaner-hero-tile text-tile tile-mint">
                <span className="tile-ring" aria-hidden="true" />
                <h2>
                  Closer to
                  <br />
                  your next job.
                </h2>
                <p>Get matched with homes near you.</p>
              </div>
              <PhotoTile photo="james" name="James" />
            </div>
            <div className="mosaic-column">
              <PhotoTile photo="titi" name="Titi" />
              <div className="cleaner-hero-tile text-tile tile-peach">
                <span className="tile-arcs" aria-hidden="true" />
                <h2>
                  Not on
                  <br />
                  your own.
                </h2>
                <p>A team that verifies and supports its cleaners.</p>
              </div>
            </div>
          </div>
        </section>
        <section
          className="cleaner-how page-width"
          aria-labelledby="cleaner-how-heading"
        >
          <SectionHeader
            id="cleaner-how-heading"
            heading="From hello to your first clean."
            supportingText="A few clear steps to working with Castiel. We get to know you before matching you with a home."
          />
          <CleanerSteps />
        </section>
        <section
          className="expectations-section about-grid-bg"
          aria-labelledby="expectations-heading"
        >
          <div className="page-width expectations-copy">
            <div>
              <h2 id="expectations-heading">
                The little things
                <br />
                make the difference.
              </h2>
              <p>
                Show up on time, treat every home with care and finish what you
                start.
              </p>
            </div>
            <a className="white-button" href="#apply">
              Apply to be a cleaner <ArrowUpRight size={18} />
            </a>
          </div>
          <ExpectationsVideo />
        </section>
        <CleanerApplication />
        <FaqSection
          items={[
            {
              question: "Who can apply?",
              answer:
                "[CONFIRM] Eligibility, minimum age, experience and service-area requirements will be published before applications open.",
            },
            {
              question: "Do agencies qualify?",
              answer:
                "[CONFIRM] Agency eligibility, team checks and onboarding arrangements are awaiting confirmation.",
            },
            {
              question: "Why do you need my NIN?",
              answer:
                "Identity verification is intended to help establish who is entering a customer's home. This preview does not collect NIN. [CONFIRM] The lawful basis, verification provider, encrypted handling and retention policy must be approved before a separate verification step is launched.",
            },
            {
              question: "How are jobs matched?",
              answer:
                "[CONFIRM] Matching rules, location coverage and availability requirements are being finalised. The current site demonstrates a simulated match, not a live job offer.",
            },
            {
              question: "When and how do I get paid?",
              answer:
                "[CONFIRM] Payout timing, payment method, fees and dispute arrangements will be confirmed before live work begins.",
            },
            {
              question: "Do I need my own supplies?",
              answer:
                "[CONFIRM] Equipment, cleaning-product and protective-supply requirements will be shared before a job is accepted.",
            },
          ]}
        />
      </main>
      <FooterSection />
      <PageSupport />
    </>
  );
}
