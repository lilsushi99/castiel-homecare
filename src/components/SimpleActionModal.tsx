"use client";

import { FormEvent, useEffect, useState } from "react";
import { X, Check } from "lucide-react";

export type ActionModalMode = "signin" | "cleaner" | "partner" | "contact" | null;

const MODAL_META: Record<
  Exclude<ActionModalMode, null>,
  { title: string; subtitle: string; cta: string; doneTitle: string; doneText: string }
> = {
  signin: {
    title: "Sign in to Castiel",
    subtitle: "Check your upcoming cleans or cleaner schedule.",
    cta: "Send sign-in link",
    doneTitle: "Sign-in link sent",
    doneText: "Check your inbox for a secure link to open your Castiel account.",
  },
  cleaner: {
    title: "Become a cleaner",
    subtitle: "Tell us your name, phone number, and preferred work area.",
    cta: "Submit application",
    doneTitle: "Application received",
    doneText: "Our team will reach out to walk you through onboarding steps.",
  },
  partner: {
    title: "Become a partner",
    subtitle: "Property managers, estates, and short-let hosts can partner with Castiel.",
    cta: "Send inquiry",
    doneTitle: "Inquiry received",
    doneText: "Thanks for reaching out. We will follow up about partnering together.",
  },
  contact: {
    title: "Contact Castiel",
    subtitle: "Ask us anything about bookings, areas, or working with us.",
    cta: "Send message",
    doneTitle: "Message sent",
    doneText: "We have received your message and will reply shortly.",
  },
};

export function SimpleActionModal({
  mode,
  onClose,
}: {
  mode: ActionModalMode;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setError(null);
    setDone(false);
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, onClose]);

  if (!mode) return null;
  const meta = MODAL_META[mode];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode !== "signin" && name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (contact.trim().length < 5) {
      setError(
        mode === "signin"
          ? "Enter your email address or phone number."
          : "Enter a valid phone number or email address."
      );
      return;
    }
    setError(null);
    setDone(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1620]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="action-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] rounded-2xl border border-[#dfe4ec] bg-white p-6 shadow-[0_28px_70px_-20px_rgba(15,22,32,0.32)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="action-modal-title"
              className="font-display text-[21px] font-semibold tracking-[-0.02em] text-[#0f1620]"
            >
              {done ? meta.doneTitle : meta.title}
            </h2>
            <p className="mt-1 text-[13.5px] text-[#4a5462]">
              {done ? meta.doneText : meta.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#e3e7ee] bg-white text-[#4a5462] transition-colors hover:bg-[#f7f8fa] hover:text-[#0f1620]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {done ? (
          <div className="mt-6">
            <div className="flex items-center gap-3 rounded-xl bg-[#f7f8fa] p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2c46d1] text-white">
                <Check className="h-4 w-4 stroke-[2.75]" />
              </span>
              <p className="text-[13.5px] text-[#0f1620]">
                {contact}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="castiel-btn mt-5 min-h-[46px] w-full cursor-pointer px-5 py-3 text-[14.5px] font-medium"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {mode !== "signin" && (
              <div>
                <label
                  htmlFor="action-name"
                  className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                >
                  Full name
                </label>
                <input
                  id="action-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 text-[14px] text-[#0f1620] placeholder:text-[#7a8494] focus:border-[#2c46d1] focus:outline-none focus:ring-2 focus:ring-[#2c46d1]/20"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="action-contact"
                className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
              >
                {mode === "signin" ? "Email or phone number" : "Phone number or email"}
              </label>
              <input
                id="action-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={mode === "signin" ? "you@example.com" : "0803 000 0000"}
                className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 text-[14px] text-[#0f1620] placeholder:text-[#7a8494] focus:border-[#2c46d1] focus:outline-none focus:ring-2 focus:ring-[#2c46d1]/20"
              />
            </div>

            {(mode === "cleaner" || mode === "partner" || mode === "contact") && (
              <div>
                <label
                  htmlFor="action-details"
                  className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                >
                  {mode === "cleaner"
                    ? "Preferred area & availability"
                    : mode === "partner"
                    ? "Company or property details"
                    : "Message"}
                </label>
                <textarea
                  id="action-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={
                    mode === "cleaner"
                      ? "e.g. Ikeja, weekdays and Saturdays"
                      : "Share a few quick details..."
                  }
                  className="w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 py-2.5 text-[14px] text-[#0f1620] placeholder:text-[#7a8494] focus:border-[#2c46d1] focus:outline-none focus:ring-2 focus:ring-[#2c46d1]/20"
                />
              </div>
            )}

            {error && <p className="text-[12.5px] text-[#b42318]">{error}</p>}

            <button
              type="submit"
              className="castiel-btn min-h-[46px] w-full cursor-pointer px-5 py-3 text-[14.5px] font-medium"
            >
              {meta.cta}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
