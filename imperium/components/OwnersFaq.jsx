"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ASPEN } from "@/lib/aspen";

const EASE = [0.22, 1, 0.36, 1];

const QUESTIONS = [
  {
    q: "Do the terminals you install work with Aspen HRMS?",
    tag: "Hardware + HRMS",
    a: "Yes — that's the main reason to buy both from us. Punches from Aspen-installed face, fingerprint and canteen terminals flow straight into shift-wise attendance, leave rules and month-end payroll with no manual file uploads.",
    cta: {
      label: "Explore compatible terminals",
      href: "#devices",
    },
  },
  {
    q: "We already have biometric machines. Can we keep them?",
    tag: "Compatibility",
    a: "Often, yes. Mention the make and model in the enquiry form — our Pune team confirms compatibility before the demo so you keep working machines and only add what your site is missing.",
    cta: {
      label: "Check our machine compatibility",
      href: "#book",
      interest: "Time & attendance",
      details:
        "We already have biometric machines installed and would like to confirm compatibility with Aspen HRMS.",
    },
  },
  {
    q: "Can it handle rotating and night shifts?",
    tag: "Shifts & OT",
    a: "Yes. Shift rosters, 4-shift rotating relays, night shifts that close on the next morning's out-punch, late margins and grade-wise overtime rules are configured for your plant during setup. Bring your current shift pattern to the demo.",
    cta: {
      label: "See our shift pattern in a demo",
      href: "#book",
      interest: "Time & attendance",
      details:
        "Interested in seeing rotating relays, night shifts and overtime rules configured for our shift pattern.",
    },
  },
  {
    q: "Do you work with housing societies?",
    tag: "Residential",
    a: "Yes. For apartment complexes and gated communities we survey entry lanes, lobbies and flats to plan CP PLUS CCTV cameras, eSSL boom and flap barriers, visitor passes, video door phones and ZKTeco smart door locks.",
    cta: {
      label: "Plan society security",
      href: "#book",
      interest: "Security consultation",
      details:
        "Housing society security enquiry (CCTV, boom/flap barriers, video door phones & visitor entry).",
    },
  },
  {
    q: "How do we get started?",
    tag: "Next step",
    a: "Book a free demo below. We walk through your attendance, leave and payroll workflow first, visit your site if gate or CCTV hardware is needed, and share a clear, itemised proposal.",
    cta: {
      label: "Book a free demo",
      href: "#book",
      interest: "HRMS demo",
    },
  },
];

export default function OwnersFaq() {
  const reduce = useReducedMotion();
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (idx) => {
    setOpenIdx((cur) => (cur === idx ? null : idx));
  };

  return (
    <section className="ofq" id="faq" aria-labelledby="ofq-title">
      <div className="ofq-bg" aria-hidden />

      <div className="ofq-inner">
        <motion.header
          className="ofq-head"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="ofq-eyebrow">
            <span className="ofq-eyebrow-dot" aria-hidden />
            FAQ
          </span>
          <h2 id="ofq-title" className="ofq-title">
            Questions owners <span>ask first</span>
          </h2>
        </motion.header>

        <div className="ofq-list">
          {QUESTIONS.map((item, idx) => {
            const open = openIdx === idx;
            const panelId = `ofq-panel-${idx}`;
            const btnId = `ofq-btn-${idx}`;

            return (
              <motion.div
                key={item.q}
                className={`ofq-item${open ? " is-open" : ""}`}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.48,
                  ease: EASE,
                  delay: reduce ? 0 : idx * 0.04,
                }}
              >
                <h3 className="ofq-q-wrap">
                  <button
                    id={btnId}
                    type="button"
                    className="ofq-btn"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                  >
                    <span className="ofq-num" aria-hidden>
                      0{idx + 1}
                    </span>
                    <span className="ofq-q">{item.q}</span>
                    <span className="ofq-tag">{item.tag}</span>
                    <span className="ofq-plus" aria-hidden>
                      <svg viewBox="0 0 16 16">
                        <path d="M8 3.2v9.6M3.2 8h9.6" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="ofq-panel"
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE }}
                    >
                      <div className="ofq-panel-inner">
                        <p className="ofq-a">{item.a}</p>
                        {item.cta && (
                          <a
                            href={item.cta.href}
                            data-interest={item.cta.interest}
                            data-details={item.cta.details}
                            className="ofq-cta"
                          >
                            {item.cta.label}
                            <span aria-hidden>→</span>
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="ofq-help"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <span>Have a site-specific question about shifts, cabling or statutory rules?</span>
          <div className="ofq-help-links">
            <a href={ASPEN.phoneHref} className="ofq-help-link">
              Call {ASPEN.phone}
            </a>
            <a
              href="#book"
              data-interest="Multiple products / not sure"
              className="ofq-help-primary"
            >
              Ask our Pune team →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
