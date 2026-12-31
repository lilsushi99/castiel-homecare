import type { Metadata } from "next";
import { LegalPage } from "@/src/components/LegalPage";
export const metadata: Metadata = {
  title: "Privacy policy — Castiel",
  description:
    "Privacy information for the Castiel preview. Final policy details are awaiting confirmation.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};
export default function Page() {
  return <LegalPage />;
}
