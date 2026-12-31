"use client";

import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  House,
  UserRound,
  MapPin,
  CalendarDays,
  BellRing,
  CreditCard,
} from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { CastielMark } from "../BrandMark";

const MeshGradient = lazy(() =>
  import("@paper-design/shaders-react").then((module) => ({
    default: module.MeshGradient,
  })),
);
const CARDS = [
  {
    title: "Send your request",
    text: "Tell us about your home and the clean you need.",
    tone: "blue",
    colors: ["#f1f5ff", "#c6dcff", "#4a7bec", "#6975db"],
  },
  {
    title: "We review it",
    text: "We check the details so nothing gets missed.",
    tone: "green",
    colors: ["#f2faf5", "#d2efdc", "#81cba0", "#b9e6b2"],
  },
  {
    title: "We pair you with a cleaner",
    text: "We look for the right cleaner for your home.",
    tone: "pink",
    colors: ["#fff4f9", "#f2d7e9", "#dfa0ce", "#c1b5e7"],
  },
  {
    title: "See the profile",
    text: "Get to know your cleaner before confirming your visit.",
    tone: "violet",
    colors: ["#f5f3ff", "#d7cff5", "#a391dc", "#c0b4ef"],
  },
  {
    title: "Make payment",
    text: "Review the confirmed price before paying for your clean.",
    tone: "teal",
    colors: ["#f1fafb", "#c4e7e6", "#71b9bc", "#b2ddd3"],
  },
  {
    title: "Your cleaner arrives",
    text: "A knock at the door. A little more time for you.",
    tone: "amber",
    colors: ["#fffaf0", "#f5e5bd", "#edc36a", "#f3d9a5"],
  },
];

class ShaderFallback extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export function Gradient({
  colors,
  quiet = false,
}: {
  colors: string[];
  quiet?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        // Keep the CSS fallback when WebGL is unavailable (including low-power browsers).
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2");
        if (gl) {
          gl.getExtension("WEBGL_lose_context")?.loseContext();
          setVisible(true);
        }
        observer.disconnect();
      },
      { rootMargin: "100px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="process-gradient" aria-hidden="true">
      {visible && (
        <ShaderFallback>
          <Suspense fallback={null}>
            <MeshGradient
              colors={colors}
              speed={quiet ? 0 : 0.2}
              distortion={0.6}
              swirl={0.35}
              grainMixer={0.08}
              style={{ width: "100%", height: "100%" }}
            />
          </Suspense>
        </ShaderFallback>
      )}
    </div>
  );
}

function RequestVisual() {
  return (
    <div className="mini-request floating-piece">
      <div className="mini-header">
        <CastielMark className="h-4 w-4" />
        <strong>Your request</strong>
        <span className="mini-check">
          <Check size={12} />
        </span>
      </div>
      <div className="mini-detail">
        <MapPin size={14} />
        <span>Home in Ikeja</span>
      </div>
      <div className="mini-detail">
        <House size={14} />
        <span>2-bedroom flat</span>
      </div>
      <div className="mini-detail">
        <CalendarDays size={14} />
        <span>One-time cleaning</span>
      </div>
      <div className="mini-sent">
        Request ready
        <Check size={13} />
      </div>
    </div>
  );
}
function ReviewVisual({ quiet }: { quiet: boolean }) {
  return (
    <div className="mini-review floating-piece">
      <strong>A closer look at your request</strong>
      {[
        "Location and coverage",
        "Cleaning requirements",
        "Your preferred time",
      ].map((text, i) => (
        <div className="mini-review-row" key={text}>
          <motion.span
            initial={quiet ? false : { opacity: 0.3 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: quiet ? 0 : i * 0.3, duration: 0.2 }}
          >
            <Check size={13} />
          </motion.span>
          {text}
        </div>
      ))}
    </div>
  );
}
function PairVisual() {
  return (
    <div className="mini-pair">
      <div className="pair-label floating-piece">
        <House size={28} />
        <span>Your home</span>
      </div>
      <div className="pair-connector">
        <span />
        <Check size={14} />
        <span />
      </div>
      <div className="pair-label floating-piece">
        <UserRound size={28} />
        <span>Your cleaner</span>
      </div>
      <div className="pair-caption">A clean that fits.</div>
    </div>
  );
}
function ProfileVisual() {
  return (
    <div className="profile-scene">
      <div className="mini-profile floating-piece">
        <div className="profile-top">
          <div className="profile-avatar">
            <UserRound size={32} />
          </div>
          <div>
            <strong>Meet your cleaner</strong>
            <p>Your home’s next helping hand</p>
          </div>
        </div>
        <div className="profile-fields">
          <span>Profile</span>
          <span>Cleaning experience</span>
          <span>Booking details</span>
        </div>
        <div className="profile-actions">
          <span>View profile</span>
          <span>
            Review your cleaner
            <CreditCard size={13} />
          </span>
        </div>
      </div>
      <div className="profile-note floating-piece">
        <ShieldIcon />
        <span>
          You’re in control.
          <br />
          <strong>Review before you confirm.</strong>
        </span>
      </div>
    </div>
  );
}
function ShieldIcon() {
  return (
    <svg width="25" height="28" viewBox="0 0 25 28" fill="none">
      <path
        d="M12.5 2 23 6v8c0 6-10.5 12-10.5 12S2 20 2 14V6L12.5 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="m8 13 3 3 6-6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function ArrivalVisual() {
  return (
    <div className="arrival-scene">
      <div className="mini-door">
        <div className="door-panel">
          <span />
        </div>
        <div className="door-mat" />
      </div>
      <div className="arrival-notification floating-piece">
        <span className="arrival-bell">
          <BellRing size={18} />
        </span>
        <div>
          <strong>Your cleaner has arrived</strong>
          <p>Time for a fresher home.</p>
        </div>
        <span className="notification-time">now</span>
      </div>
    </div>
  );
}
export function NextSteps({ paused }: { paused: boolean }) {
  const reduced = useReducedMotion();
  return (
    <section
      className="next-steps"
      aria-labelledby="next-heading"
      id="how-it-works"
    >
      <div className="next-heading">
        <h2 id="next-heading">What happens next</h2>
        <p>From a few details to a freshly cleaned home.</p>
      </div>
      <div className="process-grid">
        {CARDS.map((card, i) => (
          <article
            className={`process-card process-${card.tone}`}
            key={card.title}
          >
            <div className="process-copy">
              <span className="square-tag" aria-hidden="true" />
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
            <div className="process-visual" aria-hidden="true">
              <Gradient colors={card.colors} quiet={!!reduced || paused} />
              {i === 0 ? (
                <RequestVisual />
              ) : i === 1 ? (
                <ReviewVisual quiet={!!reduced || paused} />
              ) : i === 2 ? (
                <PairVisual />
              ) : i === 3 ? (
                <ProfileVisual />
              ) : i === 4 ? (
                <div className="mini-payment floating-piece">
                  <CreditCard size={30} />
                  <strong>Your clean</strong>
                  <span>Price: [CONFIRM]</span>
                  <span className="mini-payment-action">Review payment</span>
                </div>
              ) : (
                <ArrivalVisual />
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="process-footnote">
        Illustrations show the booking steps. Cleaner availability is confirmed
        after we review your request.
        <ArrowRight size={14} aria-hidden="true" />
      </p>
    </section>
  );
}
