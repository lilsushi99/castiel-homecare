const ABOUT_SOFA = "/src/assets/images/castiel_about_sofa_1798663586355.jpg";
const ABOUT_PHONE = "/src/assets/images/castiel_about_phone_1798663586425.jpg";
const ABOUT_LIVING = "/src/assets/images/castiel_about_living_1798663587044.jpg";

function InlinePhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="mx-[0.18em] inline-block h-[0.98em] w-[1.48em] overflow-hidden rounded-[9px] bg-white/15 align-[-0.12em] shadow-[0_6px_18px_rgba(12,18,74,0.28)] ring-2 ring-white/25">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-center"
      />
    </span>
  );
}

export function AboutSection() {
  return (
    <section
      id="company"
      className="about-grid-bg w-full py-24 sm:py-28 lg:py-32"
      aria-label="About Castiel"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <p className="font-display mx-auto max-w-[900px] text-center text-[26px] font-medium leading-[1.34] tracking-[-0.025em] text-white sm:text-[34px] lg:text-[40px]">
          <span className="text-white">Castiel connects busy people</span>
          <InlinePhoto
            src={ABOUT_SOFA}
            alt="Woman relaxing on a sofa in a clean living room"
          />
          <span className="text-[#c9cbfa]">
            with cleaners they can count on,
          </span>{" "}
          <span className="text-white">so your weekends stay yours.</span>{" "}
          <span className="text-[#c9cbfa]">Tell us what needs doing</span>
          <InlinePhoto
            src={ABOUT_PHONE}
            alt="Hand holding a smartphone in a bright apartment kitchen"
          />
          <span className="text-[#c9cbfa]">, we find the right person,</span>{" "}
          <span className="text-white">
            and you come home to a fresh apartment
          </span>
          <InlinePhoto
            src={ABOUT_LIVING}
            alt="Bright freshly cleaned apartment living room"
          />
          <span className="text-white">.</span>
        </p>
      </div>
    </section>
  );
}
