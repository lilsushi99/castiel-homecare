"use client";

import { useRef, useState } from "react";
import { Menu } from "lucide-react";
import { CastielMark } from "./BrandMark";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "./ui/sheet";
import type { ActionModalMode } from "./SimpleActionModal";

export function Navbar({
  onAction,
  booking = false,
}: {
  onAction: (mode: ActionModalMode) => void;
  booking?: boolean;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      {/* 1. NAVBAR */}
      <header className="castiel-navbar sticky top-0 z-40">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          <a
            href="/"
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
              href="/find-a-cleaner"
              aria-current={booking ? "page" : undefined}
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0f1620]"
            >
              Find a cleaner
            </a>
            <a
              href="/#for-cleaners"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0f1620]"
            >
              For cleaners
            </a>
            <a
              href="/#company"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0f1620]"
            >
              Company
            </a>
            <button
              type="button"
              onClick={() => onAction("partner")}
              className="shrink-0 cursor-pointer whitespace-nowrap transition-colors hover:text-[#0f1620]"
            >
              Become a partner
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onAction("signin")}
              className="hidden min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-[9px] border border-[#dfe4ec] bg-white px-4 py-2 text-[14px] font-medium text-[#0f1620] transition-colors hover:bg-[#eef0f3] md:inline-flex md:items-center"
            >
              Sign in
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              ref={menuButton}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[9px] border border-[#dfe4ec] bg-white text-[#0f1620] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent
          className="castiel-mobile-menu"
          side="right"
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            menuButton.current?.focus();
          }}
        >
          <SheetTitle className="font-display text-xl">Castiel</SheetTitle>
          <SheetDescription>
            Find a cleaner or learn about Castiel.
          </SheetDescription>
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-2 mt-6"
          >
            <a
              href="/find-a-cleaner"
              aria-current={booking ? "page" : undefined}
            >
              Find a cleaner
            </a>
            <a href="/#for-cleaners">For cleaners</a>
            <a href="/#company">Company</a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onAction("partner");
              }}
            >
              Become a partner
            </button>
          </nav>
          <div className="mt-auto space-y-3">
            <button
              className="min-h-[46px] w-full rounded-[9px] border border-[#dfe4ec] bg-white px-4 py-2.5 text-[14.5px] font-medium hover:bg-[#eef0f3]"
              onClick={() => {
                setMobileMenuOpen(false);
                onAction("signin");
              }}
            >
              Sign in
            </button>
            <a
              href="/find-a-cleaner"
              className="castiel-btn flex min-h-[46px] w-full items-center justify-center px-4 py-2.5 text-[14.5px] font-medium"
            >
              Request a cleaner
            </a>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
