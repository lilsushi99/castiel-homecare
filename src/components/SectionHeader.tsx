interface SectionHeaderProps {
  id?: string;
  heading: string;
  supportingText: string;
  tone?: "dark" | "light";
}

/**
 * Reusable two-column section header matching the hero grid:
 * Left = bold left-aligned heading, Right = light supporting text, no button.
 */
export function SectionHeader({
  id,
  heading,
  supportingText,
  tone = "dark",
}: SectionHeaderProps) {
  const isLight = tone === "light";

  return (
    <div className="grid gap-4 lg:grid-cols-12 lg:items-start lg:gap-12">
      <div className="lg:col-span-7">
        <h2
          id={id}
          className={`font-display text-left text-[clamp(2rem,3.9vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.03em] [font-stretch:100%] ${
            isLight ? "text-white" : "text-[#0f1620]"
          }`}
        >
          {heading}
        </h2>
      </div>
      <div className="lg:col-span-5 lg:pt-2">
        <p
          className={`max-w-[44ch] text-left text-[16.5px] font-light leading-[1.58] ${
            isLight ? "text-white/88" : "text-[#4a5462]"
          }`}
        >
          {supportingText}
        </p>
      </div>
    </div>
  );
}
