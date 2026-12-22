"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const PHASE_MS = 1150;
const EASE = [0.22, 1, 0.36, 1];

const PEOPLE = [
  { name: "Sneha Deshmukh", init: "SD", dept: "HR", time: "6:49", status: "on" },
  { name: "Priya Kulkarni", init: "PK", dept: "Assembly", time: "6:52", status: "on" },
  { name: "Vikram Gaikwad", init: "VG", dept: "Quality", time: "6:55", status: "on" },
  { name: "Amit Patil", init: "AP", dept: "Maintenance", time: "6:58", status: "on" },
  { name: "Neha Shinde", init: "NS", dept: "Accounts", time: "7:03", status: "lt" },
  { name: "Rahul Jadhav", init: "RJ", dept: "Stores", time: "7:06", status: "lt" },
];

const EARLIER = [
  { name: "Kiran More", init: "KM", time: "6:31", status: "on", gate: "Gate 1" },
  { name: "Pooja Pawar", init: "PP", time: "6:38", status: "on", gate: "Gate 2" },
  { name: "Sagar Chavan", init: "SC", time: "6:44", status: "on", gate: "Gate 1" },
];

const STATUS = { on: "Present", lt: "Late" };

const STEPS = [
  { title: "Scan", note: "Face verified at the gate", icon: "face" },
  { title: "Sync", note: "Punch reaches Aspen HRMS", icon: "cloud" },
  { title: "Process", note: "Shift & late rules applied", icon: "gear" },
  { title: "Calculate", note: "Salary inputs updated", icon: "rupee" },
  { title: "Secure", note: "Entry logged on CCTV", icon: "shield" },
];

const ICONS = {
  face: (
    <>
      <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
      <circle cx="12" cy="10" r="2.5" />
      <path d="M8 17c.8-2 2.2-3 4-3s3.2 1 4 3" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z" />
      <path d="M12 11v5M9.5 13.5 12 11l2.5 2.5" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
    </>
  ),
  rupee: <path d="M7 5h10M7 9h10M7 5c5 0 5 8 0 8h-1l7 7" />,
  shield: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

const LOGOS = [
  { name: "Bridgestone", src: "/clients/trust/bridgestone.svg", h: 0.85 },
  { name: "Symbiosis", src: "/clients/trust/symbiosis.png", h: 1.05 },
  { name: "Sodexo", src: "/clients/trust/sodexo.png", h: 1.3 },
  { name: "Kaeser Compressors", src: "/clients/trust/kaeser.png", h: 1.35 },
  { name: "FRDC", src: "/clients/trust/frdc.png", h: 1.4 },
];

const PATHS = {
  sync: "M168 236 C 200 236, 196 150, 228 150",
  calc: "M412 326 C 412 344, 452 340, 452 360",
  camera: "M93 78 L93 58",
  barrier: "M93 450 L93 472",
};

function Icon({ name, className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ICONS[name]}
    </svg>
  );
}

function Comet({ d, play, id, delay = 0 }) {
  return (
    <>
      <path d={d} className="ch-wire" />
      {play ? (
        <motion.path
          key={id}
          d={d}
          className="ch-comet"
          pathLength={1}
          strokeDasharray="0.22 1"
          initial={{ strokeDashoffset: 0.22 }}
          animate={{ strokeDashoffset: -1 }}
          transition={{ duration: 0.85, ease: EASE, delay }}
        />
      ) : null}
    </>
  );
}

