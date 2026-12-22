"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];
const CYCLE_MS = 5200;

// Grounded in docs/client/aspen-software-catalogue.pdf (Shift F 07:00–15:30, Shift N 19:00–03:30,
// Grade rules, Contractor worker link, Canteen reader #152 ₹50 = ₹14 worker + ₹36 company, Visitor pass).
const PROFILES = [
  {
    id: "day",
    code: "EMP-0184",
    name: "Priya Kulkarni",
    shortLabel: "Day shift",
    init: "PK",
    dept: "Production · Line 2",
    grade: "Grade S2 · Skilled",
    shift: "Shift F · 07:00–15:30",
    live: {
      attendance: { left: "In 06:55 · Out 15:34", badge: "P · Present", tone: "ok" },
      leave: { left: "CL 6.5 · PL 12 · SL 5", badge: "1 CL → Muster", tone: "cy" },
      payroll: { left: "26 paid days · PF · ESIC · PT", badge: "Slip ready", tone: "ok" },
      shifts: { left: "07:00–15:30 · Break 11:00", badge: "Sunday WO", tone: "cy" },
      visitors: { left: "Host: Priya K. · 11:30 slot", badge: "Pass #104 In", tone: "ok" },
      canteen: { left: "12:48 Reader #152 · Lunch", badge: "Share → Pay", tone: "cy" },
    },
  },
  {
    id: "night",
    code: "EMP-0241",
    name: "Vikram Gaikwad",
    shortLabel: "Night shift",
    init: "VG",
    dept: "Maintenance",
    grade: "Grade S3 · High Skilled",
    shift: "Shift N · 19:00–03:30",
    live: {
      attendance: { left: "In 18:56 · Out 03:35 (+1d)", badge: "Night closed", tone: "ok" },
      leave: { left: "Comp-off +1.0 earned", badge: "Manager OK", tone: "ok" },
      payroll: { left: "25d + Night allow. + 4h OT", badge: "PF · PT slab", tone: "cy" },
      shifts: { left: "19:00–03:30 next-day out", badge: "2nd & 4th WO", tone: "cy" },
      visitors: { left: "Host: Maint. · OEM service", badge: "Out 18:10", tone: "neutral" },
      canteen: { left: "20:05 Reader #152 · Dinner", badge: "19:30–21:30", tone: "cy" },
    },
  },
  {
    id: "contract",
    code: "CON-0092",
    name: "Sagar Chavan",
    shortLabel: "Contract crew",
    init: "SC",
    dept: "Stores · Contractor",
    grade: "Grade C1 · Contract",
    shift: "4-shift Relay · Wk 2",
    live: {
      attendance: { left: "In 07:09 · 5m margin", badge: "LP · Late 9m", tone: "warn" },
      leave: { left: "Grade C1 eligibility matrix", badge: "Auto-policy", tone: "cy" },
      payroll: { left: "24d · Canteen −₹336", badge: "GST bill ready", tone: "ok" },
      shifts: { left: "Relay A → B → C → N", badge: "Auto-rotates", tone: "cy" },
      visitors: { left: "Gate 2 · Vehicle + material", badge: "Photo logged", tone: "ok" },
      canteen: { left: "12:45 Lunch · ₹50 rate", badge: "₹14 + ₹36 Co.", tone: "ok" },
    },
  },
];

