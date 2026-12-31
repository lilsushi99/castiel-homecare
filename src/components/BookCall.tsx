import { ArrowUpRight } from "lucide-react";
import { contactDetails } from "../lib/contact";
export function BookCall({
  className = "black-button",
}: {
  className?: string;
}) {
  return (
    <div className="book-call">
      {contactDetails.calendly ? (
        <a
          className={className}
          href={contactDetails.calendly}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a call <ArrowUpRight size={18} />
        </a>
      ) : (
        <>
          <button className={className} type="button" disabled>
            Book a call <ArrowUpRight size={18} />
          </button>
          <p>Calendly link [CONFIRM]</p>
        </>
      )}
    </div>
  );
}
