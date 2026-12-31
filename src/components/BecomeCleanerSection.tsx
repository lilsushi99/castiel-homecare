import CLEANER_SOLO_IMAGE from "@/public/images/castiel_cleaner_solo_1798675938205.jpg";
import CLEANER_AGENCY_IMAGE from "@/public/images/castiel_cleaner_agency_1798675938283.jpg";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export function BecomeCleanerSection({
  onApply,
}: {
  onApply: () => void;
}) {
  return (
    <section
      id="for-cleaners"
      className="bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="become-cleaner-heading"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        {/* Plain white background matching cleaner-ref.png (Bachs layout) */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column, vertically centered */}
          <div className="lg:col-span-5">
            <h2
              id="become-cleaner-heading"
              className="font-display max-w-[14ch] text-balance text-[clamp(2.1rem,3.8vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0f1620]"
            >
              Get paid to clean, on days that suit you.
            </h2>
            <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.6] text-[#4a5462]">
              Join Castiel as a cleaner or bring your agency. Choose when you
              work and get matched with homes near you.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onApply}
                className="castiel-btn inline-flex min-h-[48px] cursor-pointer items-center gap-2 px-6 py-3 text-[15px] font-medium whitespace-nowrap"
              >
                Become a cleaner
                <ChevronRight className="h-4 w-4 stroke-[2.25]" />
              </button>
            </div>
          </div>

          {/* Right column: two tall photos side by side with 5px radius */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <article className="flex flex-col">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[5px] bg-[#eef0f3]">
                <Image
                  quality={100}
                  src={CLEANER_SOLO_IMAGE}
                  alt="Nigerian cleaner wearing a slate and cobalt apron smiling at the camera"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#4a5462]">
                Take jobs close to you and set your own days.
              </p>
            </article>

            <article className="flex flex-col">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[5px] bg-[#eef0f3]">
                <Image
                  quality={100}
                  src={CLEANER_AGENCY_IMAGE}
                  alt="Nigerian cleaner wiping down a bright apartment kitchen countertop"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#4a5462]">
                Bring your team and receive bookings in one place.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
