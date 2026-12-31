import Link from "next/link";
import { Navbar } from "./Navbar";
import { FooterSection } from "./FooterSection";
export function LegalPage({ terms = false }: { terms?: boolean }) {
  return (
    <>
      <Navbar />
      <main id="top" className="legal-page page-width">
        <h1>{terms ? "Terms of service" : "Privacy policy"}</h1>
        <p className="legal-notice">
          [CONFIRM] This page is a pre-launch placeholder, not a final legal
          agreement. Approved legal wording and the responsible entity’s details
          must be added before launch.
        </p>
        <h2>{terms ? "About this preview" : "What this preview does"}</h2>
        <p>
          {terms
            ? "No real cleaner assignment, booking, payment or account is created by the preview. Cleaner profiles and example activity are illustrative."
            : "Booking answers are saved only in this browser for up to 24 hours and can be cleared from the request page. The application form does not send or save submissions. Personal booking details are not added to public activity."}
        </p>
        <h2>
          {terms
            ? "Service terms to confirm"
            : "Before a real service launches"}
        </h2>
        <p>
          {terms
            ? "[CONFIRM] Service provider, eligibility, scope of cleaning, availability, confirmed prices, payment, cancellations, refunds, disputes and governing terms."
            : "[CONFIRM] Data controller, lawful bases, retention, processors, cross-border transfers, individual rights, complaint contact and consent procedures. NIN verification must be separate, encrypted, never logged and handled under Nigeria’s data protection law."}
        </p>
        <p>
          <Link href="/company/contact">Contact Castiel about this policy</Link>
        </p>
      </main>
      <FooterSection />
    </>
  );
}
