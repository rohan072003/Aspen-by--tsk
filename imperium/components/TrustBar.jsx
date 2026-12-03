import { TRUST } from "@/lib/aspen";

const ICONS = [
  // location
  <svg key="loc" width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M12 22s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12Z"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <circle cx="12" cy="10" r="2.1" stroke="currentColor" strokeWidth="1.7" />
  </svg>,
  // layers / stack
  <svg key="stack" width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M4 8.5 12 4l8 4.5-8 4.5L4 8.5Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="m4 12.5 8 4.5 8-4.5M4 16.5 12 21l8-4.5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>,
  // people
  <svg key="people" width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
    <circle cx="9" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.7" />
    <circle cx="16" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.7" />
    <path
      d="M4.5 18.5c.8-2.6 2.8-4 5.5-4s4.7 1.4 5.5 4M14 14.5c1.7.2 3.2 1.1 4 2.8"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>,
  // target
  <svg key="target" width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M12 8.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path
      d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6.1 6.1l1.6 1.6M16.3 16.3l1.6 1.6M17.9 6.1l-1.6 1.6M7.7 16.3l-1.6 1.6"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>,
];

function TrustItem({ text, icon, hidden }) {
  return (
    <span
      className="trust-item inline-flex shrink-0 items-center gap-3 whitespace-nowrap"
      aria-hidden={hidden || undefined}
    >
      <span className="trust-item-icon inline-flex h-8 w-8 items-center justify-center rounded-full">
        {icon}
      </span>
      <span className="trust-item-label">{text}</span>
      <span className="trust-sep" aria-hidden />
    </span>
  );
}

export default function TrustBar() {
  // One half must be wide enough for large screens; duplicate exactly 2× for -50% loop
  const unit = [...TRUST, ...TRUST, ...TRUST];
  const loop = [...unit, ...unit];

  return (
    <section
      className="trust-marquee relative z-[2] border-b border-[var(--asp-line)]"
      aria-label="Aspen at a glance"
    >
      <div className="trust-marquee-inner overflow-hidden py-[0.95rem]">
        <div
          className="trust-track"
          tabIndex={0}
          aria-label="Pune-based company. Software and hardware solutions. Consultation-led approach. Solutions tailored to requirements."
        >
          {loop.map((item, i) => (
            <TrustItem
              key={`${item}-${i}`}
              text={item}
              icon={ICONS[i % ICONS.length]}
              hidden={i >= unit.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
