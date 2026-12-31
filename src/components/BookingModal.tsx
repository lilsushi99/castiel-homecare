"use client";

import { FormEvent, useEffect, useState } from "react";
import { X, Check, ChevronRight } from "lucide-react";
import type { ServiceKey } from "./ServicesSection";

const AREAS = [
  "Alagbado",
  "Akure",
  "Ado-Ekiti",
  "Ikeja",
  "Yaba",
  "Lekki Phase 1",
  "Bodija",
];

const SERVICE_OPTIONS: Record<ServiceKey, { label: string }> = {
  recurring: { label: "Recurring home cleaning" },
  standard: { label: "One-time cleaning" },
  deep: { label: "Deep cleaning" },
  move: { label: "Move-in or move-out cleaning" },
};

const SIZES = ["1 bedroom", "2 bedrooms", "3 bedrooms", "4+ bedroom duplex"];

export function BookingModal({
  open,
  initialService = "standard",
  onClose,
}: {
  open: boolean;
  initialService?: ServiceKey;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("Alagbado");
  const [service, setService] = useState<ServiceKey>(initialService);
  const [size, setSize] = useState("2 bedrooms");
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  });
  const [errors, setErrors] = useState<{ name?: string; phone?: string; date?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    setService(initialService);
  }, [initialService, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; date?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Enter your full name so your cleaner knows who to ask for.";
    }
    if (phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Enter a valid phone number (at least 10 digits).";
    }
    if (!date) {
      nextErrors.date = "Choose your preferred cleaning date.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setConfirmedRef(`CST-${Math.floor(1000 + Math.random() * 9000)}`);
    }, 420);
  };

  const resetAndClose = () => {
    setConfirmedRef(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1620]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-2xl border border-[#dfe4ec] bg-white p-6 shadow-[0_28px_70px_-20px_rgba(15,22,32,0.32)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0f1620]"
            >
              {confirmedRef ? "Cleaning request received" : "Request a cleaner"}
            </h2>
            <p className="mt-1 text-[13.5px] text-[#4a5462]">
              {confirmedRef
                ? "We are matching you with a cleaner near your area."
                : "Takes a few minutes. Pricing is confirmed before we assign someone."}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close booking form"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#e3e7ee] bg-white text-[#4a5462] transition-colors hover:bg-[#f7f8fa] hover:text-[#0f1620]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {confirmedRef ? (
          <div className="mt-6">
            <div className="rounded-xl bg-[#f7f8fa] p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2c46d1] text-white">
                  <Check className="h-4 w-4 stroke-[2.75]" />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-[#0f1620]">
                    Reference {confirmedRef}
                  </p>
                  <p className="text-[13px] text-[#4a5462]">
                    {SERVICE_OPTIONS[service].label} · {size}
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-[#e3e7ee] pt-4 text-[13.5px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#4a5462]">Name</dt>
                  <dd className="font-medium text-[#0f1620]">{name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#4a5462]">Area</dt>
                  <dd className="font-medium text-[#0f1620]">{area}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#4a5462]">Preferred date</dt>
                  <dd className="tabular-nums font-medium text-[#0f1620]">{date}</dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={resetAndClose}
              className="castiel-btn mt-6 min-h-[46px] w-full cursor-pointer px-5 py-3 text-[14.5px] font-medium"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                >
                  Full name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="Tunde Bello"
                  className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 text-[14px] text-[#0f1620] placeholder:text-[#7a8494] focus:border-[#2c46d1] focus:outline-none focus:ring-2 focus:ring-[#2c46d1]/20"
                />
                {errors.name && (
                  <p className="mt-1 text-[12px] text-[#b42318]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                >
                  Phone number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  placeholder="0803 000 0000"
                  className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 text-[14px] text-[#0f1620] placeholder:text-[#7a8494] focus:border-[#2c46d1] focus:outline-none focus:ring-2 focus:ring-[#2c46d1]/20"
                />
                {errors.phone && (
                  <p className="mt-1 text-[12px] text-[#b42318]">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-area"
                  className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                >
                  Area
                </label>
                <select
                  id="booking-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3 text-[14px] text-[#0f1620] focus:border-[#2c46d1] focus:outline-none focus:ring-2 focus:ring-[#2c46d1]/20"
                >
                  {AREAS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                >
                  Preferred date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
                  }}
                  className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3 tabular-nums text-[14px] text-[#0f1620] focus:border-[#2c46d1] focus:outline-none focus:ring-2 focus:ring-[#2c46d1]/20"
                />
                {errors.date && (
                  <p className="mt-1 text-[12px] text-[#b42318]">{errors.date}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-service"
                  className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                >
                  Service
                </label>
                <select
                  id="booking-service"
                  value={service}
                  onChange={(e) => setService(e.target.value as ServiceKey)}
                  className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3 text-[14px] text-[#0f1620] focus:border-[#2c46d1] focus:outline-none focus:ring-2 focus:ring-[#2c46d1]/20"
                >
                  {(Object.entries(SERVICE_OPTIONS) as [ServiceKey, { label: string }][]).map(
                    ([k, v]) => (
                      <option key={k} value={k}>
                        {v.label}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-size"
                  className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                >
                  Apartment size
                </label>
                <select
                  id="booking-size"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3 text-[14px] text-[#0f1620] focus:border-[#2c46d1] focus:outline-none focus:ring-2 focus:ring-[#2c46d1]/20"
                >
                  {SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="castiel-btn mt-2 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 px-5 py-3 text-[15px] font-medium disabled:opacity-75"
            >
              {submitting ? "Sending request..." : "Request a cleaner"}
              {!submitting && <ChevronRight className="h-4 w-4" />}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
