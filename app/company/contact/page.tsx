import type { Metadata } from "next";
import {
  Phone,
  MessageCircle,
  CalendarDays,
  ArrowUpRight,
  Instagram,
} from "lucide-react";
import { Navbar } from "@/src/components/Navbar";
import { FooterSection } from "@/src/components/FooterSection";
import { contactDetails } from "@/src/lib/contact";
export const metadata: Metadata = {
  title: "Contact Castiel",
  description:
    "Speak to Castiel by phone, WhatsApp, social media or book a call. Confirmed contact information will appear here.",
  alternates: { canonical: "/company/contact" },
};
export default function ContactPage() {
  const channels = [
    {
      title: "Give us a call",
      label: "Phone number",
      value: contactDetails.phone,
      href: contactDetails.phone ? `tel:${contactDetails.phone}` : null,
      Icon: Phone,
    },
    {
      title: "Send a WhatsApp",
      label: "WhatsApp number",
      value: contactDetails.whatsapp,
      href: contactDetails.whatsapp
        ? `https://wa.me/${contactDetails.whatsapp.replace(/\D/g, "")}`
        : null,
      Icon: MessageCircle,
    },
  ];
  return (
    <>
      <Navbar />
      <main id="top" className="contact-page page-width">
        <div className="contact-heading">
          <h1>
            Let’s talk
            <br />
            about your clean.
          </h1>
          <p>
            A question about your home? Thinking about joining us? Choose the
            way you would like to get in touch.
          </p>
        </div>
        <div className="contact-options">
          {channels.map(({ title, label, value, href, Icon }) => (
            <section key={title} className="contact-option">
              <Icon size={27} strokeWidth={1.5} />
              <h2>{title}</h2>
              <p>
                {label}: <strong>{value ?? "[CONFIRM]"}</strong>
              </p>
              {href ? (
                <a className="contact-link" href={href}>
                  Get in touch <ArrowUpRight size={17} />
                </a>
              ) : (
                <span className="contact-unconfirmed">
                  Contact details awaiting confirmation.
                </span>
              )}
            </section>
          ))}
          <section className="contact-option calendly-card">
            <CalendarDays size={27} strokeWidth={1.5} />
            <h2>Make a little time.</h2>
            <p>
              Book a call through Calendly.
              <br />
              Scheduling link:{" "}
              {contactDetails.calendly ? "Ready to book" : "[CONFIRM]"}
            </p>
            {contactDetails.calendly ? (
              <a
                href={contactDetails.calendly}
                className="black-button"
                target="_blank"
                rel="noreferrer"
              >
                Book a call <ArrowUpRight size={17} />
              </a>
            ) : (
              <button
                className="black-button"
                disabled
                aria-describedby="calendly-confirm"
              >
                Book a call
              </button>
            )}
            <p id="calendly-confirm" className="contact-unconfirmed">
              {!contactDetails.calendly &&
                "The confirmed Calendly link will be added here."}
            </p>
          </section>
        </div>
        <section className="social-contact">
          <Instagram size={22} />
          <h2>Find us on social</h2>
          {[
            ["Instagram", contactDetails.instagram],
            ["X", contactDetails.x],
          ].map(([label, url]) =>
            url ? (
              <a href={url} key={label} target="_blank" rel="noreferrer">
                {label} <ArrowUpRight size={15} />
              </a>
            ) : (
              <p key={label}>
                {label}: <strong>[CONFIRM]</strong>
              </p>
            ),
          )}
        </section>
        <p className="contact-footnote">
          No form, no waiting for a submission. Business numbers, handles and
          opening hours are awaiting confirmation before launch.
        </p>
      </main>
      <FooterSection />
    </>
  );
}
