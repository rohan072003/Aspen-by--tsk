"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ASPEN, INTEREST_OPTIONS } from "@/lib/aspen";

const EASE = [0.22, 1, 0.36, 1];

const SIZES = ["Under 50", "50–200", "200–1,000", "1,000+"];

const STEPS = [
  { title: "We review your enquiry", note: "and call you to fix a convenient time." },
  { title: "Demo on your own setup", note: "your shifts, leave rules and pay structure." },
  { title: "Site visit if needed", note: "for gate lanes, cameras and barriers." },
];

const REQUIRED = ["name", "company", "email", "phone", "type"];

const empty = { name: "", company: "", email: "", phone: "", type: "", size: "", details: "" };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name";
  if (!form.company.trim()) errors.company = "Please enter your business or society name";
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = "Please enter a valid email";
  if (form.phone.replace(/\D/g, "").length < 10) errors.phone = "Please enter a 10-digit phone number";
  if (!form.type) errors.type = "Please choose what you're interested in";
  return errors;
}

function buildMailto(form) {
  const subject = `Aspen demo request — ${form.type} — ${form.company}`;
  const body = [
    `Name: ${form.name}`,
    `Business / society: ${form.company}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone}`,
    `Interested in: ${form.type}`,
    `Employees / flats: ${form.size || "—"}`,
    "",
    "Anything we should know:",
    form.details || "—",
  ].join("\n");
  return `mailto:${ASPEN.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function Icon({ name }) {
  const paths = {
    phone: <path d="M6.6 3.5h2.6l1.4 4-2 1.4a12 12 0 0 0 6.5 6.5l1.4-2 4 1.4v2.6a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />,
    mail: (
      <>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
        <path d="m4.5 7 7.5 6 7.5-6" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s7-6.6 7-11.5a7 7 0 1 0-14 0C5 14.4 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.3" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      {paths[name]}
    </svg>
  );
}

export default function DemoBooking() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);
  const [prefilled, setPrefilled] = useState(false);
  const [sent, setSent] = useState(null);
  const formRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      const target = e.target.closest("[data-interest]");
      if (!target) return;
      const interest = target.getAttribute("data-interest");
      if (!interest) return;
      const details = target.getAttribute("data-details");
      setSent(null);
      setForm((f) => ({ ...f, type: interest, ...(details ? { details } : {}) }));
      setPrefilled(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const update = (name, value) => {
    const next = { ...form, [name]: value };
    setForm(next);
    if (touched) setErrors(validate(next));
  };

  const onChange = (e) => update(e.target.name, e.target.value);

  const live = validate(form);
  const done = REQUIRED.filter((k) => !live[k]).length;

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = formRef.current?.querySelector(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    const href = buildMailto(form);
    setSent({ ...form, href });
    window.location.href = href;
  };

  const reset = () => {
    setForm(empty);
    setErrors({});
    setTouched(false);
    setPrefilled(false);
    setSent(null);
  };

  const field = (name) => ({
    name,
    id: `db-${name}`,
    value: form[name],
    onChange,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `db-${name}-err` : undefined,
    className: `db-input${errors[name] ? " is-error" : ""}`,
  });

  const err = (name) =>
    errors[name] ? (
      <span id={`db-${name}-err`} className="db-err">
        {errors[name]}
      </span>
    ) : null;

  const ring = 2 * Math.PI * 15;

  return (
    <section className="db" id="book" aria-labelledby="db-title">
      <motion.div
        className="db-card"
        initial={reduce ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.75, ease: EASE }}
      >
        <div className="db-glow" aria-hidden />
        <div className="db-grid-bg" aria-hidden />

        <div className="db-copy">
          <span className="db-eyebrow">
            <span className="db-eyebrow-dot" aria-hidden />
            Free demo · No obligation
          </span>
          <h2 id="db-title" className="db-title">
            Stop chasing attendance.
            <span>Start running the business.</span>
          </h2>
          <p className="db-lead">
            Book a free demo. We&apos;ll show you Aspen on your own shifts and policies, and plan your gate if you need
            hardware.
          </p>

          <ol className="db-steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="db-step-num">{i + 1}</span>
                <span>
                  <b>{s.title}</b> {s.note}
                </span>
              </li>
            ))}
          </ol>

          <ul className="db-contacts">
            <li>
              <span className="db-contact-icon">
                <Icon name="phone" />
              </span>
              <span>
                <small>Phone</small>
                <a href={ASPEN.phoneHref}>{ASPEN.phone}</a>
              </span>
            </li>
            <li>
              <span className="db-contact-icon">
                <Icon name="mail" />
              </span>
              <span>
                <small>Email</small>
                <a href={ASPEN.emailHref}>{ASPEN.email}</a>
              </span>
            </li>
            <li>
              <span className="db-contact-icon">
                <Icon name="pin" />
              </span>
              <span>
                <small>Office</small>
                {ASPEN.address}
              </span>
            </li>
          </ul>
        </div>

        <div className="db-form-shell">
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div
                key="sent"
                className="db-sent"
                role="status"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <span className="db-sent-icon" aria-hidden>
                  <svg viewBox="0 0 24 24">
                    <path d="m6 12.5 4 4 8-9" />
                  </svg>
                </span>
                <h3>Your demo request is ready</h3>
                <p>
                  Your email app should have opened with the details below. Press send, and the Aspen team will call you to
                  confirm a time.
                </p>
                <dl className="db-summary">
                  <div>
                    <dt>Name</dt>
                    <dd>{sent.name}</dd>
                  </div>
                  <div>
                    <dt>Business</dt>
                    <dd>{sent.company}</dd>
                  </div>
                  <div>
                    <dt>Interested in</dt>
                    <dd>{sent.type}</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>{sent.phone}</dd>
                  </div>
                </dl>
                <div className="db-sent-actions">
                  <a className="db-submit" href={sent.href}>
                    Open email again
                  </a>
                  <button type="button" className="db-ghost" onClick={reset}>
                    Start a new request
                  </button>
                </div>
                <p className="db-sent-note">
                  Email not opening? Call <a href={ASPEN.phoneHref}>{ASPEN.phone}</a> or write to{" "}
                  <a href={ASPEN.emailHref}>{ASPEN.email}</a>.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                className="db-form"
                onSubmit={onSubmit}
                noValidate
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <div className="db-form-head">
                  <div>
                    <h3>Book a Free Demo</h3>
                    <p>Takes under a minute.</p>
                  </div>
                  <span className="db-progress" aria-label={`${done} of ${REQUIRED.length} required fields complete`}>
                    <svg viewBox="0 0 36 36" aria-hidden>
                      <circle cx="18" cy="18" r="15" className="db-progress-track" />
                      <circle
                        cx="18"
                        cy="18"
                        r="15"
                        className="db-progress-bar"
                        strokeDasharray={ring}
                        strokeDashoffset={ring * (1 - done / REQUIRED.length)}
                      />
                    </svg>
                    <b>
                      {done}/{REQUIRED.length}
                    </b>
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {prefilled && (
                    <motion.p
                      className="db-prefill"
                      initial={reduce ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                    >
                      <svg viewBox="0 0 16 16" aria-hidden>
                        <path d="m3.5 8.3 2.9 2.9 6.1-6.5" />
                      </svg>
                      We&apos;ve added your selection below. Just fill in your contact details.
                    </motion.p>
                  )}
                </AnimatePresence>

                <div className="db-fields">
                  <label className="db-label" htmlFor="db-name">
                    Your name *
                    <input {...field("name")} autoComplete="name" maxLength={100} />
                    {err("name")}
                  </label>
                  <label className="db-label" htmlFor="db-company">
                    Business name *
                    <input {...field("company")} autoComplete="organization" maxLength={120} />
                    {err("company")}
                  </label>
                  <label className="db-label" htmlFor="db-email">
                    Work email *
                    <input {...field("email")} type="email" autoComplete="email" maxLength={150} />
                    {err("email")}
                  </label>
                  <label className="db-label" htmlFor="db-phone">
                    Phone number *
                    <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} />
                    {err("phone")}
                  </label>
                  <label className="db-label db-full" htmlFor="db-type">
                    Interested in *
                    <select {...field("type")}>
                      <option value="">Choose one</option>
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {err("type")}
                  </label>

                  <fieldset className="db-full db-sizes">
                    <legend className="db-label">Employees / flats</legend>
                    <div className="db-chips">
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={`db-chip${form.size === s ? " is-on" : ""}`}
                          aria-pressed={form.size === s}
                          onClick={() => update("size", form.size === s ? "" : s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <label className="db-label db-full" htmlFor="db-details">
                    Anything we should know?
                    <textarea
                      {...field("details")}
                      className="db-input db-textarea"
                      maxLength={1500}
                      placeholder="Current process, number of gates, shifts"
                    />
                  </label>
                </div>

                <div className="db-form-foot">
                  <button type="submit" className="db-submit">
                    Book My Free Demo
                    <svg viewBox="0 0 24 24" aria-hidden>
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                  <p className="db-legal">
                    Opens your email app with the details filled in. Please don&apos;t include passwords or ID numbers.
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
