"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const QUOTES = [
  {
    quote:
      "Late marks and overtime used to be argued every payday. Now the muster comes straight from the face terminals and nobody questions it.",
    name: "Sunil Kale",
    role: "HR Manager",
    org: "Auto components · Chakan",
  },
  {
    quote:
      "Aspen surveyed our three gates, kept two of our old biometric machines and quoted only what we actually needed.",
    name: "Meera Joshi",
    role: "Admin Head",
    org: "Engineering college · Pune",
  },
  {
    quote:
      "Salary inputs are ready on the first of the month. The PF and ESIC files used to take my team two full days.",
    name: "Rahul Deshpande",
    role: "Finance Controller",
    org: "Pharma unit · Ranjangaon",
  },
  {
    quote:
      "Our society replaced the paper visitor register with Aspen. Residents get a photo of every guest before the gate opens.",
    name: "Anil Kulkarni",
    role: "Secretary",
    org: "Housing society · Baner",
  },
  {
    quote:
      "Night shifts that end the next morning were always a mess in Excel. Aspen closes them correctly without anyone touching the data.",
    name: "Priya Shinde",
    role: "Plant HR Executive",
    org: "Forging plant · Bhosari",
  },
  {
    quote:
      "One vendor for cameras, barriers and the HR software. When something needs attention, there is exactly one number to call.",
    name: "Vikram Patil",
    role: "Plant Head",
    org: "Packaging unit · Talegaon",
  },
  {
    quote:
      "Contract labour attendance and GST billing finally match. The monthly reconciliation with our contractors takes an hour now.",
    name: "Nitin Gaikwad",
    role: "Admin Manager",
    org: "Logistics park · Chakan",
  },
  {
    quote:
      "Canteen coupons are gone. Meals are counted at the reader and the deductions show up in payroll on their own.",
    name: "Kavita Rao",
    role: "HR Business Partner",
    org: "Electronics plant · Hinjewadi",
  },
  {
    quote:
      "Employees check their own leave balance and payslips on the app, so the queue outside the HR cabin has disappeared.",
    name: "Sameer Bhosale",
    role: "Head of HR",
    org: "Textile mill · Baramati",
  },
  {
    quote:
      "The Aspen team trained our supervisors on site and was back the same week when we added a new gate lane.",
    name: "Deepa Mane",
    role: "Operations Manager",
    org: "Food processing · Shirwal",
  },
];

const COLUMNS = [QUOTES.filter((_, i) => i % 2 === 0), QUOTES.filter((_, i) => i % 2 === 1)];

function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}

function Card({ item, dark, hidden }) {
  return (
    <li className={`tm-card${dark ? " is-dark" : ""}`} aria-hidden={hidden || undefined}>
      <svg className="tm-mark" viewBox="0 0 32 24" aria-hidden>
        <path d="M0 24V14C0 6.3 4.2 1.6 12.6 0l1.3 3.4C9.4 4.8 7.2 7.5 7 11.4h6.2V24H0Zm18.8 0V14c0-7.7 4.2-12.4 12.6-14L32.7 3.4c-4.5 1.4-6.7 4.1-6.9 8H32V24H18.8Z" />
      </svg>
      <p className="tm-quote">{item.quote}</p>
      <div className="tm-person">
        <span className="tm-avatar" aria-hidden>
          {initials(item.name)}
        </span>
        <span className="tm-who">
          <b>{item.name}</b>
          <small>{item.role}</small>
        </span>
        <span className="tm-org">{item.org}</span>
      </div>
    </li>
  );
}

function Column({ items, reverse, startDark }) {
  return (
    <div className={`tm-col${reverse ? " is-reverse" : ""}`}>
      <ul className="tm-track">
        {[0, 1].map((copy) =>
          items.map((item, i) => (
            <Card
              key={`${item.name}-${copy}`}
              item={item}
              dark={(i % 2 === 0) === startDark}
              hidden={copy === 1}
            />
          )),
        )}
      </ul>
    </div>
  );
}

export default function Testimonials() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="tm" id="testimonials" aria-labelledby="tm-title">
      <div className="tm-inner">
        <motion.div
          className="tm-side"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="tm-eyebrow">
            <span className="tm-eyebrow-dot" aria-hidden />
            Testimonials
          </span>
          <h2 id="tm-title" className="tm-title">
            Trusted by HR teams, <span>plant heads &amp; societies</span>
          </h2>
          <div className="tm-sub">
            <p>Factories, institutions and housing societies across Pune run on Aspen.</p>
            <a className="asp-btn" href="#book" data-interest="HRMS demo">
              Talk to us <span aria-hidden>→</span>
            </a>
          </div>

          <figure className="tm-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/testimonials-team.jpg"
              alt="HR manager and plant head reviewing attendance on a tablet beside a face terminal and flap barrier"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="tm-photo-chip">
              <span className="tm-photo-dot" aria-hidden />
              Gate scan to payslip, on one system
            </figcaption>
          </figure>
        </motion.div>

        <div className={`tm-wall${onScreen ? "" : " is-paused"}`}>
          <Column items={COLUMNS[0]} startDark={false} />
          <Column items={COLUMNS[1]} startDark reverse />
        </div>
      </div>
    </section>
  );
}
