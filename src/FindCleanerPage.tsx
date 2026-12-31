"use client";

import { useState, type ReactNode } from "react";
import { Navbar } from "./components/Navbar";
import { FaqSection } from "./components/FaqSection";
import { FooterSection } from "./components/FooterSection";
import { RequestChat } from "./components/booking/RequestChat";
import { NextSteps } from "./components/booking/NextSteps";

const BOOKING_FAQS = [
  {
    question: "How do I request a cleaner?",
    answer:
      "Answer the questions above about your home, cleaning needs and preferred visit. You can edit any answer in Your request. After we find a cleaner, you will be asked to log in to confirm your booking. This preview does not send a real request yet.",
  },
  {
    question: "Can I change an answer?",
    answer:
      "Yes. Select an answered tile in Your request, or select your reply in the chat. Your other answers stay saved. On your phone, expand Your request above the chat to see the tiles.",
  },
  {
    question: "When is my booking confirmed?",
    answer:
      "[CONFIRM] The exact confirmation and payment policy will be added here. Completing this request alone does not confirm a booking.",
  },
  {
    question: "What if a cleaner is not available?",
    answer:
      "We will let you know that we are still looking and use your chosen contact method for an update. [CONFIRM] Follow-up times and availability by area.",
  },
  {
    question: "Can I reschedule or cancel?",
    answer:
      "[CONFIRM] Rescheduling notice, cancellation deadlines and any fees.",
  },
  {
    question: "Do I need to provide cleaning supplies?",
    answer:
      "[CONFIRM] Whether your cleaner brings equipment and supplies, and any items you need to provide.",
  },
];
export default function FindCleanerPage({ pixels }: { pixels: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="booking-page min-h-screen bg-[#f7f8fa] text-[#0f1620]">
      <Navbar />
      <main id="top">
        <div className={`booking-hero ${paused ? "pixels-paused" : ""}`}>
          {pixels}
          <div className="booking-title">
            <h1>Find a cleaner</h1>
            <p>
              Answer a few quick questions and we will match you
              <br className="hidden sm:block" /> with a cleaner near you.
            </p>
          </div>
        </div>
        <div className="booking-content">
          <RequestChat
            paused={paused}
            onToggleMotion={() => setPaused(!paused)}
          />
          <NextSteps paused={paused} />
        </div>
        <FaqSection
          onContact={() => window.location.assign("/company/contact")}
          items={BOOKING_FAQS}
        />
      </main>
      <FooterSection />
    </div>
  );
}
