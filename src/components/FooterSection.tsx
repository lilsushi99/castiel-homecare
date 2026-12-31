import Image from "next/image";
import Link from "next/link";
import { CastielMark } from "./BrandMark";

const groups = [
  {
    title: "Quick links",
    links: [
      ["Find a cleaner", "/find-a-cleaner"],
      ["For cleaners", "/for-cleaners"],
      ["Become a partner", "/company#partner"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/company#about"],
      ["FAQ", "/#faq"],
      ["Contact", "/company/contact"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy policy", "/privacy"],
      ["Terms of service", "/terms"],
    ],
  },
];
export function FooterSection() {
  return (
    <footer className="site-footer">
      <div className="footer-links page-width">
        <div className="footer-intro">
          <Link href="/" className="brand-link">
            <CastielMark className="h-9 w-9 rounded-lg" />
            <span className="font-display">Castiel</span>
          </Link>
          <p>
            Home cleaning arranged in minutes,
            <br />
            so your weekends stay yours.
          </p>
          <p className="copyright">© {new Date().getFullYear()} Castiel</p>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            {group.links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="footer-landscape" aria-hidden="true">
        <Image
          src="/images/editorial/hills-sky.jpg"
          alt=""
          fill
          sizes="100vw"
          className="footer-sky"
        />
        <span className="footer-wordmark">Castiel</span>
        <Image
          src="/images/editorial/front-hill.png"
          alt=""
          fill
          sizes="100vw"
          className="footer-front"
        />
      </div>
    </footer>
  );
}
