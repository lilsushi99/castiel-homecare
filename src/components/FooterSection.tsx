import Link from "next/link";
import { Instagram } from "lucide-react";
import { CastielMark } from "./BrandMark";
import { FooterGradient } from "./FooterGradient";
import { contactDetails } from "../lib/contact";

const groups = [
  {
    title: "Quick Links",
    label: "Quick links",
    links: [
      ["Find a cleaner", "/find-a-cleaner"],
      ["For cleaners", "/for-cleaners"],
      ["Services", "/#services"],
    ],
  },
  {
    title: "Company",
    label: "Company",
    links: [
      ["Our story", "/company#about"],
      ["Become a partner", "/become-a-partner"],
      ["Contact", "/company/contact"],
    ],
  },
  {
    title: "Legal",
    label: "Legal",
    links: [
      ["Privacy policy", "/privacy"],
      ["Terms of service", "/terms"],
    ],
  },
];

// No placeholders masquerading as social links. Enable only confirmed account URLs.
function socialUrl(value: string | null, host: string) {
  try {
    const url = new URL(value || "");
    return url.protocol === "https:" &&
      [host, `www.${host}`].includes(url.hostname) &&
      url.pathname !== "/"
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export function FooterSection() {
  const instagram = socialUrl(contactDetails.instagram, "instagram.com");
  const x = socialUrl(contactDetails.x, "x.com");
  return (
    <footer className="site-footer" aria-label="Castiel footer">
      <FooterGradient />
      <div className="footer-links page-width">
        <div className="footer-intro">
          <Link href="/" className="brand-link" aria-label="Castiel home">
            <CastielMark className="h-10 w-10 rounded-lg" />
            <span className="font-display">Castiel</span>
          </Link>
          <p>Home care, thoughtfully arranged.</p>
          {instagram || x ? (
            <nav
              className="footer-socials"
              aria-label="Castiel social accounts"
            >
              {instagram && (
                <a
                  href={instagram}
                  aria-label="Castiel on Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram size={20} />
                </a>
              )}
              {x && (
                <a
                  href={x}
                  aria-label="Castiel on X"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.4-8.5L1.2 2h6.5l4.5 6.6L18.9 2Zm-1.1 18h1.7L6.8 3.9H5L17.8 20Z" />
                  </svg>
                </a>
              )}
            </nav>
          ) : (
            <div
              className="footer-socials footer-social-pending"
              aria-label="Social accounts awaiting confirmation"
            >
              <span
                role="img"
                aria-label="Instagram account [CONFIRM]"
                title="Instagram [CONFIRM]"
              >
                <Instagram size={19} />
              </span>
              <span className="footer-social-note">
                Social accounts [CONFIRM]
              </span>
            </div>
          )}
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.label}>
            <h2>{group.title}</h2>
            <ul>
              {group.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
              {group.title === "Legal" && (
                <li className="footer-unpublished">
                  <span>Cookie policy</span>
                  <span>Not published yet</span>
                </li>
              )}
            </ul>
          </nav>
        ))}
      </div>
      <p className="footer-copyright page-width">
        © {new Date().getFullYear()} Castiel
      </p>
      <div className="footer-name">
        <span>CASTIEL</span>
      </div>
    </footer>
  );
}
