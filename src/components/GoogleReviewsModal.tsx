"use client";

import { useEffect } from "react";
import { X, Star, ExternalLink } from "lucide-react";
import { GoogleMark } from "./BrandMark";

export function GoogleReviewsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1620]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="google-reviews-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] rounded-2xl border border-[#dfe4ec] bg-white p-6 shadow-[0_28px_70px_-20px_rgba(15,22,32,0.32)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e3e7ee] bg-[#f7f8fa]">
              <GoogleMark className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="google-reviews-title"
                className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#0f1620]"
              >
                Castiel on Google
              </h2>
              <p className="text-[13px] text-[#4a5462]">
                Google Business Profile
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Google reviews"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#e3e7ee] bg-white text-[#4a5462] transition-colors hover:bg-[#f7f8fa] hover:text-[#0f1620]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 rounded-xl bg-[#f7f8fa] p-5">
          <div className="flex items-center gap-1" aria-label="5 stars">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="h-4 w-4 fill-[#d99014] text-[#d99014]" />
            ))}
          </div>
          <p className="mt-2 font-display text-[18px] font-semibold text-[#0f1620]">
            4,000+ reviews on Google
          </p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#4a5462]">
            [CONFIRM: Link your verified Google Business Profile URL here before launch so visitors can read live customer reviews directly on Google.]
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] cursor-pointer rounded-[9px] border border-[#dfe4ec] bg-white px-4 py-2 text-[14px] font-medium text-[#0f1620] transition-colors hover:bg-[#f7f8fa]"
          >
            Close
          </button>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Castiel+Cleaning"
            target="_blank"
            rel="noopener noreferrer"
            className="castiel-btn inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-4 py-2 text-[14px] font-medium"
          >
            Open Google profile
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
