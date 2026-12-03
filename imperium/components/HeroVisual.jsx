function HrmsLaptop() {
  return (
    <div className="relative w-full max-w-[34rem]">
      <div className="rounded-[1.1rem] border border-[#d8dce8] bg-[#eceff5] p-2 shadow-[0_30px_60px_-28px_rgba(16,24,40,0.55)]">
        <div className="overflow-hidden rounded-[0.85rem] border border-[#d5dae6] bg-white">
          <div className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[8.5rem_1fr]">
            <aside className="border-r border-[#eceef4] bg-[#f8f7ff] p-3">
              <div className="mb-4 flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--asp-purple)] text-[0.7rem] font-bold text-white">
                  A
                </span>
                <div>
                  <div className="text-[0.68rem] font-bold tracking-wide text-[var(--asp-ink)]">
                    ASPEN
                  </div>
                  <div className="text-[0.58rem] font-semibold text-[var(--asp-purple)]">
                    HRMS
                  </div>
                </div>
              </div>
              <ul className="space-y-1.5 text-[0.62rem] font-semibold text-[var(--asp-muted)]">
                {[
                  "Attendance",
                  "Leave",
                  "Visitors",
                  "Canteen",
                  "Payroll",
                ].map((item, i) => (
                  <li
                    key={item}
                    className={`rounded-md px-2 py-1.5 ${
                      i === 0
                        ? "bg-[var(--asp-purple)] text-white"
                        : "hover:bg-white"
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
            <div className="p-3 sm:p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <div className="text-[0.7rem] font-bold text-[var(--asp-ink)]">
                    Attendance overview
                  </div>
                  <div className="text-[0.58rem] text-[var(--asp-muted)]">
                    Today · Live
                  </div>
                </div>
                <div className="rounded-full bg-[var(--asp-soft)] px-2 py-1 text-[0.55rem] font-bold text-[var(--asp-purple)]">
                  Synced
                </div>
              </div>
              <div className="mb-3 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-[var(--asp-soft)] p-2.5">
                  <div className="text-[0.95rem] font-bold text-[var(--asp-ink)]">
                    328
                  </div>
                  <div className="text-[0.55rem] font-semibold text-[var(--asp-muted)]">
                    Active employees
                  </div>
                </div>
                <div className="rounded-xl bg-[#ecfdf3] p-2.5">
                  <div className="text-[0.95rem] font-bold text-[#027a48]">
                    97%
                  </div>
                  <div className="text-[0.55rem] font-semibold text-[var(--asp-muted)]">
                    Attendance
                  </div>
                </div>
              </div>
              <div className="h-[5.5rem] overflow-hidden rounded-xl bg-[linear-gradient(180deg,#f8f7ff,#fff)] p-2">
                <svg
                  viewBox="0 0 240 88"
                  className="h-full w-full"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="aspChart" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7C5CFF" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 64 C28 58 40 40 60 42 C84 44 96 70 120 62 C146 53 160 28 184 34 C208 40 224 52 240 46 L240 88 L0 88 Z"
                    fill="url(#aspChart)"
                  />
                  <path
                    d="M0 64 C28 58 40 40 60 42 C84 44 96 70 120 62 C146 53 160 28 184 34 C208 40 224 52 240 46"
                    fill="none"
                    stroke="#5B2CDB"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-1 h-2 w-[72%] rounded-b-xl bg-[#cfd3df]" />
      <div className="mx-auto h-1.5 w-[42%] rounded-b-lg bg-[#b7bccb]" />
    </div>
  );
}

function Camera() {
  return (
    <div className="relative w-[9.5rem] sm:w-[11rem]">
      <div className="rounded-2xl bg-[linear-gradient(160deg,#f4f5f8,#dfe3ec)] p-3 shadow-[0_22px_40px_-20px_rgba(16,24,40,0.55)]">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-[0.55rem] font-bold tracking-[0.14em] text-[var(--asp-purple)]">
            ASPEN
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#12b76a]" />
        </div>
        <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-[linear-gradient(145deg,#1f2430,#4b5568)]">
          <div className="absolute inset-[18%] rounded-full border-[6px] border-[#111827] bg-[radial-gradient(circle_at_35%_30%,#9ca3af,#111827_58%)] shadow-inner" />
          <div className="absolute right-2 top-2 rounded bg-black/40 px-1.5 py-0.5 text-[0.45rem] font-bold tracking-wider text-white">
            REC
          </div>
        </div>
        <div className="mt-2 h-2 rounded-full bg-[#c9ced9]" />
      </div>
    </div>
  );
}

function Chip({ title, meta, icon, className = "" }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border border-white/70 bg-white/85 px-3.5 py-3 shadow-[0_16px_40px_-22px_rgba(91,44,219,0.55)] backdrop-blur-md ${className}`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--asp-soft)] text-[var(--asp-purple)]">
        {icon}
      </span>
      <span>
        <strong className="block text-[0.86rem] font-bold text-[var(--asp-ink)]">
          {title}
        </strong>
        <span className="text-[0.72rem] text-[var(--asp-muted)]">{meta}</span>
      </span>
    </div>
  );
}

export default function HeroVisual() {
  return (
    <div className="relative mx-auto min-h-[26rem] w-full max-w-[34rem] lg:min-h-[30rem]">
      <div
        className="absolute -right-8 top-0 h-[118%] w-[120%] overflow-hidden rounded-[2.5rem] bg-[#edf0f6] sm:-right-4"
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
          alt=""
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(246,247,251,0.15),rgba(246,247,251,0.72)_78%,#f6f7fb)]" />
      </div>

      <svg
        className="pointer-events-none absolute -bottom-8 -left-16 h-[14rem] w-[140%] text-white"
        viewBox="0 0 800 220"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0 120 C160 40 280 30 420 70 C560 110 650 150 800 90 L800 220 L0 220 Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative z-[1] pt-8 sm:pt-10">
        <div className="hero-float relative z-[2]">
          <HrmsLaptop />
        </div>

        <div className="hero-float-delay absolute -right-1 bottom-8 z-[3] sm:right-2 sm:bottom-10">
          <Camera />
        </div>

        <Chip
          className="absolute left-2 top-2 z-[4] max-w-[14rem] sm:left-0 sm:top-4"
          title="HR & Workforce"
          meta="Attendance · Leave · Payroll"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M8 20v-2.2A3.8 3.8 0 0 1 11.8 14h.4A3.8 3.8 0 0 1 16 17.8V20"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
              <path
                d="M4.5 20v-1.6A3 3 0 0 1 7.5 15.4"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx="6" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          }
        />

        <Chip
          className="absolute bottom-16 left-1 z-[4] max-w-[15.5rem] sm:bottom-20 sm:left-8"
          title="Security Solutions"
          meta="CCTV · Access Control · Gate Automation"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 9.5 12 5l8 4.5v5.2c0 3.3-3.4 5.8-8 7.3-4.6-1.5-8-4-8-7.3V9.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9.5 12.2 11.2 14l3.5-3.8"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />
      </div>
    </div>
  );
}
