"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, ArrowUpRight } from "lucide-react";
import { CastielMark } from "./BrandMark";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "./ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";

const links = [
  ["/", "Home"],
  ["/find-a-cleaner", "Find a cleaner"],
  ["/for-cleaners", "For cleaners"],
  ["/company", "Company"],
  ["/become-a-partner", "Become a partner"],
];
export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [signIn, setSignIn] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigation = links.map(([href, title]) => (
    <Link
      key={href}
      href={href}
      className={title === "For cleaners" ? "nav-cleaner-link" : undefined}
      onClick={() => setOpen(false)}
      aria-current={
        path === href || (href === "/company" && path.startsWith("/company/"))
          ? "page"
          : undefined
      }
    >
      {title}
      {title === "For cleaners" && (
        <span className="hiring-tag">We’re hiring</span>
      )}
    </Link>
  ));
  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <header className="castiel-navbar site-nav">
        <div className="nav-inner">
          <Link href="/" className="brand-link" aria-label="Castiel home">
            <CastielMark className="h-9 w-9 rounded-lg" />
            <span className="font-display">Castiel</span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation}
          </nav>
          <button
            className="dashboard-button nav-signin"
            onClick={() => setSignIn(true)}
          >
            Dashboard
          </button>
          <button
            className="mobile-menu-trigger"
            aria-label="Open menu"
            ref={trigger}
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          className="castiel-mobile-menu"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
        >
          <SheetTitle>Explore Castiel</SheetTitle>
          <SheetDescription>
            More time for your day. A little help for your home.
          </SheetDescription>
          <nav aria-label="Mobile navigation" className="mobile-nav-links">
            {navigation}
          </nav>
          <button
            className="dashboard-button"
            onClick={() => {
              setOpen(false);
              setSignIn(true);
            }}
          >
            Dashboard
          </button>
        </SheetContent>
      </Sheet>
      <Dialog open={signIn} onOpenChange={setSignIn}>
        <DialogContent className="site-dialog">
          <DialogTitle>Dashboard login preview</DialogTitle>
          <DialogDescription>
            Account access is a preview. Start a cleaner request to try the mock
            sign-in flow. No password is collected and no account is created.
          </DialogDescription>
          <Link
            href="/find-a-cleaner#request"
            className="dashboard-button"
            onClick={() => setSignIn(false)}
          >
            Continue to my request <ArrowUpRight size={17} />
          </Link>
        </DialogContent>
      </Dialog>
    </>
  );
}
