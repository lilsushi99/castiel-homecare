import { useState, KeyboardEvent } from "react";
import { ChevronRight, ListChecks, Clock, Star, Menu, X } from "lucide-react";
import { CastielMark, GoogleMark } from "./components/BrandMark";
import { PixelGridBackground } from "./components/PixelGridBackground";
import { HowItWorksPanel } from "./components/HowItWorksPanel";
import { RecentBookingsPanel } from "./components/RecentBookingsPanel";
import { AboutSection } from "./components/AboutSection";
import { HowCastielWorksSection } from "./components/HowCastielWorksSection";
import { ServicesSection, type ServiceKey } from "./components/ServicesSection";
import { BecomeCleanerSection } from "./components/BecomeCleanerSection";
import { FaqSection } from "./components/FaqSection";
import { FooterSection } from "./components/FooterSection";
import { GoogleReviewsModal } from "./components/GoogleReviewsModal";
import { BookingModal } from "./components/BookingModal";
import { SimpleActionModal, type ActionModalMode } from "./components/SimpleActionModal";
import { VideoWidget } from "./components/VideoWidget";

const ICON_SPRAY = "/src/assets/images/castiel_icon_spray.png";
const ICON_SUN = "/src/assets/images/castiel_icon_sun.png";

type ShowcaseTab = "how-it-works" | "recent-activities";

