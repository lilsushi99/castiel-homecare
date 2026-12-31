"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I book a cleaner?",
    answer:
      "[CONFIRM: Describe the exact booking steps — web request form, WhatsApp confirmation, or app — and typical confirmation time.]",
  },
  {
    question: "How are cleaners checked?",
    answer:
      "[CONFIRM: List the exact verification steps completed before a cleaner joins — ID check, guarantor/references, interview, and trial clean.]",
  },
  {
    question: "When do I pay?",
    answer:
      "[CONFIRM: State whether payment is taken before the visit, on arrival, or after completion, plus accepted payment methods.]",
  },
  {
    question: "Do I need to provide cleaning supplies?",
    answer:
      "[CONFIRM: Clarify whether cleaners arrive with their own equipment and detergents or expect supplies at the home.]",
  },
  {
    question: "Can I reschedule or cancel?",
    answer:
      "[CONFIRM: Specify the minimum notice window for free rescheduling or cancellations and whether any fee applies.]",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "[CONFIRM: List all active cities and neighborhoods — e.g. Alagbado, Ikeja, Yaba, Lekki, Akure, and Ado-Ekiti.]",
  },
];

export function FaqSection({ onContact, items = FAQ_ITEMS }: { onContact: () => void; items?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1180px] px-5 pt-10 pb-20 sm:px-8 sm:pb-24 lg:pb-28"
      aria-labelledby="faq-heading"
    >
      <div className="grid gap-10 rounded-[26px] border border-[#e6e9f0] bg-white p-6 shadow-[0_14px_40px_-24px_rgba(15,22,32,0.14)] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
        {/* Left column: heading at top, contact prompt at bottom */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-4">
          <h2
            id="faq-heading"
            className="font-display max-w-[12ch] text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0f1620] sm:text-[38px]"
          >
            Frequently asked questions
          </h2>

          <div>
            <p className="text-[15px] font-semibold text-[#0f1620]">
              Still have a question?
            </p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#4a5462]">
              Reach our team and we will help you sort out the details.
            </p>
            <button
              type="button"
              onClick={onContact}
              className="castiel-btn mt-4 inline-flex min-h-[44px] cursor-pointer items-center px-5 py-2.5 text-[14px] font-medium whitespace-nowrap"
            >
              Contact us
            </button>
          </div>
        </div>

        {/* Right column: soft grey rows with plus/minus icons, no numbers */}
        <div className="space-y-3 lg:col-span-8">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-[14px] bg-[#f4f5f8] transition-colors"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-[#0f1620] transition-colors hover:bg-[#eef0f4]"
                >
                  <span>{item.question}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#4a5462]">
                    {isOpen ? (
                      <Minus className="h-4 w-4 stroke-[2.25]" />
                    ) : (
                      <Plus className="h-4 w-4 stroke-[2.25]" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 text-[14.5px] leading-relaxed text-[#4a5462]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
