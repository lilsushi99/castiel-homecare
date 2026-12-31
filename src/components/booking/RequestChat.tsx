"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUp,
  ArrowRight,
  ArrowLeft,
  Check,
  ChevronDown,
  MapPin,
  House,
  BedDouble,
  CalendarDays,
  Phone,
  Repeat2,
  Brush,
  Pencil,
  ShieldCheck,
  RotateCcw,
  Pause,
  Play,
} from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { CastielMark } from "../BrandMark";
import { Input } from "../ui/input";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "../ui/dialog";
import { RoomIllustration } from "./RoomIllustration";
import {
  CHOICES,
  QUESTIONS,
  TIMES,
  SERVICES,
  MATCH_STAGES,
  displayAnswer,
  firstMissing,
  readDraft,
  saveDraft,
  stepsFor,
  todayISO,
  validateAnswer,
  requestMatch,
  type Answers,
  type AnswerKey,
  type MatchResult,
  type MatchStage,
} from "../../lib/booking";

const TILE_CONFIG = [
  { key: "address", label: "Location", empty: "Street and area", Icon: MapPin },
  { key: "home", label: "Home type", empty: "Your kind of home", Icon: House },
  {
    key: "bedrooms",
    label: "Bedrooms",
    empty: "Room to get it right",
    Icon: BedDouble,
  },
  {
    key: "service",
    label: "Cleaning",
    empty: "The clean you need",
    Icon: Brush,
  },
  {
    key: "frequency",
    label: "Frequency",
    empty: "How often we visit",
    Icon: Repeat2,
  },
  {
    key: "date",
    label: "Date and time",
    empty: "A time that suits you",
    Icon: CalendarDays,
  },
  { key: "channel", label: "Contact", empty: "How to reach you", Icon: Phone },
] as const;