const MODULES = [
  {
    id: "attendance",
    title: "Time & Attendance",
    tag: "Gate → Muster",
    body: "Punches from face and biometric terminals land in shift-wise attendance with late marks, half days and overtime worked out by grade.",
    interest: "Time & attendance",
    details: "Interested in Time & Attendance (biometric sync, grade rules & daily muster).",
    links: ["shifts", "leave", "payroll"],
    linkNote: { shifts: "Reads shift timings", leave: "Pulls approved leave", payroll: "Feeds paid days & OT" },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5v4.8l3.2 2" />
      </svg>
    ),
  },
  {
    id: "leave",
    title: "Leave Management",
    tag: "Policy by grade",
    body: "Leave policies by grade, balances, sandwich rules and manager approvals. Approved leave reflects straight in the muster and salary inputs.",
    interest: "Leave management",
    details: "Interested in Leave Management (grade policies, comp-off & self-service approvals).",
    links: ["attendance", "payroll"],
    linkNote: { attendance: "Writes into muster", payroll: "Updates paid & balance days" },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
        <path d="M3.5 9.8h17M8.5 3.2v3.4M15.5 3.2v3.4" />
        <path d="m9.2 14.5 2 2 3.8-4" />
      </svg>
    ),
  },
  {
    id: "payroll",
    title: "Payroll",
    tag: "One month-end run",
    body: "Pay structures, earnings and deductions with PF, ESIC, PT, LWF and TDS statements, payslips and bank files from the same figures.",
    interest: "Payroll software",
    details: "Interested in Payroll software (pay structures, PF/ESIC/PT compliance & payslips).",
    links: ["attendance", "leave", "canteen"],
    linkNote: { attendance: "From muster days & OT", leave: "From leave balances", canteen: "Pulls meal deductions" },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M7 5.5h10M7 9.8h10M7 5.5c4.6 0 4.6 8.5 0 8.5h-1l7.2 5.5" />
      </svg>
    ),
  },
  {
    id: "shifts",
    title: "Shift Management",
    tag: "Relays & night shifts",
    body: "Rotating relays, night shifts that close the next morning and weekly-off patterns assigned by department or grade, without spreadsheets.",
    interest: "Time & attendance",
    details: "Interested in Shift Management (rotating relays, night shifts & weekly-off rules).",
    links: ["attendance", "payroll"],
    linkNote: { attendance: "Matches punches to shift", payroll: "Sets night & OT rules" },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M4 8h15l-3.2-3.2M20 16H5l3.2 3.2" />
      </svg>
    ),
  },
  {
    id: "visitors",
    title: "Visitor Management",
    tag: "Host + gate pass",
    body: "Pre-booked host appointments, webcam photo passes at the gate and recorded check-out instead of a paper register.",
    interest: "Visitor management",
    details: "Interested in Visitor Management (appointments, webcam photo passes & gate check-out).",
    links: ["attendance"],
    linkNote: { attendance: "Uses employee host directory" },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden>
        <circle cx="9.5" cy="8.5" r="3.2" />
        <path d="M3.8 19.2c.8-3 3-4.7 5.7-4.7s4.9 1.7 5.7 4.7" />
        <path d="M18 7.5v5M15.5 10h5" />
      </svg>
    ),
  },
  {
    id: "canteen",
    title: "Canteen Management",
    tag: "Slot + grade split",
    body: "Meal entries matched by time slot on each reader, split between employee and company by grade, with monthly deduction reports.",
    interest: "Canteen management",
    details: "Interested in Canteen Management (reader time slots, grade subsidy split & payroll deductions).",
    links: ["payroll", "attendance"],
    linkNote: { payroll: "Sends staff share to salary", attendance: "Uses grade & contractor master" },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M6 3.5v7.2a2.2 2.2 0 0 0 4.4 0V3.5M8.2 3.5v17M16.5 3.5c-2.2 2.2-2.2 6.5 0 8.5v8.5" />
      </svg>
    ),
  },
];

