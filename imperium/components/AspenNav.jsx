"use client";

import { useEffect, useState } from "react";
import BrandMark from "@/components/BrandMark";

const NAV = [
  { label: "How it works", href: "#experience" },
  { label: "Software", href: "#hrms" },
  { label: "Devices", href: "#devices" },
  { label: "For your team", href: "#sides" },
  { label: "FAQ", href: "#faq" },
];

export default function AspenNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 font-[family-name:var(--font-aspen-nav)] transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-white/95 shadow-[0_18px_40px_-24px_rgba(16,12,34,0.4)] backdrop-blur-xl"
          : "bg-white/90 backdrop-blur-md"
      } rounded-b-[1.5rem] sm:rounded-b-[1.75rem]`}
    >
      <div className="wrap flex min-h-[4.25rem] items-center justify-between gap-3 sm:min-h-[4.75rem] lg:gap-5">
        <BrandMark className="shrink-0" />

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-6 text-[0.92rem] font-medium text-[#14181b] lg:flex xl:gap-8"
          aria-label="Main navigation"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-[var(--asp-blue)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            className="asp-btn max-sm:px-4"
            href="#book"
          >
            <span className="sm:hidden">Book demo</span>
            <span className="hidden sm:inline">Book a free demo</span>
            <span aria-hidden>→</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d3e6ee] bg-white text-[#14181b] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-[18px]">
              <span
                className={`absolute left-0 top-0 block h-[1.5px] w-full bg-current transition ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] block h-[1.5px] w-full bg-current transition ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[12px] block h-[1.5px] w-full bg-current transition ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden rounded-b-[1.5rem] border-t border-[#eceef3]/40 transition-[max-height,opacity] duration-300 lg:hidden sm:rounded-b-[1.75rem] ${
          open ? "max-h-[70svh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-full px-4 py-3.5 text-[0.95rem] font-semibold text-[#14181b] hover:bg-[#f3f9fc] hover:text-[#078eaf]"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              className="asp-btn w-full !min-h-[var(--btn-h-lg)]"
              href="#book"
              onClick={() => setOpen(false)}
            >
              Book a free demo <span aria-hidden>→</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
