import { ASPEN } from "@/lib/aspen";

function AspenLogo({ className = "h-10 w-10" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M24 6.2 41.5 40.5H32.2L24 22.4 15.8 40.5H6.5L24 6.2Z"
        fill="#6BA8D9"
      />
      <path
        d="M24 22.4 32.2 40.5h-5.4l-2.8-6.4-2.8 6.4h-5.4L24 22.4Z"
        fill="#8BBCE3"
      />
      <path d="M19.2 36.6h9.6L27.2 41h-6.4l-1.6-4.4Z" fill="#6BA8D9" />
    </svg>
  );
}

export default function BrandMark({ className = "", inverted = false }) {
  return (
    <a
      href="#home"
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${ASPEN.shortName} home`}
    >
      <AspenLogo className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="leading-none">
        <span
          className="block font-[family-name:var(--font-aspen-nav)] text-[1.1rem] font-semibold tracking-[-0.02em] sm:text-[1.2rem]"
          style={{ color: inverted ? "#fff" : "#100C22" }}
        >
          {ASPEN.wordmark.primary}
        </span>
        <span
          className="mt-0.5 block font-[family-name:var(--font-aspen-nav)] text-[0.68rem] font-normal tracking-[-0.01em] sm:text-[0.72rem]"
          style={{ color: inverted ? "rgba(255,255,255,0.75)" : "#6b7385" }}
        >
          {ASPEN.wordmark.secondary}
        </span>
      </span>
    </a>
  );
}
