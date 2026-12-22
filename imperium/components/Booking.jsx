"use client";

import { useEffect, useState } from "react";
import {
  ASPEN,
  INTEREST_OPTIONS,
  ORG_TYPES,
  TIME_SLOTS,
} from "@/lib/aspen";
import Reveal from "@/components/Reveal";

const empty = {
  name: "",
  company: "",
  email: "",
  phone: "",
  type: "",
  organization: "",
  date: "",
  time: "",
  details: "",
};

export default function Booking() {
  const [form, setForm] = useState(empty);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const onClick = (e) => {
      const target = e.target.closest("[data-interest]");
      if (!target) return;
      const interest = target.getAttribute("data-interest");
      if (!interest) return;
      const details = target.getAttribute("data-details");
      setForm((f) => ({ ...f, type: interest, ...(details ? { details } : {}) }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Aspen enquiry — ${form.type || "General"} — ${form.company}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Company / society: ${form.company}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone}`,
        `Interest: ${form.type}`,
        `Organization type: ${form.organization || "—"}`,
        `Preferred date: ${form.date || "—"}`,
        `Preferred time: ${form.time || "Flexible / discuss with me"}`,
        "",
        "Requirements:",
        form.details || "—",
      ].join("\n"),
    );
    setNotice(
      "Opening your email app with the enquiry ready to send. Aspen will confirm the appointment after reviewing your message.",
    );
    window.location.href = `mailto:${ASPEN.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="asp-stage asp-stage-soft" id="book">
      <div className="asp-stage-inner">
        <div className="booking-layout">
          <Reveal>
            <aside className="booking-aside">
              <div className="asp-stage-eyebrow booking-aside-eyebrow">
                Let&apos;s talk
              </div>
              <h2 className="booking-aside-title">
                Book a consultation or product demo.
              </h2>
              <p className="booking-aside-copy">
                Share your details and what you need. This form prepares an
                enquiry email to Aspen&apos;s sales team.
              </p>

              <ul className="booking-contacts">
                <li>
                  <span>Phone</span>
                  <a href={ASPEN.phoneHref}>{ASPEN.phone}</a>
                </li>
                <li>
                  <span>Email</span>
                  <a href={ASPEN.emailHref}>{ASPEN.email}</a>
                </li>
                <li>
                  <span>Website</span>
                  <a href={ASPEN.site} target="_blank" rel="noreferrer">
                    {ASPEN.siteLabel}
                  </a>
                </li>
                <li>
                  <span>Office</span>
                  <p>{ASPEN.address}</p>
                </li>
              </ul>
            </aside>
          </Reveal>

          <Reveal>
            <div className="booking-form-shell">
              <div className="booking-form-top">
                <span className="booking-badge">Enquiry form</span>
                <h3 className="booking-form-title">What can we help you with?</h3>
                <p className="booking-form-note">Fields marked * are required.</p>
              </div>

              <form className="booking-form" onSubmit={onSubmit}>
                <div className="booking-fields">
                  <label className="booking-label">
                    Full name *
                    <input
                      className="booking-input"
                      name="name"
                      value={form.name}
                      onChange={onChange}
                      required
                      maxLength={100}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </label>
                  <label className="booking-label">
                    Company / society *
                    <input
                      className="booking-input"
                      name="company"
                      value={form.company}
                      onChange={onChange}
                      required
                      maxLength={120}
                      placeholder="Organization name"
                    />
                  </label>
                  <label className="booking-label">
                    Business email *
                    <input
                      className="booking-input"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={onChange}
                      required
                      maxLength={150}
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                  </label>
                  <label className="booking-label">
                    Phone number *
                    <input
                      className="booking-input"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={onChange}
                      required
                      pattern="[0-9+() .-]{8,20}"
                      maxLength={20}
                      placeholder="+91 ..."
                      autoComplete="tel"
                    />
                  </label>
                  <label className="booking-label">
                    I&apos;m interested in *
                    <select
                      className="booking-input"
                      name="type"
                      value={form.type}
                      onChange={onChange}
                      required
                    >
                      <option value="">Select an option</option>
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="booking-label">
                    Organization type
                    <select
                      className="booking-input"
                      name="organization"
                      value={form.organization}
                      onChange={onChange}
                    >
                      <option value="">Select</option>
                      {ORG_TYPES.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="booking-label">
                    Preferred date
                    <input
                      className="booking-input"
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={onChange}
                    />
                  </label>
                  <label className="booking-label">
                    Preferred time
                    <select
                      className="booking-input"
                      name="time"
                      value={form.time}
                      onChange={onChange}
                    >
                      <option value="">Flexible / discuss with me</option>
                      {TIME_SLOTS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="booking-label booking-label-full">
                    Tell us a little about your requirements
                    <textarea
                      className="booking-input booking-textarea"
                      name="details"
                      value={form.details}
                      onChange={onChange}
                      maxLength={1500}
                      placeholder="What are you looking to manage, secure or improve?"
                    />
                  </label>
                </div>

                <p className="booking-legal">
                  By submitting, you agree that Aspen may contact you about this
                  enquiry. Do not include passwords, government ID numbers or
                  other sensitive personal data.
                </p>

                <button className="booking-submit" type="submit">
                  Prepare enquiry email <span aria-hidden>↗</span>
                </button>

                {notice ? (
                  <div className="booking-notice" role="status" aria-live="polite">
                    {notice}
                  </div>
                ) : null}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
