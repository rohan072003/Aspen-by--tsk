"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];
const CYCLE_MS = 4600;

// Paired items: each index links Management control (left) <-> Employee self-service clarity (right),
// grounded in docs/client/aspen-software-catalogue.pdf (p.2, p.6-7 Self-Service, p.11-12 Payslip/Payroll, p.15 Visitor) & Security Catalogue.
const PAIRS = [
  {
    id: "attendance",
    tag: "Attendance",
    mgmt: "Live attendance across shifts and locations",
    emp: "Own attendance and late marks",
    mgmtLive: {
      kicker: "Dashboard · Plant & HR",
      text: "176 Present · 6 Late · 2 punch-missing requests ready to review",
      pill: "Live muster",
    },
    empLive: {
      kicker: "Self-service · Attendance calendar",
      text: "22 Present · 1 Late (07:06) · Raise punch-missing online",
      pill: "No HR call",
    },
  },
  {
    id: "leave",
    tag: "Leave",
    mgmt: "Pending leave approvals in one list",
    emp: "Leave balance and requests",
    mgmtLive: {
      kicker: "Manager queue · 1-click action",
      text: "3 requests with live balances shown · Approved leave writes to muster",
      pill: "Auto-updated",
    },
    empLive: {
      kicker: "Self-service · Leave card",
      text: "CL 6.5 · PL 12 · Comp-off +1.0 · Apply full or half day",
      pill: "Instant status",
    },
  },
  {
    id: "payroll",
    tag: "Payroll",
    mgmt: "Payroll-ready reports at month end",
    emp: "Payslips and salary breakup",
    mgmtLive: {
      kicker: "Month-end run · Accounts",
      text: "Salary register, bank transfer file, PF, ESIC & PT statements ready",
      pill: "One step",
    },
    empLive: {
      kicker: "Self-service · Monthly slip",
      text: "26 paid days · Standard vs actual pay, PF, PT & net salary breakup",
      pill: "PDF ready",
    },
  },
  {
    id: "security",
    tag: "Gate & access",
    mgmt: "Visitor and entry logs with CCTV backup",
    emp: "Touchless face-scan entry",
    mgmtLive: {
      kicker: "Security gate · Live log",
      text: "Every staff punch, webcam visitor pass & barrier entry linked with CCTV",
      pill: "Audit trail",
    },
    empLive: {
      kicker: "Pedestrian lane · AiFace",
      text: "Verified in ≤ 0.5 s at the flap barrier — no register, no card queue",
      pill: "Walk-through",
    },
  },
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden>
      <path d="m3.5 8.3 2.9 2.9 6.1-6.5" />
    </svg>
  );
}

export default function BothSides() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [locked, setLocked] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoPlay = !reduce && !paused && !locked && visible;

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % PAIRS.length);
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, [autoPlay]);

  const current = PAIRS[active];

  const pick = (idx) => {
    setActive(idx);
    setLocked(true);
  };

  return (
    <section
      ref={sectionRef}
      className="bs"
      id="sides"
      aria-labelledby="bs-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="bs-bg" aria-hidden />

      <div className="bs-inner">
        <motion.header
          className="bs-head"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="bs-eyebrow">
            <span className="bs-eyebrow-dot" aria-hidden />
            Built for both sides
          </span>
          <h2 id="bs-title" className="bs-title">
            Control for management. <span>Clarity for employees.</span>
          </h2>
        </motion.header>

        <div className="bs-stage">
          {/* Left Dark Card: For owners & HR */}
          <motion.article
            className="bs-card bs-card-dark"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <div className="bs-card-glow" aria-hidden />
            <div className="bs-card-top">
              <span className="bs-role-badge is-dark">Admin · Plant · HR</span>
              <span className="bs-pair-pill is-dark">{current.tag}</span>
            </div>

            <h3 className="bs-card-title">For owners &amp; HR</h3>
            <p className="bs-card-sub">
              See the whole workforce and every gate from one dashboard.
            </p>

            <ul className="bs-list" role="list">
              {PAIRS.map((p, idx) => {
                const on = idx === active;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      className={`bs-row is-dark${on ? " is-on" : ""}`}
                      onMouseEnter={() => setActive(idx)}
                      onClick={() => pick(idx)}
                      aria-pressed={on}
                    >
                      <span className="bs-check is-dark" aria-hidden>
                        <CheckIcon />
                      </span>
                      <span className="bs-row-text">{p.mgmt}</span>
                      <span className="bs-row-num" aria-hidden>
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="bs-preview is-dark" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`m-${current.id}`}
                  className="bs-preview-inner"
                  initial={reduce ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.24, ease: EASE }}
                >
                  <div>
                    <small>{current.mgmtLive.kicker}</small>
                    <span>{current.mgmtLive.text}</span>
                  </div>
                  <b className="bs-preview-pill is-dark">{current.mgmtLive.pill}</b>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.article>

          {/* Center Sync Bridge */}
          <div className="bs-bridge" aria-hidden>
            <span className="bs-bridge-line" />
            <span className="bs-bridge-node" title="Same live database">
              <svg viewBox="0 0 24 24">
                <path d="M5 9h14l-3.2-3.2M19 15H5l3.2 3.2" />
              </svg>
              <small>Same data</small>
            </span>
            <span className="bs-bridge-line" />
          </div>

          {/* Right Light Card: For employees */}
          <motion.article
            className="bs-card bs-card-light"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE, delay: reduce ? 0 : 0.08 }}
          >
            <div className="bs-card-top">
              <span className="bs-role-badge is-light">Self-service · Gate</span>
              <span className="bs-pair-pill is-light">{current.tag}</span>
            </div>

            <h3 className="bs-card-title">For employees</h3>
            <p className="bs-card-sub">
              Fewer questions to HR, because people can see their own records.
            </p>

            <ul className="bs-list" role="list">
              {PAIRS.map((p, idx) => {
                const on = idx === active;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      className={`bs-row is-light${on ? " is-on" : ""}`}
                      onMouseEnter={() => setActive(idx)}
                      onClick={() => pick(idx)}
                      aria-pressed={on}
                    >
                      <span className="bs-check is-light" aria-hidden>
                        <CheckIcon />
                      </span>
                      <span className="bs-row-text">{p.emp}</span>
                      <span className="bs-row-num" aria-hidden>
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="bs-preview is-light" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`e-${current.id}`}
                  className="bs-preview-inner"
                  initial={reduce ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.24, ease: EASE }}
                >
                  <div>
                    <small>{current.empLive.kicker}</small>
                    <span>{current.empLive.text}</span>
                  </div>
                  <b className="bs-preview-pill is-light">{current.empLive.pill}</b>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