export default function HrmsModules() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [profileIdx, setProfileIdx] = useState(0);
  const [locked, setLocked] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoPlay = !reduce && !locked && !paused && visible && hovered === null;

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setProfileIdx((i) => (i + 1) % PROFILES.length);
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, [autoPlay]);

  const profile = PROFILES[profileIdx];
  const activeMod = hovered ? MODULES.find((m) => m.id === hovered) : null;

  const selectProfile = (idx) => {
    setProfileIdx(idx);
    setLocked(true);
  };

  return (
    <section
      ref={sectionRef}
      className="hm"
      id="hrms"
      aria-labelledby="hm-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setHovered(null);
      }}
    >
      <div className="hm-bg" aria-hidden />

      <div className="hm-inner">
        <motion.header
          className="hm-head"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="hm-eyebrow">
            <span className="hm-eyebrow-dot" aria-hidden />
            Aspen HRMS
          </span>
          <h2 id="hm-title" className="hm-title">
            Everything your HR team needs, <span>in one place</span>
          </h2>
          <p className="hm-lead">
            Every module works from the same employee, shift and grade data, so nothing is typed twice.
          </p>
        </motion.header>

        {/* Shared Employee Master Record spine */}
        <motion.div
          className="hm-spine"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: EASE, delay: reduce ? 0 : 0.08 }}
        >
          <div className="hm-spine-top">
            <div className="hm-spine-kicker">
              <span className="hm-pulse" aria-hidden />
              <span className="hm-spine-label">Shared employee record</span>
              <span className="hm-spine-sub">Switch a profile — watch all 6 modules update</span>
            </div>

            <div className="hm-tabs" role="tablist" aria-label="Sample employee records">
              {PROFILES.map((p, idx) => {
                const on = idx === profileIdx;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    className={`hm-tab${on ? " is-on" : ""}`}
                    onClick={() => selectProfile(idx)}
                  >
                    <span className="hm-tab-avatar" aria-hidden>
                      {p.init}
                    </span>
                    <span className="hm-tab-copy">
                      <b>{p.shortLabel}</b>
                      <small>{p.name}</small>
                    </span>
                    {on && autoPlay && (
                      <motion.span
                        key={`bar-${p.id}`}
                        className="hm-tab-progress"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                        aria-hidden
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hm-master" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={profile.id}
                className="hm-master-row"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <span className="hm-field">
                  <i>Code</i>
                  <b>{profile.code}</b>
                </span>
                <span className="hm-field">
                  <i>Employee</i>
                  <b>{profile.name}</b>
                </span>
                <span className="hm-field">
                  <i>Department</i>
                  <b>{profile.dept}</b>
                </span>
                <span className="hm-field">
                  <i>Grade</i>
                  <b>{profile.grade}</b>
                </span>
                <span className="hm-field">
                  <i>Assigned shift</i>
                  <b>{profile.shift}</b>
                </span>
                <span className="hm-sync-pill">
                  <svg viewBox="0 0 16 16" aria-hidden>
                    <path d="m3 8.2 3 3 7-6.8" />
                  </svg>
                  Entered once · Shared across 6 modules
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* 3x2 Module Grid */}
        <div className="hm-grid">
          {MODULES.map((mod, i) => {
            const readout = profile.live[mod.id];
            const isFocus = hovered === mod.id;
            const isLinked = Boolean(activeMod && activeMod.links.includes(mod.id));
            const isDim = Boolean(activeMod && !isFocus && !isLinked);
            const relationText = isLinked ? activeMod.linkNote[mod.id] : mod.tag;

            return (
              <motion.article
                key={mod.id}
                className={`hm-card${isFocus ? " is-focus" : ""}${isLinked ? " is-linked" : ""}${isDim ? " is-dim" : ""}`}
                onMouseEnter={() => setHovered(mod.id)}
                onFocus={() => setHovered(mod.id)}
                onBlur={() => setHovered(null)}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  ease: EASE,
                  delay: reduce ? 0 : (i % 3) * 0.06 + Math.floor(i / 3) * 0.07,
                }}
              >
                <span
                  className="hm-card-bg"
                  aria-hidden
                  style={{ backgroundImage: `url(/hrms/${mod.id}.jpg)` }}
                />
                <div className="hm-card-top">
                  <span className="hm-icon" aria-hidden>
                    {mod.icon}
                  </span>
                  <span className={`hm-tag${isLinked ? " is-linked" : ""}`}>
                    {isLinked && <span className="hm-tag-dot" aria-hidden />}
                    {relationText}
                  </span>
                </div>

                <h3 className="hm-card-title">{mod.title}</h3>
                <p className="hm-card-body">{mod.body}</p>

                <div className="hm-live" aria-label={`Sample ${mod.title} output for ${profile.name}`}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${profile.id}-${mod.id}`}
                      className="hm-live-inner"
                      initial={reduce ? false : { opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -5 }}
                      transition={{ duration: 0.24, ease: EASE }}
                    >
                      <span className="hm-live-left">
                        <i className="hm-live-dot" aria-hidden />
                        {readout.left}
                      </span>
                      <span className={`hm-live-badge is-${readout.tone}`}>{readout.badge}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="hm-card-foot">
                  <a
                    href="#book"
                    data-interest={mod.interest}
                    data-details={mod.details}
                    className="hm-cta-link"
                  >
                    Ask for a demo
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom capability strip from the Software Catalogue */}
        <motion.div
          className="hm-foot"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className="hm-foot-items">
            <span className="hm-foot-item">
              <svg viewBox="0 0 20 20" aria-hidden>
                <path d="m4.5 10.5 3.4 3.4 7.6-8" />
              </svg>
              Employee &amp; manager self-service included
            </span>
            <span className="hm-foot-item">
              <svg viewBox="0 0 20 20" aria-hidden>
                <path d="m4.5 10.5 3.4 3.4 7.6-8" />
              </svg>
              Contract labour &amp; GST billing supported
            </span>
            <span className="hm-foot-item">
              <svg viewBox="0 0 20 20" aria-hidden>
                <path d="m4.5 10.5 3.4 3.4 7.6-8" />
              </svg>
              Exports to Excel, PDF, CSV &amp; bank / PF / ESIC files
            </span>
          </div>

          <a
            href="#book"
            data-interest="HRMS demo"
            data-details="Interested in a full Aspen HRMS walkthrough across Attendance, Leave, Shifts, Visitor, Canteen & Payroll."
            className="hm-foot-btn"
          >
            Book full HRMS walkthrough
            <svg viewBox="0 0 20 20" aria-hidden>
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