export default function App() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("how-it-works");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceKey>("standard");
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [actionModal, setActionModal] = useState<ActionModalMode>(null);

  const openBooking = (service: ServiceKey = "standard") => {
    setSelectedService(service);
    setBookingOpen(true);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab((prev) =>
        prev === "how-it-works" ? "recent-activities" : "how-it-works"
      );
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7f8fa] text-[#0f1620]">
      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#f7f8fa]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap text-[18px] font-semibold tracking-[-0.025em] text-[#0f1620]"
          >
            <CastielMark className="h-5 w-5" />
            <span className="font-display">Castiel</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-[14px] font-medium text-[#4a5462] md:flex"
          >
            <a
              href="#services"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0f1620]"
            >
              Find a cleaner
            </a>
            <a
              href="#for-cleaners"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0f1620]"
            >
              For cleaners
            </a>
            <a
              href="#company"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0f1620]"
            >
              Company
            </a>
            <button
              type="button"
              onClick={() => setActionModal("partner")}
              className="shrink-0 cursor-pointer whitespace-nowrap transition-colors hover:text-[#0f1620]"
            >
              Become a partner
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActionModal("signin")}
              className="hidden min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-[9px] border border-[#dfe4ec] bg-white px-4 py-2 text-[14px] font-medium text-[#0f1620] transition-colors hover:bg-[#eef0f3] md:inline-flex md:items-center"
            >
              Sign in
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[9px] border border-[#dfe4ec] bg-white text-[#0f1620] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over Sheet menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0f1620]/40 backdrop-blur-[2px] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="flex h-full w-[min(320px,86vw)] flex-col justify-between bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-display text-[18px] font-semibold text-[#0f1620]">
                  <CastielMark className="h-5 w-5" />
                  Castiel
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#e3e7ee] text-[#0f1620]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col space-y-2 text-[16px] font-medium text-[#0f1620]">
                <a
                  href="#services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] rounded-lg px-3 py-2.5 hover:bg-[#f7f8fa]"
                >
                  Find a cleaner
                </a>
                <a
                  href="#for-cleaners"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] rounded-lg px-3 py-2.5 hover:bg-[#f7f8fa]"
                >
                  For cleaners
                </a>
                <a
                  href="#company"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] rounded-lg px-3 py-2.5 hover:bg-[#f7f8fa]"
                >
                  Company
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActionModal("partner");
                  }}
                  className="min-h-[44px] cursor-pointer rounded-lg px-3 py-2.5 text-left hover:bg-[#f7f8fa]"
                >
                  Become a partner
                </button>
              </nav>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setActionModal("signin");
                }}
                className="min-h-[46px] w-full cursor-pointer rounded-[9px] border border-[#dfe4ec] bg-white px-4 py-2.5 text-[14.5px] font-medium text-[#0f1620]"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBooking("standard");
                }}
                className="castiel-btn min-h-[46px] w-full cursor-pointer px-4 py-2.5 text-[14.5px] font-medium"
              >
                Request a cleaner
              </button>
            </div>
          </div>
        </div>
      )}

      <main id="top">
        {/* 2. HERO SECTION */}
        <section className="relative overflow-hidden">
          <PixelGridBackground />

          <div className="relative z-10 mx-auto max-w-[1180px] px-5 pt-12 pb-16 sm:px-8 sm:pt-18 lg:pt-20 lg:pb-20">
            {/* Two columns, tops aligned */}
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
              {/* Left column: Google Reviews link + Main Headline with soft blue swipe */}
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setReviewsOpen(true)}
                  className="group mb-4 inline-flex min-h-[36px] cursor-pointer flex-wrap items-center gap-x-2 gap-y-1 text-left text-[13.5px] text-[#4a5462] transition-colors hover:text-[#0f1620]"
                  aria-label="4,000+ reviews on Google"
                >
                  <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#d99014] text-[#d99014]" />
                    ))}
                  </span>
                  <span className="tabular-nums font-medium text-[#0f1620]">
                    4,000+ reviews on
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0f1620] underline-offset-4 group-hover:underline">
                    <GoogleMark className="h-3.5 w-3.5" />
                    Google
                  </span>
                </button>

                <h1 className="font-display max-w-[16.5ch] text-left text-balance text-[clamp(2.35rem,4.7vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0f1620]">
                  Let us handle{" "}
                  <img
                    src={ICON_SPRAY}
                    alt=""
                    aria-hidden="true"
                    className="mx-[0.06em] inline-block h-[0.86em] w-auto align-[-0.08em] select-none drop-shadow-[0_2px_4px_rgba(15,22,32,0.14)]"
                  />{" "}
                  the{" "}
                  <span className="inline-block rounded-[10px] bg-[#5258f2] px-[0.22em] py-[0.02em] leading-[1.06] text-white">
                    cleaning
                  </span>{" "}
                  while you take{" "}
                  <img
                    src={ICON_SUN}
                    alt=""
                    aria-hidden="true"
                    className="mx-[0.05em] inline-block h-[0.84em] w-auto align-[-0.09em] select-none drop-shadow-[0_2px_4px_rgba(217,144,20,0.22)]"
                  />{" "}
                  the{" "}
                  <span className="relative inline-block whitespace-nowrap">
                    day off
                    <svg
                      viewBox="0 0 180 18"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-[0.14em] left-0 h-[0.26em] w-full overflow-visible"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 7.5 C 42 3, 128 2.5, 178 6.5"
                        stroke="#5258f2"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M8 14.5 C 52 10.5, 134 10, 174 13.2"
                        stroke="#5258f2"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        opacity="0.82"
                      />
                    </svg>
                  </span>
                </h1>
              </div>

              {/* Right column: Paragraph + tactile blue button below, top aligned with left column */}
              <div className="flex flex-col items-start lg:col-span-5 lg:pt-12">
                <p className="max-w-[40ch] text-pretty text-[16.5px] leading-[1.58] text-[#4a5462]">
                  Book a cleaner for your apartment in a few minutes. We match
                  you with someone, you pay, and you come back to a clean home.
                </p>

                <button
                  type="button"
                  onClick={() => openBooking("standard")}
                  className="castiel-btn mt-6 inline-flex min-h-[48px] cursor-pointer items-center gap-2 px-6 py-3 text-[15px] font-medium whitespace-nowrap"
                >
                  Request a cleaner
                  <ChevronRight className="h-4 w-4 stroke-[2.25]" />
                </button>
              </div>
            </div>

            {/* Centered two tabs */}
            <div className="mt-12 flex justify-center sm:mt-14">
              <div
                role="tablist"
                aria-label="Castiel preview"
                onKeyDown={handleTabKeyDown}
                className="inline-flex items-center gap-1 rounded-[12px] border border-[#dfe4ec] bg-[#eef0f3]/95 p-1 backdrop-blur-sm"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "how-it-works"}
                  aria-controls="hero-showcase"
                  onClick={() => setActiveTab("how-it-works")}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[9px] px-4 py-2 text-[14px] font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 ${
                    activeTab === "how-it-works"
                      ? "bg-white text-[#0f1620] shadow-[0_1px_3px_rgba(15,22,32,0.12)]"
                      : "text-[#4a5462] hover:text-[#0f1620]"
                  }`}
                >
                  <ListChecks className="h-4 w-4 shrink-0" />
                  How it works
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "recent-activities"}
                  aria-controls="hero-showcase"
                  onClick={() => setActiveTab("recent-activities")}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[9px] px-4 py-2 text-[14px] font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 ${
                    activeTab === "recent-activities"
                      ? "bg-white text-[#0f1620] shadow-[0_1px_3px_rgba(15,22,32,0.12)]"
                      : "text-[#4a5462] hover:text-[#0f1620]"
                  }`}
                >
                  <Clock className="h-4 w-4 shrink-0" />
                  Recent activities
                </button>
              </div>
            </div>

            {/* Rounded ~500px image stage */}
            <div
              id="hero-showcase"
              className="relative mt-5 h-[460px] w-full overflow-hidden rounded-[22px] border border-[#dfe4ec] bg-[#e6eaf0] shadow-[0_24px_60px_-28px_rgba(15,22,32,0.2)] sm:h-[500px]"
            >
              <div
                className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                  activeTab === "how-it-works"
                    ? "z-10 opacity-100"
                    : "pointer-events-none z-0 opacity-0"
                }`}
                aria-hidden={activeTab !== "how-it-works"}
              >
                <HowItWorksPanel active={activeTab === "how-it-works"} />
              </div>

              <div
                className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                  activeTab === "recent-activities"
                    ? "z-10 opacity-100"
                    : "pointer-events-none z-0 opacity-0"
                }`}
                aria-hidden={activeTab !== "recent-activities"}
              >
                <RecentBookingsPanel active={activeTab === "recent-activities"} />
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT */}
        <AboutSection />

        {/* 4. HOW CASTIEL WORKS (12s single-timeline connected 3-box story) */}
        <HowCastielWorksSection />

        {/* 5. OUR CLEANING SERVICES (2x2 pale blue grid cards on #eef0f3) */}
        <ServicesSection />

        {/* 6. BECOME A CLEANER (Plain white Bachs-style split layout) */}
        <BecomeCleanerSection onApply={() => setActionModal("cleaner")} />

        {/* 7. FAQ */}
        <div className="bg-[#f7f8fa] pt-10">
          <FaqSection onContact={() => setActionModal("contact")} />
        </div>
      </main>

      {/* 8. FOOTER (Opnest layout + sky + green hills + 4 animated doodle characters) */}
      <FooterSection
        onRequestCleaner={() => openBooking("standard")}
        onBecomeCleaner={() => setActionModal("cleaner")}
        onContact={() => setActionModal("contact")}
      />

      <GoogleReviewsModal open={reviewsOpen} onClose={() => setReviewsOpen(false)} />
      <BookingModal
        open={bookingOpen}
        initialService={selectedService}
        onClose={() => setBookingOpen(false)}
      />
      <SimpleActionModal mode={actionModal} onClose={() => setActionModal(null)} />
      <VideoWidget />
    </div>
  );
}
