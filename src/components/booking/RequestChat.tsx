"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  ArrowUp,
  Check,
  ChevronDown,
  MapPin,
  House,
  BedDouble,
  Brush,
  Phone,
  Pencil,
  Pause,
  Play,
  RotateCcw,
  CalendarDays,
  Repeat2,
  ShieldCheck,
} from "lucide-react";
import { CastielMark } from "../BrandMark";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "../ui/dialog";
import { RoomIllustration } from "./RoomIllustration";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  CHOICES,
  QUESTIONS,
  SERVICES,
  TIMES,
  MATCH_STAGES,
  stepsFor,
  firstMissing,
  validateAnswer,
  displayAnswer,
  readDraft,
  saveDraft,
  requestMatch,
  todayISO,
  type Answers,
  type AnswerKey,
  type MatchStage,
} from "../../lib/booking";
import { cleanerTeamFor, priceFor } from "../../lib/booking-config";
import { demoCleaners } from "../../lib/cleaners";
import { publishActivity } from "../../lib/activity-store";

type Phase = "pre" | "matching" | "auth" | "profile" | "post" | "price";
const tiles = [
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
    key: "phone",
    label: "Phone number",
    empty: "Your phone number",
    Icon: Phone,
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
  const [ready, setReady] = useState(false);
  const [storageOK, setStorageOK] = useState(true);
  const [phase, setPhase] = useState<Phase>("pre");
  const [editing, setEditing] = useState<AnswerKey | null>(null);
  const [draft, setDraft] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [matchStage, setMatchStage] = useState<MatchStage>(MATCH_STAGES[0]);
  const controller = useRef<AbortController | null>(null);
  const resumeRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const focusNext = useRef(false);
  const quiet = useReducedMotion() || paused;
  const stage = phase === "post" || phase === "price" ? "post" : "pre";
  const steps = stepsFor(answers, stage);
  const active =
    editing ??
    (phase === "pre" || phase === "post"
      ? firstMissing(answers, stage)
      : undefined);
  const completed = steps.filter((key) => answers[key]).length;
  const cleaner =
    demoCleaners.find((person) =>
      answers.address?.toLowerCase().includes(person.area.toLowerCase()),
    ) ?? demoCleaners[0];
  const team = cleanerTeamFor(answers.home, answers.bedrooms);
  const amount = priceFor(answers.service);

  useEffect(() => {
    setAnswers(readDraft());
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) setStorageOK(saveDraft(answers));
  }, [answers, ready]);
  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    setDraft(active ? (answers[active] ?? "") : "");
    setTime(answers.time ?? "");
    setError("");
    if (focusNext.current) {
      const timer = setTimeout(() => {
        inputRef.current
          ?.querySelector<HTMLElement>("input, button")
          ?.focus({ preventScroll: true });
        focusNext.current = false;
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [active, editing]);
  useEffect(() => {
    logRef.current?.scrollTo({
      top: logRef.current.scrollHeight,
      behavior: quiet ? "instant" : "smooth",
    });
  }, [active, phase, expanded, quiet]);

  function edit(key: AnswerKey) {
    controller.current?.abort();
    if (stepsFor(answers).includes(key)) {
      setPhase("pre");
      setDialog(false);
    } else setPhase("post");
    setEditing(key);
    setExpanded(false);
    focusNext.current = true;
  }
  async function startMatch(next: Answers) {
    if (firstMissing(next)) return;
    controller.current?.abort();
    const abort = new AbortController();
    controller.current = abort;
    setPhase("matching");
    setMatchStage(MATCH_STAGES[0]);
    setEditing(null);
    // This preview has no consented real identity or actual assignment: do not publish it.
    publishActivity({ type: "requested", consent: false, simulated: true });
    try {
      await requestMatch(next, {
        signal: abort.signal,
        onStage: setMatchStage,
      });
      if (abort.signal.aborted) return;
      setPhase("auth");
      setDialog(true);
    } catch {
      if (!abort.signal.aborted) {
        setError(
          "We could not finish the preview. Your answers are saved. Please try again.",
        );
        setPhase("pre");
      }
    }
  }
  function answer(value: string) {
    if (!active) return;
    const problem = validateAnswer(active, value, time);
    if (problem) {
      setError(problem);
      return;
    }
    const next = {
      ...answers,
      [active]: value.trim(),
      ...(active === "date" ? { time } : {}),
    };
    if (active === "service" && value !== SERVICES[0]) delete next.frequency;
    const wasEditing = !!editing;
    setAnswers(next);
    setEditing(null);
    setError("");
    focusNext.current = true;
    if (stage === "pre" && !firstMissing(next) && !wasEditing)
      void startMatch(next);
    if (stage === "post" && !firstMissing(next, "post") && !wasEditing) {
      setPhase("price");
      publishActivity({ type: "confirmed", consent: false, simulated: true });
    }
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    answer(draft);
  }
  function clear() {
    controller.current?.abort();
    setAnswers({});
    setPhase("pre");
    setEditing(null);
    setDialog(false);
    setResetOpen(false);
    setExpanded(false);
    setDraft("");
    setError("");
    focusNext.current = true;
  }
  const visibleTiles = tiles.filter((tile) =>
    stage === "post"
      ? tile.key !== "frequency" || answers.service === SERVICES[0]
      : steps.includes(tile.key),
  );
  const history = steps.filter((key) => answers[key] && key !== active);

  return (
    <section
      id="request"
      aria-label="Request a cleaner"
      className={paused ? "motion-paused staged-request" : "staged-request"}
    >
      <div className="booking-preview-note">
        <ShieldCheck size={17} />
        <span>
          <strong>Booking preview.</strong> Try the whole flow. No real cleaner
          is assigned, no message is sent and no payment is taken.
        </span>
      </div>
      <div className="booking-stage">
        <RoomIllustration />
        {phase === "matching" ? (
          <div className="matching-card" tabIndex={-1}>
            <CastielMark className="h-11 w-11 mx-auto" />
            <h2>Finding the right fit</h2>
            <p>We use your apartment’s location to look nearby.</p>
            <ol className="matching-stages" aria-live="polite">
              {MATCH_STAGES.map((text, i) => (
                <li
                  key={text}
                  className={text === matchStage ? "is-active" : ""}
                >
                  <span
                    className={`stage-dot ${text === matchStage ? "stage-dot-current" : ""}`}
                    aria-hidden="true"
                  >
                    {MATCH_STAGES.indexOf(matchStage) > i ? (
                      <Check size={13} />
                    ) : null}
                  </span>
                  {text}
                  {text === matchStage && (
                    <span className="sr-only">, in progress</span>
                  )}
                </li>
              ))}
            </ol>
            <p className="simulation-note">
              About 18 seconds. This is a simulated search.
            </p>
            <button
              className="text-button"
              onClick={() => {
                controller.current?.abort();
                setPhase("pre");
              }}
            >
              Back to my request
            </button>
          </div>
        ) : phase === "auth" || phase === "profile" ? (
          <div className="matching-card">
            <CastielMark className="h-11 w-11 mx-auto" />
            <h2>
              {phase === "auth"
                ? "Your preview is ready"
                : "Review your preview cleaner"}
            </h2>
            <p>
              {phase === "auth"
                ? "Log in or create an account to continue the mock booking."
                : "Confirm your choice before choosing your visit details."}
            </p>
            <button
              ref={resumeRef}
              className="castiel-btn px-6 min-h-12 mt-6"
              onClick={() => setDialog(true)}
            >
              {phase === "auth" ? "Continue to account" : "See preview cleaner"}
            </button>
            <button className="text-button" onClick={() => setPhase("pre")}>
              Edit my request
            </button>
          </div>
        ) : phase === "price" ? (
          <div className="price-preview">
            <span className="preview-label">Preview quote</span>
            <h2>Your clean, at a glance.</h2>
            <p>We have your preferences. This is not a confirmed booking.</p>
            <dl>
              <div>
                <dt>Cleaning</dt>
                <dd>{answers.service}</dd>
              </div>
              <div>
                <dt>Visit</dt>
                <dd>{displayAnswer("date", answers)}</dd>
              </div>
              {answers.frequency && (
                <div>
                  <dt>Frequency</dt>
                  <dd>{answers.frequency}</dd>
                </div>
              )}
              <div>
                <dt>Team size</dt>
                <dd>
                  {team ? `${team} cleaner${team > 1 ? "s" : ""}` : "[CONFIRM]"}
                </dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>
                  {amount === null
                    ? "[CONFIRM]"
                    : new Intl.NumberFormat("en-NG", {
                        style: "currency",
                        currency: "NGN",
                      }).format(amount)}
                </dd>
              </div>
            </dl>
            <p className="quote-policy">
              Prices and the one-or-two-cleaner rule need Castiel’s
              confirmation. There is nothing to pay in this preview.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                className="secondary-button"
                onClick={() => {
                  setPhase("post");
                  setEditing("date");
                }}
              >
                Edit visit details
              </button>
              <a className="black-button" href="/company/contact">
                Talk to Castiel
              </a>
            </div>
          </div>
        ) : (
          <div className="request-workspace">
            <aside
              className={`request-ledger ${expanded ? "is-expanded" : ""}`}
              aria-label="Your request summary"
            >
              <button
                className="summary-mobile-toggle"
                aria-expanded={expanded}
                aria-controls="request-tiles"
                onClick={() => setExpanded(!expanded)}
              >
                <strong>Your request</strong>
                <span>
                  {completed} of {steps.length} answered
                </span>
                <ChevronDown size={17} />
              </button>
              <div className="ledger-heading">
                <h2>Your request</h2>
                <p>
                  {stage === "pre"
                    ? "A little detail. A cleaner home."
                    : "The details that make it yours."}
                </p>
                <span>
                  {completed}/{steps.length}
                </span>
              </div>
              <div className="request-tiles" id="request-tiles">
                {visibleTiles.map(({ key, label, empty, Icon }) => {
                  const value = displayAnswer(key, answers);
                  return (
                    <div
                      key={key}
                      data-tile={key}
                      className={`request-tile ${value ? "is-filled" : ""} ${active === key ? "is-current" : ""} ${key === "address" ? "tile-wide" : ""}`}
                    >
                      <button
                        className="tile-edit"
                        disabled={!ready || !value}
                        onClick={() => edit(key)}
                        aria-label={`Edit ${label.toLowerCase()}${value ? `: ${value}` : ""}`}
                      >
                        <span className="tile-label">
                          <Icon size={15} />
                          {label}
                          {value && (
                            <Pencil size={12} className="tile-pencil" />
                          )}
                        </span>
                        <span
                          className={`tile-value ${value ? "" : "tile-empty"}`}
                        >
                          {value || empty}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
              <p className="ledger-note">
                Select a filled tile to change your answer.
              </p>
              <p className="ledger-save">
                {storageOK
                  ? "Saved on this browser for 24 hours."
                  : "Browser storage is unavailable. Keep this page open."}
              </p>
            </aside>
            <div className="chat-panel">
              <div className="chat-heading">
                <span className="chat-avatar">
                  <CastielMark className="h-7 w-7" />
                </span>
                <div>
                  <h2>Castiel</h2>
                  <p>
                    {stage === "pre"
                      ? "Let’s find the right clean for your home."
                      : "Let’s plan your visit."}
                  </p>
                </div>
                <span className="chat-stage-label">
                  {stage === "pre" ? "Your home" : "Your visit"}
                </span>
              </div>
              <div
                className="chat-log"
                role="log"
                aria-label="Booking conversation"
                aria-live="polite"
                ref={logRef}
              >
                <div className="castiel-message">
                  {stage === "pre"
                    ? "A clean home starts here. A few quick questions and we’ll take it from there."
                    : "Your preview cleaner is selected. Now, a few details to plan your visit."}
                </div>
                {history.map((key) => (
                  <div className="chat-exchange" key={key}>
                    <p className="castiel-question">{QUESTIONS[key]}</p>
                    <button
                      className="user-message"
                      onClick={() => edit(key)}
                      aria-label={`Change answer to ${QUESTIONS[key]}`}
                    >
                      {displayAnswer(key, answers)}
                      <Pencil size={11} aria-hidden="true" />
                    </button>
                  </div>
                ))}
                {active && (
                  <div
                    className="castiel-message current-question"
                    key={active}
                  >
                    {QUESTIONS[active]}
                    {active === "address" && (
                      <span className="question-note">
                        Your location helps us find the nearest cleaner.
                      </span>
                    )}
                    {active === "bedrooms" && (
                      <span className="question-note">
                        Home type and bedrooms determine the team needed.
                        Staffing rule: [CONFIRM].
                      </span>
                    )}
                  </div>
                )}
                {!active && (
                  <div className="castiel-message">
                    Your answers are ready. Review them before continuing.
                  </div>
                )}
              </div>
              <div className="chat-input-area" ref={inputRef}>
                {active && CHOICES[active] ? (
                  <div
                    role="group"
                    aria-label={QUESTIONS[active]}
                    className={`reply-choices ${active === "service" ? "service-choices" : ""}`}
                  >
                    {CHOICES[active]!.map((choice) => (
                      <button key={choice} onClick={() => answer(choice)}>
                        {choice}
                      </button>
                    ))}
                  </div>
                ) : active === "date" ? (
                  <form
                    className="date-form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      answer(draft);
                    }}
                    noValidate
                  >
                    <label className="field-label" htmlFor="visit-date">
                      Visit date
                    </label>
                    <input
                      id="visit-date"
                      type="date"
                      min={todayISO()}
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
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
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <button className="castiel-btn date-submit">
                      Save date and time
                    </button>
                  </form>
                ) : active ? (
                  <form onSubmit={submit} noValidate>
                    <label className="field-label" htmlFor="booking-answer">
                      {active === "address"
                        ? "Street and area"
                        : "Phone number"}
                    </label>
                    <div
                      className={`message-composer ${error ? "has-error" : ""}`}
                    >
                      <input
                        id="booking-answer"
                        key={active}
                        type={active === "phone" ? "tel" : "text"}
                        autoComplete={
                          active === "phone" ? "tel" : "street-address"
                        }
                        maxLength={active === "phone" ? 30 : 240}
                        placeholder={
                          active === "address"
                            ? "e.g. 12 Allen Avenue, Ikeja…"
                            : "e.g. 0803 123 4567"
                        }
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        aria-invalid={!!error}
                        aria-describedby={
                          error ? "answer-error" : "answer-hint"
                        }
                      />
                      <button
                        disabled={!ready}
                        className="castiel-btn"
                        aria-label="Send answer"
                      >
                        <ArrowUp size={20} />
                      </button>
                    </div>
                    <p className="input-note" id="answer-hint">
                      {active === "address"
                        ? "Add the street and area so we can look nearby."
                        : "Used for your request, never shown in public activity."}
                    </p>
                  </form>
                ) : (
                  <button
                    className="castiel-btn review-submit"
                    onClick={() =>
                      stage === "pre"
                        ? void startMatch(answers)
                        : setPhase("price")
                    }
                  >
                    {stage === "pre" ? "Find my cleaner" : "Show my price"}
                  </button>
                )}
                {error && (
                  <p className="answer-error" role="alert" id="answer-error">
                    {error}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="stage-caption">
        <p>Your details stay on this browser. Clear them at any time.</p>
        <div className="flex gap-5">
          <button onClick={onToggleMotion}>
            {paused ? <Play size={13} /> : <Pause size={13} />}
            {paused ? "Play motion" : "Pause motion"}
          </button>
          <button onClick={() => setResetOpen(true)}>
            <RotateCcw size={13} />
            Clear request
          </button>
        </div>
      </div>
      <Dialog open={dialog} onOpenChange={setDialog}>
        <DialogContent
          className="booking-dialog flow-dialog"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            setTimeout(() => resumeRef.current?.focus(), 0);
          }}
        >
          {phase === "profile" ? (
            <>
              <span className="preview-label">Mock account session</span>
              <DialogTitle>Meet your preview cleaner</DialogTitle>
              <DialogDescription>
                This stock portrait and fictional profile demonstrate the next
                step. No cleaner has accepted or been assigned to your request.
              </DialogDescription>
              <div className="matched-profile">
                <Image
                  src={cleaner.photo}
                  alt="Illustrative cleaner portrait"
                  width={88}
                  height={88}
                />
                <div>
                  <h3>{cleaner.name}</h3>
                  <p>{cleaner.area}</p>
                  <span>Example cleaner</span>
                </div>
              </div>
              <p>
                Team size for your {answers.home?.toLowerCase()}:{" "}
                {team ? `${team} cleaner${team > 1 ? "s" : ""}` : "[CONFIRM]"}
              </p>
              <button
                className="castiel-btn min-h-12 px-5"
                onClick={() => {
                  setDialog(false);
                  setPhase("post");
                  setEditing(null);
                  focusNext.current = true;
                  publishActivity({
                    type: "matched",
                    consent: false,
                    simulated: true,
                  });
                }}
              >
                Confirm booking
              </button>
              <p className="simulation-note">
                Preview action only. Choose your visit details next; no real
                booking is confirmed.
              </p>
            </>
          ) : (
            <>
              <span className="preview-label">Preview account access</span>
              <DialogTitle>Log in to continue</DialogTitle>
              <DialogDescription>
                Your request details are ready. Try a mock login or
                create-account step to see your preview cleaner. No credentials
                are requested, and no account is created.
              </DialogDescription>
              <button
                className="black-button"
                onClick={() => setPhase("profile")}
              >
                Log in
              </button>
              <button
                className="secondary-button"
                onClick={() => setPhase("profile")}
              >
                Create account
              </button>
              <p className="simulation-note">
                Mock session ends when this page is reloaded.
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent className="booking-dialog">
          <DialogTitle>Clear your request?</DialogTitle>
          <DialogDescription>
            This removes the saved answers from this browser and cancels the
            simulated matching process.
          </DialogDescription>
          <button className="black-button" onClick={clear}>
            Clear request
          </button>
          <button
            className="secondary-button"
            onClick={() => setResetOpen(false)}
          >
            Keep my request
          </button>
        </DialogContent>
      </Dialog>
    </section>
  );
}
