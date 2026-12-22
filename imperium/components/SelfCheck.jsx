"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const PROBLEMS = [
  {
    title: "Attendance still entered in Excel",
    note: "The biometric machine is there, but HR types the data again",
    area: "Attendance",
    fix: "Punches flow from the readers straight into the daily muster. No re-typing.",
    setup: [["sw", "Time & Attendance"]],
  },
  {
    title: "Proxy attendance",
    note: "Someone marks attendance for a colleague who isn't there",
    area: "Access",
    fix: "Face recognition with anti-spoofing confirms the actual person at the gate.",
    setup: [["hw", "Face recognition terminals"]],
  },
  {
    title: "Salary disputes every month",
    note: "Late marks and overtime are questioned on payday",
    area: "Payroll",
    fix: "Late marks, half days and OT follow grade rules, the same way for everyone.",
    setup: [
      ["sw", "Time & Attendance"],
      ["sw", "Payroll"],
    ],
  },
  {
    title: "Paper visitor register",
    note: "No quick way to know who is inside right now",
    area: "Visitors",
    fix: "Webcam photo, printed pass and exit time for every visitor. Security sees who is inside.",
    setup: [["sw", "Visitor Management"]],
  },
  {
    title: "Different vendors for every system",
    note: "CCTV, biometrics and software, each with its own support",
    area: "One vendor",
    fix: "One Pune team supplies, installs and supports the hardware and the software.",
    setup: [["sv", "Single point of support"]],
  },
  {
    title: "Manual canteen records",
    note: "Coupons counted and deductions calculated by hand",
    area: "Canteen",
    fix: "Canteen readers count every meal, split the cost by grade and feed deductions.",
    setup: [
      ["sw", "Canteen Management"],
      ["hw", "Canteen card readers"],
    ],
  },
  {
    title: "Leave on WhatsApp or paper",
    note: "Requests get missed and balances don't add up",
    area: "Leave",
    fix: "Employees apply, managers approve, and balances and the muster update on their own.",
    setup: [["sw", "Leave & self-service"]],
  },
  {
    title: "Open entry gates",
    note: "People walk in without any check or record",
    area: "Security",
    fix: "Flap and boom barriers open only for a valid face or card, logging every entry.",
    setup: [
      ["hw", "Flap & boom barriers"],
      ["hw", "CCTV cameras"],
    ],
  },
];

const GROUPS = [
  ["sw", "Software"],
  ["hw", "Hardware"],
  ["sv", "Service"],
];

function headline(n) {
  if (n === 0) return "Select what happens at your site to see how Aspen handles it.";
  if (n === 1) return "Here's how Aspen fixes it:";
  if (n === 2) return "Here's how Aspen fixes both:";
  if (n <= 5) return "That's a lot of manual work. Here's how Aspen fixes each one:";
  return "Your whole gate-to-payroll chain needs connecting. Here's how Aspen does it:";
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden>
      <path d="m3.5 8.4 2.9 2.9 6.1-6.6" />
    </svg>
  );
}

