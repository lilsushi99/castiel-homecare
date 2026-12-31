"use client";
import { useState, useRef, useEffect, type FormEvent } from "react";
import { isValidPhoneNumber } from "libphonenumber-js/min";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

export function CleanerApplication() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (done) successRef.current?.focus();
  }, [done]);
  const formRef = useRef<HTMLFormElement>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const next: Record<string, string> = {};
    if (value("name").length < 3 || value("name").split(/\s+/).length < 2)
      next.name = "Enter your full name.";
    if (!isValidPhoneNumber(value("phone"), "NG"))
      next.phone = "Enter a valid Nigerian or international phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")))
      next.email = "Enter a valid email address.";
    if (value("area").length < 2) next.area = "Tell us your area.";
    if (!value("experience")) next.experience = "Choose your experience level.";
    if (!["Individual", "Agency"].includes(value("type")))
      next.type = "Choose individual or agency.";
    setErrors(next);
    if (Object.keys(next).length) {
      form
        .querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)
        ?.focus();
      return;
    }
    // Deliberately no fetch, analytics, storage, console output or real application.
    form.reset();
    setDone(true);
  }
  const field = (
    name: string,
    label: string,
    type: string,
    placeholder: string,
    autocomplete?: string,
  ) => (
    <div className="application-field">
      <label htmlFor={`apply-${name}`}>{label}</label>
      <input
        id={`apply-${name}`}
        name={name}
        type={type}
        autoComplete={autocomplete}
        placeholder={placeholder}
        maxLength={120}
        required
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `error-${name}` : undefined}
      />
      {errors[name] && (
        <p id={`error-${name}`} className="form-error">
          {errors[name]}
        </p>
      )}
    </div>
  );
  return (
    <section
      className="application-section page-width"
      id="apply"
      aria-labelledby="application-heading"
    >
      <div className="application-intro">
        <h2 id="application-heading">
          A fresh start
          <br />
          starts here.
        </h2>
        <p>
          Tell us a little about yourself. We’ll take the next step together.
        </p>
        <div className="application-privacy">
          <ShieldCheck size={23} />
          <p>
            We do not ask for your NIN here. Identity verification comes later,
            through a secure, encrypted process under Nigeria’s data protection
            law.
          </p>
        </div>
        <p className="preview-disclosure">
          Application preview. Nothing is sent or saved. The real verification
          service is not connected yet.
        </p>
      </div>
      {done ? (
        <div
          ref={successRef}
          className="application-success"
          role="status"
          tabIndex={-1}
        >
          <span className="success-disc">
            <Check size={27} />
          </span>
          <h3>Check your email or phone to continue verification.</h3>
          <p>
            That’s the next step in the real flow. This was only a preview: no
            application, email or message was sent.
          </p>
          <button className="secondary-button" onClick={() => setDone(false)}>
            Try the form again
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          onSubmit={submit}
          noValidate
          className="application-form"
          aria-label="Cleaner application"
        >
          {field(
            "name",
            "Full name",
            "text",
            "Your first and last name",
            "name",
          )}
          {field("phone", "Phone number", "tel", "0803 123 4567", "tel")}
          {field("email", "Email address", "email", "you@example.com", "email")}
          {field("area", "Area", "text", "e.g. Yaba, Lagos", "address-level2")}
          <div className="application-field">
            <label htmlFor="apply-experience">Cleaning experience</label>
            <select
              id="apply-experience"
              name="experience"
              required
              aria-invalid={!!errors.experience}
              aria-describedby={
                errors.experience ? "error-experience" : undefined
              }
            >
              <option value="">Choose an option</option>
              <option>New to professional cleaning</option>
              <option>Less than 1 year</option>
              <option>1–3 years</option>
              <option>More than 3 years</option>
            </select>
            {errors.experience && (
              <p id="error-experience" className="form-error">
                {errors.experience}
              </p>
            )}
          </div>
          <fieldset className="application-type">
            <legend>Applying as</legend>
            <div>
              {["Individual", "Agency"].map((type) => (
                <label key={type}>
                  <input type="radio" name="type" value={type} required />
                  {type}
                </label>
              ))}
            </div>
            {errors.type && <p className="form-error">{errors.type}</p>}
          </fieldset>
          <button disabled={!ready} className="black-button application-submit">
            Preview my application <ArrowRight size={18} />
          </button>
          <p className="application-form-note">
            No NIN, documents or payment details are collected.
          </p>
        </form>
      )}
    </section>
  );
}
