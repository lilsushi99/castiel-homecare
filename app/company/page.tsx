import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/src/components/Navbar";
import { FooterSection } from "@/src/components/FooterSection";
import { PageSupport } from "@/src/components/PageSupport";
import { LocalVideo } from "@/src/components/LocalVideo";
import { BookCall } from "@/src/components/BookCall";
import { FounderPortrait } from "@/src/components/FounderPortrait";
import { founders } from "@/src/lib/company";
export const metadata: Metadata = {
  title: "About Castiel",
  description:
    "A little help for your home, a little more time for your day. Meet Castiel and speak with our team.",
  alternates: { canonical: "/company" },
};
export default function CompanyPage() {
  return (
    <>
      <Navbar />
      <main id="top">
        <section className="company-hero page-width" id="about">
          <div>
            <h1>
              For a home
              <br />
              that gives back
              <br />
              your time.
            </h1>
            <p>
              Castiel connects busy people with cleaners they can count on. Tell
              us what needs doing. We help you take the next step towards a
              cleaner home.
            </p>
          </div>
          <div className="company-hero-media">
            <LocalVideo name="company" label="People caring for a home" />
            <nav
              className="company-floating-actions"
              aria-label="Explore Castiel"
            >
              <Link
                href="/become-a-partner"
                className="company-float float-invest"
              >
                Invest <ArrowUpRight size={18} />
              </Link>
              <a href="#speak-with-us" className="company-float float-talk">
                Talk to us <ArrowUpRight size={18} />
              </a>
              <Link href="/find-a-cleaner" className="company-float float-book">
                Book a cleaner <ArrowUpRight size={18} />
              </Link>
              <Link
                href="/for-cleaners#apply"
                className="company-float float-join"
              >
                Join us <ArrowUpRight size={18} />
              </Link>
            </nav>
          </div>
        </section>
        <section className="company-purpose page-width">
          <h2>
            More than a clean.
            <br />A little breathing room.
          </h2>
          <div>
            <p>
              A tidy home can make room for a slower morning, time with your
              people, or simply one less thing on the list.
            </p>
            <p>
              For cleaners, we are building a clear path from an application to
              opportunities near home. Verification and support come before a
              real assignment.
            </p>
            <p className="preview-disclosure">
              The current website is a booking and application preview. Live
              matching, accounts and payments are not connected yet.
            </p>
          </div>
        </section>
        <section
          className="company-founders page-width"
          aria-labelledby="founders-heading"
        >
          <div className="company-section-heading">
            <h2 id="founders-heading">Meet the founders.</h2>
            <p>The people building a more dependable way to care for home.</p>
          </div>
          <div className="founders-grid">
            {founders.map((founder) => (
              <article key={founder.name}>
                <div className="founder-portrait">
                  <FounderPortrait name={founder.name} photo={founder.photo} />
                </div>
                <h3>{founder.name}</h3>
                <p>{founder.role}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className="company-speak"
          id="speak-with-us"
          aria-labelledby="speak-heading"
        >
          <div className="page-width">
            <div className="speak-heading">
              <div>
                <h2 id="speak-heading">Speak with us.</h2>
                <p>
                  About your home, your next opportunity, or what we could build
                  together.
                </p>
              </div>
              <div className="speak-buttons">
                <BookCall className="castiel-btn" />
                <Link href="/company/contact" className="black-button">
                  Contact us <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
            <div className="company-detail-grid">
              <article>
                <h3>Areas we serve</h3>
                <p>
                  [CONFIRM] Cities and neighbourhoods will be listed once
                  service coverage is confirmed.
                </p>
              </article>
              <article>
                <h3>Our services</h3>
                <p>
                  Recurring home cleaning, one-time cleaning, deep cleaning and
                  move-in or move-out cleaning.
                </p>
                <Link href="/#services">
                  Explore our services <ArrowUpRight size={16} />
                </Link>
              </article>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
      <PageSupport />
    </>
  );
}