export function RequestChat({
  paused,
  onToggleMotion,
}: {
  paused: boolean;
  onToggleMotion: () => void;
}) {
  const [answers, setAnswers] = useState<Answers>({});
  const [draftReady, setDraftReady] = useState(false);
  const [editing, setEditing] = useState<AnswerKey | null>(null);
  const [draft, setDraft] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [typing, setTyping] = useState(true);
  const [readyQuestion, setReadyQuestion] = useState<AnswerKey | null>(null);
  const matchCardRef = useCallback((node: HTMLDivElement | null) => {
    node?.focus({ preventScroll: true });
  }, []);
  const [expanded, setExpanded] = useState(false);
  const [storageOK, setStorageOK] = useState(true);
  const [phase, setPhase] = useState<"chat" | "matching" | "result">("chat");
  const [matchStage, setMatchStage] = useState<MatchStage>(MATCH_STAGES[0]);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [resultOpen, setResultOpen] = useState(false);
  const [placeholder, setPlaceholder] = useState("");
  const [demoOutcome, setDemoOutcome] = useState<"matched" | "pending">(
    "matched",
  );
  const [resetOpen, setResetOpen] = useState(false);
  const [flight, setFlight] = useState<{
    text: string;
    x: number;
    y: number;
    toX: number;
    toY: number;
  } | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputAreaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const focusNext = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const reducedMotion = useReducedMotion();
  const quiet = reducedMotion || paused;
  const steps = stepsFor(answers);
  const active = editing ?? firstMissing(answers);
  const complete = steps.filter(
    (key) => answers[key] && !validateAnswer(key, answers[key]!, answers.time),
  ).length;

  useEffect(() => {
    setAnswers(readDraft());
    setDraftReady(true);
  }, []);
  useEffect(() => {
    if (draftReady) setStorageOK(saveDraft(answers));
  }, [answers, draftReady]);
  useEffect(() => () => abortRef.current?.abort(), []);
  useEffect(() => {
    setDraft(active ? (answers[active] ?? "") : "");
    setTime(answers.time ?? "");
    setError("");
    if (!active) {
      setTyping(false);
      return;
    }
    setTyping(true);
    const timer = setTimeout(
      () => {
        setReadyQuestion(active);
        setTyping(false);
      },
      quiet ? 120 : 550,
    );
    return () => clearTimeout(timer);
  }, [active, editing]);
  useEffect(() => {
    if (logRef.current)
      logRef.current.scrollTo({
        top: logRef.current.scrollHeight,
        behavior: quiet ? "instant" : "smooth",
      });
    if (!typing && (!active || readyQuestion === active) && focusNext.current) {
      inputAreaRef.current
        ?.querySelector<HTMLElement>("input, button")
        ?.focus({ preventScroll: true });
      focusNext.current = false;
    }
  }, [typing, active, readyQuestion, phase, quiet, expanded]);

  function edit(key: AnswerKey) {
    abortRef.current?.abort();
    setPhase("chat");
    setResult(null);
    setResultOpen(false);
    setEditing(key);
    setExpanded(false);
    focusNext.current = true;
  }
  async function startMatch(next: Answers) {
    if (firstMissing(next)) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setPhase("matching");
    setResult(null);
    setResultOpen(false);
    setPlaceholder("");
    try {
      const outcome = await requestMatch(next, {
        signal: controller.signal,
        onStage: setMatchStage,
        demoOutcome,
      });
      if (controller.signal.aborted) return;
      setResult(outcome);
      setPhase("result");
      setResultOpen(true);
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(
        err instanceof Error
          ? err.message
          : "We could not finish. Your answers are saved. Please try again.",
      );
      setPhase("chat");
    }
  }
  function answer(value: string, source?: HTMLElement) {
    if (!active) return;
    const problem = validateAnswer(active, value, time);
    if (problem) {
      setError(problem);
      inputAreaRef.current?.querySelector("input")?.focus();
      return;
    }
    const wasEditing = editing !== null;
    const next = {
      ...answers,
      [active]: value.trim(),
      ...(active === "date" ? { time } : {}),
    };
    if (active === "service" && value !== SERVICES[0]) delete next.frequency;
    if (!quiet && source && window.innerWidth >= 768) {
      const tileKey = active === "phone" ? "channel" : active;
      const target = stageRef.current?.querySelector(
        `[data-tile="${tileKey}"]`,
      );
      if (target) {
        const from = source.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        setFlight({
          text: value.trim(),
          x: from.left + 12,
          y: from.top,
          toX: to.left + 16,
          toY: to.top + 42,
        });
      }
    }
    setAnswers(next);
    setEditing(null);
    setError("");
    focusNext.current = true;
    if (!firstMissing(next) && !wasEditing) void startMatch(next);
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    answer(draft, e.currentTarget.querySelector("input") ?? undefined);
  }
  function reset() {
    abortRef.current?.abort();
    setAnswers({});
    setEditing(null);
    setPhase("chat");
    setResult(null);
    setResultOpen(false);
    setResetOpen(false);
    setExpanded(false);
    setDraft("");
    setTime("");
    setError("");
    focusNext.current = true;
  }
  const pendingText = `We are still looking. We will reach you ${answers.channel === "Phone call" ? "by phone" : "on WhatsApp"}.`;
  const resultTitle =
    result?.status === "matched" ? "We have found you a cleaner." : pendingText;

  function renderTiles() {
    return (
      <div className="request-tiles" id="request-tiles">
        {TILE_CONFIG.map(({ key, label, empty, Icon }) => {
          const oneVisit =
            key === "frequency" &&
            answers.service &&
            answers.service !== SERVICES[0];
          const value = oneVisit ? "One visit" : displayAnswer(key, answers);
          return (
            <div
              key={key}
              data-tile={key}
              className={`request-tile ${value ? "is-filled" : ""} ${key === "address" ? "tile-wide" : ""} ${active === key ? "is-current" : ""}`}
            >
              <button
                className="tile-edit"
                disabled={!value || !!oneVisit}
                onClick={() => edit(key)}
                aria-label={`Edit ${label.toLowerCase()}${value ? `: ${value}` : ""}`}
              >
                <span className="tile-label">
                  <Icon size={15} aria-hidden="true" />
                  {label}
                  {value && !oneVisit && (
                    <Pencil
                      className="tile-pencil"
                      size={12}
                      aria-hidden="true"
                    />
                  )}
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={value}
                    className={`tile-value ${value ? "" : "tile-empty"}`}
                    initial={quiet ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={quiet ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {value || empty}
                  </motion.span>
                </AnimatePresence>
              </button>
              {key === "channel" && answers.phone && (
                <button
                  className="tile-phone"
                  onClick={() => edit("phone")}
                  aria-label={`Edit phone number: ${answers.phone}`}
                >
                  {answers.phone}
                  <Pencil size={12} aria-hidden="true" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <>
      <section
        ref={stageRef}
        id="request"
        className={`booking-stage ${phase !== "chat" ? "stage-matching" : ""}`}
        aria-label="Request a cleaner"
      >
        <RoomIllustration />
        <AnimatePresence mode="wait" initial={false}>
          {phase === "chat" ? (
            <motion.div
              key="chat"
              className="request-workspace"
              initial={quiet ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={quiet ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <aside
                className={`request-dashboard ${expanded ? "is-expanded" : ""}`}
                aria-label="Your request summary"
              >
                <div className="dashboard-heading">
                  <div>
                    <h2>Your request</h2>
                    <p>A little detail. A cleaner home.</p>
                  </div>
                  <span
                    className="request-count"
                    aria-label={`${complete} of ${steps.length} answers completed`}
                  >
                    {complete}
                    <span>/{steps.length}</span>
                  </span>
                </div>
                <div
                  className="request-progress"
                  role="progressbar"
                  aria-label="Request progress"
                  aria-valuemin={0}
                  aria-valuemax={steps.length}
                  aria-valuenow={complete}
                >
                  <span
                    style={{ width: `${(complete / steps.length) * 100}%` }}
                  />
                </div>
                <button
                  className="summary-toggle"
                  aria-expanded={expanded}
                  aria-controls="request-tiles"
                  onClick={() => setExpanded(!expanded)}
                >
                  <span>
                    Your request{" "}
                    <span className="summary-count">
                      {complete} of {steps.length} answered
                    </span>
                  </span>
                  <ChevronDown size={17} aria-hidden="true" />
                </button>
                {renderTiles()}
                <p className="dashboard-hint">
                  <Pencil size={13} aria-hidden="true" />
                  Change an answer by selecting its tile.
                </p>
                <div className="request-saved">
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>
                    {storageOK
                      ? "Saved on this browser for 24 hours."
                      : "Browser storage is unavailable. Keep this tab open."}
                  </span>
                </div>
              </aside>

              <div className="chat-panel">
                <div className="chat-heading">
                  <span className="chat-avatar">
                    <CastielMark className="h-6 w-6" />
                  </span>
                  <div>
                    <h2>Castiel</h2>
                    <p>Let’s find the right clean for your home.</p>
                  </div>
                </div>
                <div
                  className="chat-log"
                  ref={logRef}
                  role="log"
                  aria-label="Booking conversation"
                  aria-live="polite"
                  aria-relevant="additions text"
                >
                  <div className="castiel-message intro-message">
                    A clean home starts here. A few quick questions and we’ll
                    take it from there.
                  </div>
                  {steps
                    .filter((key) => !!answers[key] && key !== editing)
                    .map((key) => (
                      <div className="chat-exchange" key={key}>
                        <p className="past-question">{QUESTIONS[key]}</p>
                        <button
                          className="customer-message"
                          onClick={() => edit(key)}
                          aria-label={`Change answer to ${QUESTIONS[key]}`}
                        >
                          {displayAnswer(key, answers)}
                          <Check size={13} aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  {editing && (
                    <div className="editing-notice">
                      Changing your{" "}
                      {TILE_CONFIG.find(
                        (tile) => tile.key === editing,
                      )?.label.toLowerCase() ?? "phone number"}
                      . Your other answers stay saved.
                      <button
                        onClick={() => {
                          setEditing(null);
                          focusNext.current = true;
                        }}
                      >
                        Cancel edit
                      </button>
                    </div>
                  )}
                  {active &&
                    (typing ? (
                      <div
                        className={`typing-dots ${quiet ? "is-quiet" : ""}`}
                        aria-label="Castiel is typing"
                      >
                        <span />
                        <span />
                        <span />
                      </div>
                    ) : (
                      <div
                        className="castiel-message current-question"
                        key={active}
                      >
                        {QUESTIONS[active]}
                        {active === "phone" && (
                          <span className="question-note">
                            Your number is used only for this booking.
                          </span>
                        )}
                        {active === "date" && (
                          <span className="question-note">
                            All visit times are in Nigeria time (WAT).
                          </span>
                        )}
                      </div>
                    ))}
                  {!active && (
                    <div className="castiel-message">
                      Everything is in place. Check your request, then we’ll
                      look for a cleaner.
                    </div>
                  )}
                </div>
                <div
                  className="chat-input-area"
                  ref={inputAreaRef}
                  aria-busy={typing}
                >
                  {!typing && active && CHOICES[active] && (
                    <div
                      className={`reply-choices ${active === "service" ? "service-choices" : ""}`}
                      role="group"
                      aria-label={QUESTIONS[active]}
                    >
                      {CHOICES[active]!.map((choice) => (
                        <button
                          key={choice}
                          onClick={(e) => answer(choice, e.currentTarget)}
                        >
                          {choice}
                          <ArrowRight size={15} aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}
                  {!typing && (active === "address" || active === "phone") && (
                    <form onSubmit={submit} noValidate>
                      <label className="field-label" htmlFor="booking-answer">
                        {active === "address"
                          ? "Street and area"
                          : "Phone number"}
                      </label>
                      <div
                        className={`message-composer ${error ? "has-error" : ""}`}
                      >
                        <Input
                          id="booking-answer"
                          name={active === "address" ? "street-address" : "tel"}
                          autoComplete={
                            active === "address" ? "street-address" : "tel"
                          }
                          type={active === "phone" ? "tel" : "text"}
                          inputMode={active === "phone" ? "tel" : "text"}
                          value={draft}
                          onChange={(e) => {
                            setDraft(e.target.value);
                            setError("");
                          }}
                          maxLength={active === "address" ? 180 : 30}
                          placeholder={
                            active === "address"
                              ? "e.g. 12 Allen Avenue, Ikeja…"
                              : "e.g. 0803 123 4567…"
                          }
                          aria-invalid={!!error}
                          aria-describedby={
                            error
                              ? "answer-error"
                              : active === "phone"
                                ? "phone-privacy"
                                : undefined
                          }
                        />
                        <button
                          type="submit"
                          className="castiel-btn"
                          aria-label="Send answer"
                        >
                          <ArrowUp size={19} aria-hidden="true" />
                        </button>
                      </div>
                      {active === "phone" && (
                        <p id="phone-privacy" className="input-note">
                          Only for this booking. Include a country code if
                          outside Nigeria.
                        </p>
                      )}
                    </form>
                  )}
                  {!typing && active === "date" && (
                    <form onSubmit={submit} noValidate className="date-form">
                      <label htmlFor="visit-date">Visit date</label>
                      <Input
                        id="visit-date"
                        type="date"
                        name="visit-date"
                        value={draft}
                        min={todayISO()}
                        onChange={(e) => {
                          setDraft(e.target.value);
                          setError("");
                        }}
                        aria-invalid={!!error}
                        aria-describedby={error ? "answer-error" : undefined}
                      />
                      <fieldset>
                        <legend>Time of day</legend>
                        <div className="time-options">
                          {TIMES.map((option) => (
                            <label key={option}>
                              <input
                                type="radio"
                                name="visit-time"
                                value={option}
                                checked={time === option}
                                onChange={() => setTime(option)}
                              />
                              <span>
                                {option.split(" (")[0]}
                                <small>
                                  {option.slice(option.indexOf("(") + 1, -1)}
                                </small>
                              </span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <button type="submit" className="castiel-btn date-submit">
                        Save date and time{" "}
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    </form>
                  )}
                  {!active && (
                    <button
                      className="castiel-btn review-submit"
                      onClick={() => void startMatch(answers)}
                    >
                      Find my cleaner
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  )}
                  {error && (
                    <p id="answer-error" role="alert" className="answer-error">
                      {error}
                    </p>
                  )}
                  <p className="chat-bottom-note">
                    {typing
                      ? "One question at a time. No rush."
                      : active === "address"
                        ? "Add the street and area so we can look nearby."
                        : "Your request updates as you go."}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="matching"
              className="matching-card"
              ref={matchCardRef}
              tabIndex={-1}
              initial={quiet ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CastielMark className="h-10 w-10" />
              {phase === "matching" ? (
                <>
                  <h2>
                    Thank you.
                    <br />
                    Give us a moment.
                  </h2>
                  <p>We’re putting your request together.</p>
                  <ol className="matching-stages" aria-live="polite">
                    {MATCH_STAGES.map((stage, i) => (
                      <li
                        key={stage}
                        className={
                          i <= MATCH_STAGES.indexOf(matchStage)
                            ? "stage-active"
                            : ""
                        }
                      >
                        {i < MATCH_STAGES.indexOf(matchStage) ? (
                          <Check size={18} aria-hidden="true" />
                        ) : (
                          <span
                            className={`stage-dot ${stage === matchStage ? "stage-dot-current" : ""}`}
                          />
                        )}
                        <span>{stage}</span>
                        {stage === matchStage && (
                          <span className="sr-only">, in progress</span>
                        )}
                      </li>
                    ))}
                  </ol>
                  <button
                    className="text-button"
                    onClick={() => {
                      abortRef.current?.abort();
                      setPhase("chat");
                    }}
                  >
                    Back to my request
                  </button>
                </>
              ) : (
                <>
                  <h2>
                    {result?.status === "matched"
                      ? "Your next step awaits."
                      : "Your request is ready."}
                  </h2>
                  <p>
                    {result?.status === "matched"
                      ? "Log in to review and confirm your booking."
                      : pendingText}
                  </p>
                  <button
                    className="castiel-btn review-submit"
                    onClick={() => setResultOpen(true)}
                  >
                    View result
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                  <button
                    className="text-button"
                    onClick={() => {
                      setPhase("chat");
                      setResult(null);
                    }}
                  >
                    Edit my request
                  </button>
                </>
              )}
              <p className="simulation-note">
                This is a preview. No booking has been sent and no cleaner has
                been assigned.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
      <div className="stage-caption">
        <p>
          <ShieldCheck size={14} aria-hidden="true" />
          Your details stay on this browser. Clear them at any time.
        </p>
        <div>
          <button onClick={onToggleMotion} aria-pressed={paused}>
            {paused ? (
              <Play size={13} aria-hidden="true" />
            ) : (
              <Pause size={13} aria-hidden="true" />
            )}
            {paused ? "Play motion" : "Pause motion"}
          </button>
          {Object.keys(answers).length > 0 && (
            <button onClick={() => setResetOpen(true)}>
              <RotateCcw size={13} aria-hidden="true" />
              Clear request
            </button>
          )}
        </div>
      </div>
      {process.env.NODE_ENV === "development" && (
        <details className="demo-controls">
          <summary>Demo controls</summary>
          <label>
            Preview result{" "}
            <select
              aria-label="Preview result"
              value={demoOutcome}
              onChange={(e) =>
                setDemoOutcome(e.target.value as "matched" | "pending")
              }
            >
              <option value="matched">Cleaner found (simulated)</option>
              <option value="pending">Still looking (simulated)</option>
            </select>
          </label>
          <p>
            No real requests or messages are sent. Production defaults to still
            looking.
          </p>
        </details>
      )}
      {flight && (
        <motion.span
          className="answer-flight"
          aria-hidden="true"
          initial={{ x: flight.x, y: flight.y, opacity: 1 }}
          animate={{ x: flight.toX, y: flight.toY, opacity: [1, 1, 0] }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={() => setFlight(null)}
        >
          {flight.text}
        </motion.span>
      )}
      <Dialog open={resultOpen} onOpenChange={setResultOpen}>
        <DialogContent className="booking-dialog">
          <div
            className={`result-symbol ${result?.status === "matched" ? "" : "pending-symbol"}`}
          >
            {result?.status === "matched" ? (
              <Check size={26} aria-hidden="true" />
            ) : (
              <House size={26} aria-hidden="true" />
            )}
          </div>
          <DialogTitle className="font-display">{resultTitle}</DialogTitle>
          <DialogDescription>
            {result?.status === "matched"
              ? "Log in to confirm your booking."
              : "Your request stays saved while we look for the right cleaner."}
          </DialogDescription>
          <p className="simulation-note">
            Demo only. No cleaner is assigned and no follow-up will be sent yet.
          </p>
          {result?.status === "matched" && (
            <div className="result-actions">
              <button
                className="castiel-btn"
                onClick={() =>
                  setPlaceholder(
                    "Log in is not available yet. Your request is saved on this browser.",
                  )
                }
              >
                Log in
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                className="secondary-button"
                onClick={() =>
                  setPlaceholder(
                    "Account creation is not available yet. Your request is saved on this browser.",
                  )
                }
              >
                Create account
              </button>
            </div>
          )}
          {placeholder && (
            <p role="status" className="placeholder-notice">
              {placeholder}
            </p>
          )}
          <button
            className="text-button"
            onClick={() => {
              setResultOpen(false);
              setPhase("chat");
            }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to my request
          </button>
        </DialogContent>
      </Dialog>
      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent className="booking-dialog">
          <DialogTitle>Clear your request?</DialogTitle>
          <DialogDescription>
            This removes the address, phone number and other answers saved on
            this browser. You can start again afterwards.
          </DialogDescription>
          <div className="result-actions">
            <button
              className="secondary-button"
              onClick={() => setResetOpen(false)}
            >
              Keep my request
            </button>
            <button className="castiel-btn min-h-11 px-5" onClick={reset}>
              Clear request
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
