import type { Metadata } from "next";
import { LegalPage } from "@/src/components/LegalPage";
export const metadata: Metadata = {
  title: "Terms of service — Castiel",
  description:
    "Terms information for the Castiel preview. Final service terms are awaiting confirmation.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};
export default function Page() {
  return <LegalPage terms />;
}
