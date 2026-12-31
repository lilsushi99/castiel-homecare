import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/src/components/Navbar";
import { FooterSection } from "@/src/components/FooterSection";
export const metadata: Metadata = {
  title: "About Castiel",
  description:
    "A little help for your home, a little more time for your day. Learn about Castiel and partnership opportunities.",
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
            <Link href="/find-a-cleaner" className="black-button">
              Find a cleaner <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="company-photo">
            <Image
              src="/images/editorial/home-4.jpg"
              alt="A bright, calm living room"
              fill
              sizes="(max-width: 800px) 100vw, 560px"
            />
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
        <section id="partner" className="company-partner about-grid-bg">
          <div className="page-width">
            <h2>
              Good work,
              <br />
              better together.
            </h2>
            <div>
              <p>
                Bring your cleaning agency, organisation or partnership idea to
                Castiel. Let’s talk about what we could build together.
              </p>
              <p>Partnership details and eligibility: [CONFIRM].</p>
              <Link href="/company/contact" className="white-button">
                Become a partner <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
