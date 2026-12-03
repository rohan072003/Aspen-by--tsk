/**
 * Previous Aspen marketing hero (full-bleed image + copy + trust strip).
 * Currently unused — HomeView uses ScrollHero instead.
 * Kept for reference / restore.
 */
import { ASPEN } from "@/lib/aspen";

const TRUST_ITEMS = [
  {
    title: "Pune-based company",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 22s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle cx="12" cy="10" r="2.1" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    title: "Software & hardware solutions",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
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
      </svg>
    ),
  },
  {
    title: "Consultation-led approach",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="9" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="16" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M4.5 18.5c.8-2.6 2.8-4 5.5-4s4.7 1.4 5.5 4M14 14.5c1.7.2 3.2 1.1 4 2.8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Solutions tailored to requirements",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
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
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-var(--asp-header-h,7.5rem))] flex-col overflow-hidden bg-[#eef0f5]"
      aria-label={ASPEN.name}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-visual.jpg"
        alt=""
        className="hero-bg-img absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-[68%_center] lg:object-[64%_center]"
        aria-hidden
        fetchPriority="high"
      />

      <div className="relative z-[1] flex min-h-[calc(100svh-var(--asp-header-h,7.5rem))] flex-1 flex-col justify-between gap-6 px-4 pb-4 pt-7 font-[family-name:var(--font-aspen-hero)] sm:gap-8 sm:px-6 sm:pb-5 sm:pt-9 lg:px-8 lg:pb-6 lg:pt-10 xl:px-10">
        <div className="hero-animate-copy flex max-w-[28rem] flex-1 flex-col justify-center sm:max-w-[32rem] lg:max-w-[34rem]">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-7 rounded-full bg-[#5B2BE1]" aria-hidden />
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#6b7385]">
              Workplaces · Properties · People
            </span>
          </div>

          <h1 className="mt-4 text-[clamp(2.15rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#100C22] sm:mt-5">
            Technology that works for{" "}
            <span className="relative inline-block text-[#5B2BE1]">
              your business
              <span
                className="absolute inset-x-0 bottom-[0.08em] -z-10 h-[0.34em] rounded-[3px] bg-[rgba(91,43,225,0.16)]"
                aria-hidden
              />
            </span>
          </h1>

          <p className="mt-4 text-[1.05rem] font-medium leading-snug text-[#1d2433] sm:mt-5 sm:text-[1.12rem]">
            Smarter workforce management. Better property security.
          </p>

          <p className="mt-3 max-w-[30rem] text-[0.95rem] font-normal leading-relaxed text-[#5b6578] sm:mt-4 sm:text-[1rem]">
            {ASPEN.subhead}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <a
              href="#book"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#5B2BE1] px-5 text-[0.9rem] font-semibold text-white shadow-[0_16px_34px_-14px_rgba(91,43,225,0.75)] transition hover:brightness-110 sm:px-6"
            >
              Book a demo / consultation
              <span aria-hidden>↗</span>
            </a>
            <a
              href="#products"
              className="group inline-flex items-center gap-3 text-[0.9rem] font-semibold text-[#1d2433] transition hover:text-[#5B2BE1]"
            >
              <span className="inline-grid h-11 w-11 place-items-center rounded-full border border-[#d9dde8] bg-white shadow-[0_8px_20px_-12px_rgba(16,12,34,0.35)] transition group-hover:border-[#5B2BE1] group-hover:text-[#5B2BE1]">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
                  <path d="M4.2 2.4v9.2L11.3 7 4.2 2.4Z" />
                </svg>
              </span>
              Explore our products
            </a>
          </div>
        </div>

        <div className="relative z-[2] mx-auto mb-1 w-full max-w-[1100px] shrink-0 translate-y-2 sm:mb-2 sm:translate-y-3">
          <div className="grid gap-3 rounded-[1.2rem] border border-white/80 bg-white/92 p-3.5 shadow-[0_22px_55px_-28px_rgba(16,12,34,0.35)] sm:gap-4 sm:p-4 lg:grid-cols-4 lg:px-5 lg:py-4">
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-center gap-3 rounded-2xl px-1.5 py-1.5 text-left sm:px-2 sm:py-2 lg:justify-start"
              >
                <span className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[rgba(91,43,225,0.1)] text-[#5B2BE1] sm:h-10 sm:w-10">
                  {item.icon}
                </span>
                <strong className="text-[0.88rem] font-semibold leading-snug text-[#100C22]">
                  {item.title}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
