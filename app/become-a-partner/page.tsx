import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/src/components/Navbar";
import { FooterSection } from "@/src/components/FooterSection";
import { BookCall } from "@/src/components/BookCall";
import { FounderPortrait } from "@/src/components/FounderPortrait";
import { founders } from "@/src/lib/company";
export const metadata: Metadata = {
  title: "Become a partner — Invest in Castiel",
  description:
    "For angel and venture investors interested in building dependable home care with Castiel. Speak to the founding team.",
  alternates: { canonical: "/become-a-partner" },
};
export default function PartnerPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="partner-page page-width">
        <section className="partner-hero" aria-labelledby="partner-heading">
          <h1 id="partner-heading">
            Help us build
            <br />
            home care{" "}
            <span className="partner-arrow" aria-hidden="true">
              <ArrowUpRight />
            </span>
            <br />
            <span className="partner-heading-muted">people can depend on</span>
          </h1>
          <p>
            For angel and venture investors who want to help build thoughtful
            infrastructure for the homes we live in and the people who care for
            them.
          </p>
          <BookCall />
        </section>
        <section
          className="partner-story"
          aria-label="Why we are building Castiel"
        >
          <article className="partner-dark-card">
            <div>
              <h2>
                Care for home.
                <br />
                <span>Built on trust.</span>
              </h2>
              <p>
                Finding help at home should not mean starting from scratch every
                time. We are building Castiel to bring requests, cleaner
                verification and clear communication into one considered
                experience.
              </p>
            </div>
            <div>
              <p>
                We want dependable home care to work better for customers and
                create a clearer path to work for cleaners.
              </p>
              <p className="partner-stage-note">
                The website currently demonstrates the journey. Live operations,
                business model and investment terms: [CONFIRM].
              </p>
            </div>
          </article>
          <article className="partner-founder-card">
            <FounderPortrait
              name={founders[0].name}
              photo={founders[0].photo}
            />
            <div className="partner-founder-name">
              <strong>Dominion Castiel</strong>
              <span>Co-founder</span>
            </div>
            <div className="partner-fact-grid">
              <div>
                <strong>Our focus</strong>
                <p>Dependable home care.</p>
              </div>
              <div>
                <strong>Company stage</strong>
                <p>[CONFIRM]</p>
              </div>
            </div>
          </article>
        </section>
        <section
          className="partner-opportunity"
          aria-labelledby="partner-opportunity-heading"
        >
          <div className="partner-opportunity-heading">
            <h2 id="partner-opportunity-heading">
              A foundation worth
              <br />
              building carefully.
            </h2>
            <p>
              An early conversation about the problem, our approach and the work
              ahead. No promises of returns.
            </p>
          </div>
          <div className="partner-opportunity-grid">
            <article>
              <h3>The problem</h3>
              <p>
                Arranging home cleaning can mean fragmented searches, uncertain
                availability and repeated conversations about the same details.
              </p>
              <p>Market research and supporting evidence: [CONFIRM].</p>
            </article>
            <article>
              <h3>What we are building</h3>
              <p>
                A clear path from a customer’s request to cleaner verification,
                a confirmed visit and follow-up support.
              </p>
              <p>Live product roadmap and operating model: [CONFIRM].</p>
            </article>
            <article>
              <h3>Where investment goes</h3>
              <p>
                We would like to discuss product development, responsible
                verification, cleaner onboarding and customer support.
              </p>
              <p>Fundraising amount, allocation and terms: [CONFIRM].</p>
            </article>
          </div>
          <div className="partner-final-call">
            <p>Let’s talk about what dependable home care could become.</p>
            <BookCall />
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