function Rolling({ value }) {
  return (
    <span className="ch-roll">
      <motion.span
        key={value}
        initial={{ y: "60%", opacity: 0.2 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        {value}
      </motion.span>
    </span>
  );
}

function Terminal({ person, verified, gate }) {
  return (
    <div className="ch-term">
      <div className="ch-term-lightbar" />
      <div className="ch-term-cams" aria-hidden>
        <span />
        <span />
      </div>

      <div className="ch-term-screen">
        <div className="ch-term-status">
          <span>{gate}</span>
          <span className="ch-term-signal" aria-hidden>
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="ch-term-clock">{person.time}</div>

        <div className={`ch-face ${verified ? "is-verified" : "is-scanning"}`}>
          <span className="ch-face-corner tl" />
          <span className="ch-face-corner tr" />
          <span className="ch-face-corner bl" />
          <span className="ch-face-corner br" />
          <AnimatePresence mode="wait" initial={false}>
            {verified ? (
              <motion.span
                key={`v-${person.init}`}
                className="ch-face-avatar"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {person.init}
                <motion.span
                  className="ch-face-check"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 420, damping: 18 }}
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="m6 12.5 4 4 8-9"
                      stroke="#fff"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.span>
              </motion.span>
            ) : (
              <motion.span
                key={`s-${person.init}`}
                className="ch-face-silhouette"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <svg viewBox="0 0 48 48" fill="none" aria-hidden>
                  <circle cx="24" cy="18" r="8.5" fill="currentColor" />
                  <path d="M8 44c1.6-8.6 8-13.5 16-13.5S38.4 35.4 40 44" fill="currentColor" />
                </svg>
                <span className="ch-face-beam" />
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="ch-term-caption">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={verified ? `n-${person.init}` : "scan"}
              initial={{ y: 6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -6, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {verified ? (
                <>
                  <b>{person.name}</b>
                  <small>Good morning · Verified</small>
                </>
              ) : (
                <>
                  <b>Look at the camera</b>
                  <small>Scanning face…</small>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="ch-term-pad" aria-hidden />
      <div className="ch-term-brand">ASPEN</div>
    </div>
  );
}

export default function ConnectedHero() {
  const reduce = useReducedMotion();
  const rootRef = useRef(null);
  const [tick, setTick] = useState(5 * 1 + 2);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || hover || !visible) return;
    const t = window.setTimeout(() => setTick((v) => v + 1), PHASE_MS);
    return () => window.clearTimeout(t);
  }, [tick, reduce, hover, visible]);

  const phase = tick % 5;
  const cycle = Math.floor(tick / 5);
  const inDay = cycle % PEOPLE.length;
  const person = PEOPLE[inDay];
  const gate = inDay % 2 ? "Gate 2" : "Gate 1";
  const verified = phase >= 1;

  const punched = PEOPLE.slice(0, inDay + (phase >= 2 ? 1 : 0)).map((p, i) => ({
    ...p,
    gate: i % 2 ? "Gate 2" : "Gate 1",
  }));
  const rows = [...EARLIER, ...punched].slice(-5).reverse();
  const present = 171 + punched.length;
  const late = 7 + punched.filter((p) => p.status === "lt").length;
  const ready = 132 + inDay + (phase >= 3 ? 1 : 0);
  const readyPct = Math.round((ready / 184) * 100);
  const secured = phase === 4;

  return (
    <section ref={rootRef} id="home" className="ch-hero" aria-label="Aspen connected system">
      <div className="ch-bg" aria-hidden>
        <div className="ch-bg-grid" />
        <div className="ch-bg-glow" />
      </div>

      <div className="ch-inner">
        <div className="ch-copy">
          <motion.div
            className="ch-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="ch-live-dot" aria-hidden />
            Face terminals · CCTV · Barriers · HRMS
          </motion.div>

          <motion.h1
            className="ch-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
          >
            Attendance, Payroll &amp; Security.{" "}
            <span className="ch-title-accent">
              One Connected System.
              <span className="ch-title-signal" aria-hidden />
            </span>
          </motion.h1>

          <motion.p
            className="ch-lead"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
          >
            Aspen supplies the face-scan terminals, CCTV and barriers at your gate,
            and the HR software that turns every punch into attendance, leave and
            salary. Installed and supported by our Pune team.
          </motion.p>

          <motion.div
            className="ch-cta"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
          >
            <a className="ch-btn ch-btn-primary" href="#book" data-interest="HRMS demo">
              Book a Free Demo
              <span aria-hidden>→</span>
            </a>
            <a className="ch-btn ch-btn-ghost" href="#experience">
              <span className="ch-play" aria-hidden>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />
                </svg>
              </span>
              See it in action
            </a>
          </motion.div>

          <motion.ul
            className="ch-ticks"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <li>Hardware + software</li>
            <li>On-site installation</li>
            <li>Local Pune support</li>
          </motion.ul>

          <motion.div
            className="ch-trusted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            <span className="ch-trusted-label">Trusted at</span>
            <div className="ch-trusted-logos">
              {LOGOS.map((logo) => (
                <span key={logo.name} className="ch-logo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.name} loading="lazy" style={{ height: `${logo.h}rem` }} />
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="ch-stage-wrap"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.15 }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <div className="ch-orbit" aria-hidden>
            <span />
            <span />
          </div>

          <div
            className="ch-stage"
            role="img"
            aria-label="Illustration: a face terminal at the gate sends each punch to the Aspen HRMS dashboard, which updates payroll, while CCTV and barriers log the entry."
          >
            <svg className="ch-wires" viewBox="0 0 600 560" aria-hidden>
              <Comet d={PATHS.sync} play={phase === 1} id={`sync-${tick}`} />
              <Comet d={PATHS.calc} play={phase === 3} id={`calc-${tick}`} />
              <Comet d={PATHS.camera} play={secured} id={`cam-${tick}`} />
              <Comet d={PATHS.barrier} play={secured} id={`bar-${tick}`} delay={0.1} />
            </svg>

            <div className={`ch-cam ${secured ? "is-active" : ""}`}>
              <div className="ch-cam-feed">
                <svg className="ch-cam-art" viewBox="0 0 60 40" aria-hidden>
                  <path d="M0 33h60" stroke="#2e5260" strokeWidth="1" />
                  <path d="M10 33V14M50 33V14M10 14h40" stroke="#3d6676" strokeWidth="1.4" fill="none" />
                  <circle cx="30" cy="19" r="2.6" fill="#9cc7d4" />
                  <path d="M25.5 33c.4-5.6 2-9 4.5-9s4.1 3.4 4.5 9" fill="#9cc7d4" />
                  <rect className="ch-cam-box" x="22" y="14" width="16" height="20" rx="1.5" />
                </svg>
                <span className="ch-cam-rec">REC</span>
                <span className="ch-cam-scan" />
              </div>
              <div className="ch-cam-meta">
                <b>CAM 04 · {gate}</b>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.small
                    key={secured ? "log" : "watch"}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                  >
                    {secured ? `Entry logged ${person.time}` : "Watching entrance"}
                  </motion.small>
                </AnimatePresence>
              </div>
            </div>

            <Terminal person={person} verified={verified} gate={gate} />

            <div className="ch-phase" aria-hidden>
              <span className="ch-phase-icon">
                <Icon name={STEPS[phase].icon} />
              </span>
              <motion.span
                key={phase}
                className="ch-phase-text"
                initial={reduce ? false : { opacity: 0.2, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <em>0{phase + 1}</em>
                <b>{STEPS[phase].title}</b>
                <small>{STEPS[phase].note}</small>
              </motion.span>
              <span className="ch-phase-dots">
                {STEPS.map((s, i) => (
                  <i key={s.title} className={i === phase ? "is-on" : i < phase ? "is-done" : ""} />
                ))}
              </span>
            </div>

            <div className={`ch-barrier ${secured ? "is-open" : ""}`}>
              <div className="ch-barrier-lane" aria-hidden>
                <span className="ch-flap left" />
                <span className="ch-flap right" />
              </div>
              <div>
                <b>Flap barrier · Lane 1</b>
                <small>{secured ? "Open · one person" : "Closed"}</small>
              </div>
            </div>

            <div className={`ch-dash ${phase === 2 ? "is-pulse" : ""}`}>
              <div className="ch-dash-head">
                <span>Aspen HRMS · Today</span>
                <i>● Live</i>
              </div>
              <div className="ch-kpis">
                <div className={phase === 2 ? "is-hot" : ""}>
                  <b>
                    <Rolling value={present} />
                  </b>
                  <small>Present</small>
                </div>
                <div>
                  <b>
                    <Rolling value={late} />
                  </b>
                  <small>Late</small>
                </div>
                <div>
                  <b>6</b>
                  <small>On leave</small>
                </div>
                <div>
                  <b>12</b>
                  <small>Visitors</small>
                </div>
              </div>
              <div className="ch-table">
                <div className="ch-tr ch-th">
                  <span>Employee</span>
                  <span>In time</span>
                  <span>Gate</span>
                  <span>Status</span>
                </div>
                <AnimatePresence initial={false}>
                  {rows.map((r) => (
                    <motion.div
                      key={r.name}
                      layout
                      className="ch-tr"
                      initial={{ opacity: 0, y: -14, backgroundColor: "rgba(14,207,255,0.16)" }}
                      animate={{ opacity: 1, y: 0, backgroundColor: "rgba(14,207,255,0)" }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                    >
                      <span className="ch-emp">
                        <span className="ch-avatar">{r.init}</span>
                        {r.name}
                      </span>
                      <span>{r.time} am</span>
                      <span>{r.gate}</span>
                      <span className={`ch-pill ${r.status}`}>{STATUS[r.status]}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div className={`ch-pay ${phase === 3 ? "is-pulse" : ""}`}>
              <div className="ch-pay-head">
                <span className="ch-pay-icon">
                  <Icon name="rupee" />
                </span>
                <div>
                  <b>Payroll · This month</b>
                  <small>Salary inputs ready</small>
                </div>
                <span className="ch-pay-num">
                  <Rolling value={ready} />
                  <em>/184</em>
                </span>
              </div>
              <div className="ch-pay-bar">
                <motion.i
                  animate={{ width: `${readyPct}%` }}
                  transition={{ duration: 0.7, ease: EASE }}
                />
              </div>
              <div className="ch-pay-tags">
                <span className={phase === 3 ? "is-on" : ""}>Late marks applied</span>
                <span className={phase === 3 ? "is-on" : ""}>OT calculated</span>
                <span>Leave synced</span>
              </div>
            </div>
          </div>

          <p className="ch-note">
            Live illustration with sample data.<span className="ch-note-hover"> Hover to pause.</span>
          </p>
        </motion.div>
      </div>

      <div className="ch-rail-wrap">
        <ol className="ch-rail" aria-label="How a punch travels through Aspen">
          {STEPS.map((step, i) => {
            const state = i === phase ? "is-active" : i < phase ? "is-done" : "";
            return (
              <li key={step.title}>
                <button
                  type="button"
                  className={`ch-step ${state}`}
                  onClick={() => setTick(cycle * 5 + i)}
                  aria-current={i === phase ? "step" : undefined}
                >
                  <span className="ch-step-icon">
                    <Icon name={step.icon} />
                  </span>
                  <span className="ch-step-text">
                    <b>
                      <em>0{i + 1}</em> {step.title}
                    </b>
                    <small>{step.note}</small>
                  </span>
                  <span className="ch-step-bar" aria-hidden>
                    {i === phase ? (
                      <motion.i
                        key={`bar-${tick}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: reduce || hover ? 0 : PHASE_MS / 1000, ease: "linear" }}
                      />
                    ) : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
