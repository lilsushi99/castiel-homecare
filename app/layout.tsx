import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { siteOrigin } from "@/src/lib/site";
import "@/src/index.css";
import "@/src/site.css";
import "@/src/footer.css";
import "@/src/fixes.css";

// Exact existing WOFF2 files: no font substitution, build-time Google fetch or browser hotlink.
const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-latin-standard-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});
const outfit = localFont({
  src: "./fonts/outfit-latin-wght-normal.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: "Castiel — Let us handle the cleaning",
  description:
    "Castiel connects busy people with cleaners they can count on. Request a cleaner, get matched, pay, and come home to a clean apartment.",
  icons: { icon: "/icon.png" },
  openGraph: { type: "website", siteName: "Castiel" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#f7f8fa" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${outfit.variable}`}>
      <body className="bg-[#f7f8fa] text-[#0f1620] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
