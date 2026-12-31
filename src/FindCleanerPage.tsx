import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { FaqSection } from "./components/FaqSection";
import { FooterSection } from "./components/FooterSection";
import {
  SimpleActionModal,
  type ActionModalMode,
} from "./components/SimpleActionModal";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./components/ui/dialog";
import { RequestChat } from "./components/booking/RequestChat";
import { NextSteps } from "./components/booking/NextSteps";
import "./booking.css";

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
function PixelBand({ paused }: { paused: boolean }) {
  return (
    <div
      className={`booking-pixels ${paused ? "pixels-paused" : ""}`}
      aria-hidden="true"
    >
      {Array.from({ length: 200 }, (_, i) => {
        const row = Math.floor(i / 40);
        const column = i % 40;
        const random = ((i * 73 + row * 37 + i * i * 19 + 17) % 101) / 101;
        const visible = random > row * 0.21;
        return (
          <span
            key={i}
            className={visible && i % 17 === 0 ? "pixel-breathe" : ""}
            style={{
              gridColumn: column + 1,
              gridRow: row + 1,
              opacity: visible ? 0.18 + random * 0.32 : 0,
              backgroundColor: ["#b4c8f5", "#d5defc", "#c3d7f5", "#e2eafa"][
                (i + row) % 4
              ],
              animationDelay: `${(i % 7) * -0.8}s`,
            }}
          />
        );
      })}
    </div>
  );
}
export default function FindCleanerPage() {
  const [actionModal, setActionModal] = useState<ActionModalMode>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const previous = document.title;
    document.title = "Find a cleaner — Castiel";
    return () => {
      document.title = previous;
    };
  }, []);
  const onAction = (mode: ActionModalMode) =>
    mode === "signin" ? setAuthOpen(true) : setActionModal(mode);
  return (
    <div className="booking-page min-h-screen bg-[#f7f8fa] text-[#0f1620]">
      <Navbar onAction={onAction} booking />
      <main id="top">
        <div className="booking-hero">
          <PixelBand paused={paused} />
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
          onContact={() => setActionModal("contact")}
          items={BOOKING_FAQS}
        />
      </main>
      <FooterSection
        homeLinkPrefix="/"
        onRequestCleaner={() => {
          document
            .getElementById("request")
            ?.scrollIntoView({ behavior: "instant", block: "start" });
          document
            .querySelector<HTMLElement>(
              ".chat-input-area input, .chat-input-area button, .matching-card",
            )
            ?.focus({ preventScroll: true });
        }}
        onBecomeCleaner={() => setActionModal("cleaner")}
        onContact={() => setActionModal("contact")}
      />
      <SimpleActionModal
        mode={actionModal}
        onClose={() => setActionModal(null)}
      />
      <Dialog open={authOpen} onOpenChange={setAuthOpen}>
        <DialogContent className="booking-dialog">
          <DialogTitle>Sign in is coming soon</DialogTitle>
          <DialogDescription>
            Account access is not available in this preview. You can complete
            your request now; it will stay saved on this browser.
          </DialogDescription>
          <button
            className="castiel-btn min-h-11 px-5"
            onClick={() => setAuthOpen(false)}
          >
            Back to my request
          </button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