export default function SelfCheck() {
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState(() => new Set());
  const panelRef = useRef(null);
  const sectionRef = useRef(null);
  const [showBar, setShowBar] = useState(false);

  const list = useMemo(() => [...picked].sort((a, b) => a - b), [picked]);
  const n = list.length;

  const setup = useMemo(() => {
    const out = { sw: [], hw: [], sv: [] };
    list.forEach((i) =>
      PROBLEMS[i].setup.forEach(([g, label]) => {
        if (!out[g].includes(label)) out[g].push(label);
      }),
    );
    return out;
  }, [list]);

  const interest =
    setup.hw.length && setup.sw.length
      ? "Multiple products / not sure"
      : setup.hw.length
        ? "Security consultation"
        : "HRMS demo";

  const details = n
    ? `Problems we face:\n${list.map((i) => `- ${PROBLEMS[i].title}`).join("\n")}`
    : "";

  const toggle = (i) =>
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const allOn = n === PROBLEMS.length;
  const toggleAll = () => setPicked(allOn ? new Set() : new Set(PROBLEMS.map((_, i) => i)));

  // Phone helper: a floating summary while the result panel is out of view
  useEffect(() => {
    const panel = panelRef.current;
    const section = sectionRef.current;
    if (!panel || !section) return;
    let panelSeen = false;
    let sectionSeen = false;
    const sync = () => setShowBar(sectionSeen && !panelSeen);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === panel) panelSeen = e.isIntersecting;
        else sectionSeen = e.isIntersecting;
      });
      sync();
    });
    io.observe(panel);
    io.observe(section);
    return () => io.disconnect();
  }, []);

  const scrollToPanel = () =>
    panelRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });

  const fade = reduce
    ? { initial: false, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 10, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -6, scale: 0.98 },
      };

  return (
    <section ref={sectionRef} className="sc" id="check" aria-labelledby="sc-title">
      <div className="sc-bg" aria-hidden />

      <div className="sc-inner">
        <motion.header
          className="sc-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="sc-eyebrow">
            <span className="sc-eyebrow-dot" aria-hidden />
            Quick self-check
          </span>
          <h2 id="sc-title" className="sc-title">
            Which of these happen at <span>your workplace?</span>
          </h2>
          <p className="sc-lead">Pick the ones you face. We&apos;ll show you how Aspen handles each of them.</p>
        </motion.header>

        <div className="sc-grid">
          <div className="sc-pick">
            <div className="sc-pick-bar">
              <span>
                Tap all that apply
              </span>
              <button type="button" className="sc-link" onClick={toggleAll}>
                {allOn ? "Clear all" : "Select all"}
              </button>
            </div>

            <div className="sc-opts" role="group" aria-label="Problems at your site">
              {PROBLEMS.map((p, i) => {
                const on = picked.has(i);
                return (
                  <motion.button
                    key={p.title}
                    type="button"
                    className={`sc-opt${on ? " is-on" : ""}`}
                    aria-pressed={on}
                    onClick={() => toggle(i)}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.55, ease: EASE, delay: reduce ? 0 : (i % 2) * 0.06 + Math.floor(i / 2) * 0.05 }}
                  >
                    <span className="sc-box" aria-hidden>
                      <Check />
                    </span>
                    <span className="sc-opt-text">
                      <span className="sc-opt-title">{p.title}</span>
                      <small>{p.note}</small>
                    </span>
                    <span className="sc-opt-tag" aria-hidden>
                      {p.area}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <aside ref={panelRef} className="sc-panel" aria-live="polite">
            <div className="sc-panel-glow" aria-hidden />

            <div className="sc-score">
              <span className="sc-score-num">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.b
                    key={n}
                    initial={reduce ? false : { y: "60%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { y: "-60%", opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    {n}
                  </motion.b>
                </AnimatePresence>
              </span>
              <span className="sc-score-of">of {PROBLEMS.length} selected</span>
            </div>

            <div className="sc-meter" aria-hidden>
              {PROBLEMS.map((p, i) => (
                <i key={p.title} className={i < n ? "is-on" : undefined} style={{ transitionDelay: `${i * 25}ms` }} />
              ))}
            </div>

            <p className="sc-say">{headline(n)}</p>

            {n === 0 ? (
              <div className="sc-empty">
                <span className="sc-empty-icon" aria-hidden>
                  <svg viewBox="0 0 24 24">
                    <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
                    <path d="M8 12h8M12 8v8" />
                  </svg>
                </span>
                Your Aspen setup builds here as you select problems.
              </div>
            ) : (
              <>
                <ul className="sc-fixes">
                  <AnimatePresence initial={false}>
                    {list.map((i) => (
                      <motion.li key={PROBLEMS[i].title} layout={!reduce} {...fade} transition={{ duration: 0.32, ease: EASE }}>
                        <b>{PROBLEMS[i].area}</b>
                        {PROBLEMS[i].fix}
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="sc-setup">
                  <span className="sc-setup-label">Your Aspen setup</span>
                  {GROUPS.filter(([g]) => setup[g].length).map(([g, label]) => (
                    <div key={g} className="sc-setup-row">
                      <span className="sc-setup-group">{label}</span>
                      <span className="sc-chips">
                        <AnimatePresence initial={false}>
                          {setup[g].map((item) => (
                            <motion.span
                              key={item}
                              className={`sc-chip is-${g}`}
                              layout={!reduce}
                              initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.85 }}
                              transition={{ duration: 0.25, ease: EASE }}
                            >
                              {item}
                            </motion.span>
                          ))}
                        </AnimatePresence>
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}

            <a
              className="sc-cta"
              href="#book"
              data-interest={n ? interest : "HRMS demo"}
              data-details={details || undefined}
            >
              {n ? "See it on my site — book a demo" : "Book a free demo"}
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </aside>
        </div>
      </div>

      <AnimatePresence>
        {showBar && n > 0 && (
          <motion.button
            type="button"
            className="sc-float"
            onClick={scrollToPanel}
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <span className="sc-float-count">{n}</span>
            <span>
              {n === 1 ? "problem" : "problems"} selected
              <small>See how Aspen fixes {n === 1 ? "it" : "them"}</small>
            </span>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}
