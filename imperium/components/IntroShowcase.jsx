import { ASPEN } from "@/lib/aspen";

const FEATURES = [
  {
    href: "#solutions",
    title: "HR & Workforce",
    tag: "Smart. Efficient. Scalable.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="9" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="16.2" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M4.2 18.6c.9-2.7 2.9-4.1 5.7-4.1s4.8 1.4 5.7 4.1M14.2 14.7c1.8.2 3.3 1.2 4.1 3"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    href: "#solutions",
    title: "Security Solutions",
    tag: "Secure. Reliable. Advanced.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3.4 19.2 6v5.2c0 4.5-3 7.7-7.2 9-4.2-1.3-7.2-4.5-7.2-9V6L12 3.4Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M12 11.2v3.2M10.4 12.8h3.2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <rect
          x="9.4"
          y="10.2"
          width="5.2"
          height="4.4"
          rx="1.1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    href: "#products",
    title: "Real-Time Insights",
    tag: "Monitor. Manage. Grow.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M5 18.5V12.2M12 18.5V7.5M19 18.5v-4.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M4 18.5h16"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function Chevron() {
  return (
    <svg
      className="intro-card-chevron"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M9 6.5 15 12l-6 5.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function IntroShowcase() {
  return (
    <section
      className="intro-showcase relative z-[2] overflow-hidden"
      aria-label="Aspen overview"
    >
      <div className="intro-bg" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/intro-bg.jpg" alt="" className="intro-bg-img" />
        <div className="intro-bg-wash" />
      </div>
      <div className="intro-glow intro-glow-a" aria-hidden />
      <div className="intro-glow intro-glow-b" aria-hidden />

      <div className="relative z-[1] mx-auto flex w-full max-w-[1160px] flex-1 flex-col justify-center px-5 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="intro-layout">
          <div className="intro-copy min-w-0">
            <div className="intro-progress mb-7 sm:mb-9" aria-hidden>
              <span className="intro-progress-check">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5.5 12.5 10 17l8.5-9.5"
                    stroke="#fff"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="intro-progress-rail" />
            </div>

            <h2 className="intro-headline">
              Smarter workforce{" "}
              <span className="intro-headline-accent">management.</span>
              <br />
              Better property security.
            </h2>

            <p className="intro-subhead mt-5 max-w-[32rem] sm:mt-6">
              Explore innovative HR and workforce solutions alongside advanced
              security systems for workplaces, residential societies and
              commercial properties.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
              <a href="#book" className="intro-btn-primary">
                Book a demo
                <span aria-hidden>→</span>
              </a>
              <a href="#products" className="intro-btn-ghost">
                Explore our products
                <span className="intro-play" aria-hidden>
                  ▶
                </span>
              </a>
            </div>
          </div>

          <div className="intro-products" aria-hidden>
            <div className="intro-float intro-float-a">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/intro-camera.png"
                alt=""
                className="intro-product-img"
              />
            </div>
            <div className="intro-float intro-float-b">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/intro-hardware.png"
                alt=""
                className="intro-product-img"
              />
            </div>
          </div>
        </div>

        <div className="intro-cards mt-12 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:mt-16 lg:grid-cols-3">
          {FEATURES.map((item) => (
            <a key={item.title} href={item.href} className="intro-card group">
              <span className="intro-card-icon">{item.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="intro-card-title">{item.title}</span>
                <span className="intro-card-tag">{item.tag}</span>
              </span>
              <Chevron />
            </a>
          ))}
        </div>

        <p className="sr-only">{ASPEN.name}</p>
      </div>
    </section>
  );
}
