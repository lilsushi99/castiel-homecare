import FOOTER_HILLS_BACK from "@/public/images/castiel_footer_hills_realistic_1798679348262.jpg";
import FOOTER_HILLS_FRONT from "@/public/images/castiel_footer_front_hill.png";
import FOOTER_DOODLES_IMAGE from "@/public/images/castiel_footer_doodles_cutout.png";
import Image from "next/image";
import { CastielMark } from "./BrandMark";

export function FooterSection({
  onRequestCleaner,
  onBecomeCleaner,
  onContact,
  homeLinkPrefix = "",
}: {
  onRequestCleaner: () => void;
  onBecomeCleaner: () => void;
  onContact: () => void;
  homeLinkPrefix?: string;
}) {
  return (
    <footer className="overflow-hidden bg-[#f7f8fa]">
      {/* Upper Footer matching Opnest footer.png */}
      <div className="mx-auto max-w-[1180px] px-5 pt-14 pb-8 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[19px] font-semibold tracking-[-0.02em] text-[#0f1620]"
            >
              <CastielMark className="h-6 w-6" />
              <span className="font-display">Castiel</span>
            </a>
            <p className="mt-3 max-w-[28ch] text-[14px] leading-relaxed text-[#4a5462]">
              Home cleaning arranged in minutes, so your weekends stay yours.
            </p>

            <div className="mt-5 flex items-center gap-3 text-[#0f1620]">
              <a
                href="#top"
                aria-label="Castiel on X"
                className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-[#e8ecf2]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#top"
                aria-label="Castiel on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-[#e8ecf2]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" className="fill-current stroke-none" />
                </svg>
              </a>
              <a
                href="#top"
                aria-label="Castiel on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-[#e8ecf2]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-7.8c0-1.86-.03-4.25-2.59-4.25-2.6 0-3 2.02-3 4.12V23h-4V8z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="text-[13.5px] font-semibold text-[#0f1620]">Services</h3>
              <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#4a5462]">
                <li>
                  <a href={`${homeLinkPrefix}#services`} className="hover:text-[#0f1620]">
                    Recurring cleaning
                  </a>
                </li>
                <li>
                  <a href={`${homeLinkPrefix}#services`} className="hover:text-[#0f1620]">
                    One-time cleaning
                  </a>
                </li>
                <li>
                  <a href={`${homeLinkPrefix}#services`} className="hover:text-[#0f1620]">
                    Deep cleaning
                  </a>
                </li>
                <li>
                  <a href={`${homeLinkPrefix}#services`} className="hover:text-[#0f1620]">
                    Move-in / move-out
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13.5px] font-semibold text-[#0f1620]">For cleaners</h3>
              <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#4a5462]">
                <li>
                  <button
                    type="button"
                    onClick={onBecomeCleaner}
                    className="cursor-pointer text-left hover:text-[#0f1620]"
                  >
                    Join Castiel
                  </button>
                </li>
                <li>
                  <a href={`${homeLinkPrefix}#how-it-works`} className="hover:text-[#0f1620]">
                    How matching works
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onRequestCleaner}
                    className="cursor-pointer text-left hover:text-[#0f1620]"
                  >
                    Book a clean
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13.5px] font-semibold text-[#0f1620]">Company</h3>
              <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#4a5462]">
                <li>
                  <a href={`${homeLinkPrefix}#company`} className="hover:text-[#0f1620]">
                    About
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#0f1620]">
                    FAQ
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onContact}
                    className="cursor-pointer text-left hover:text-[#0f1620]"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13.5px] font-semibold text-[#0f1620]">Legal</h3>
              <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#4a5462]">
                <li>
                  <a href="#faq" className="hover:text-[#0f1620]">
                    Privacy policy
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#0f1620]">
                    Terms of service
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-14 text-center text-[13px] font-medium text-[#4a5462]">
          © 2026 Castiel
        </p>
      </div>

      {/* 3-Layer realistic landscape matching footer-ref.png:
          1. Back: realistic sky, clouds, and distant green hills fading into #f7f8fa
          2. Middle: 4 static crayon-style cleaners waist-up behind the foreground hill crest
          3. Front: transparent cutout realistic foreground hills overlapping cleaners' lower bodies */}
      <div className="relative -mt-4 w-full overflow-hidden">
        <div className="relative mx-auto h-[300px] w-full sm:h-[380px] lg:h-[460px]">
          {/* Layer 1: Realistic back sky, clouds, and distant hills */}
          <Image
            quality={100}
            src={FOOTER_HILLS_BACK}
            alt="Rolling green sunlit grassy hills under a bright blue sky with soft clouds"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-bottom"
          />

          {/* Seamless top fade into #f7f8fa footer ground */}
          <div
            aria-hidden="true"
            className="footer-top-fade pointer-events-none absolute inset-x-0 top-0 h-[44%]"
          />

          {/* Layer 2: 4 static crayon-style cleaners tucked behind the front hill crest */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[6%] z-10 flex justify-center px-3 sm:bottom-[5%] sm:px-8 lg:bottom-[4%]">
            <Image
              quality={100}
              src={FOOTER_DOODLES_IMAGE}
              alt="Hand-drawn crayon illustration of four Nigerian cleaners holding a mop, broom, cloth, and spray bottle behind green hills"
              referrerPolicy="no-referrer"
              className="h-auto w-full max-w-[780px] select-none object-contain sm:max-w-[840px] lg:max-w-[920px]"
              style={{
                filter: "drop-shadow(0 10px 14px rgba(18, 42, 16, 0.28))",
              }}
            />
          </div>

          {/* Layer 3: Realistic foreground grass hill transparent cutout */}
          <Image
            quality={100}
            src={FOOTER_HILLS_FRONT}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full select-none object-cover object-bottom"
          />
        </div>
      </div>
    </footer>
  );
}
