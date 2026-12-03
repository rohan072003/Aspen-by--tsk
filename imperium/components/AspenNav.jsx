"use client";

import { useEffect, useState } from "react";
import BrandMark from "@/components/BrandMark";

const NAV = [
  { label: "Solutions", href: "#solutions", dropdown: true },
  { label: "Products", href: "#products", dropdown: true },
  { label: "How it works", href: "#process" },
  { label: "About Aspen", href: "#about" },
];

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M3 4.5 6 7.5 9 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
          className="hidden min-w-0 flex-1 items-center justify-center gap-6 text-[0.92rem] font-medium text-[#2a3142] lg:flex xl:gap-8"
          aria-label="Main navigation"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-[var(--asp-blue)]"
            >
              {item.label}
              {item.dropdown ? <Chevron /> : null}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[var(--asp-blue)] px-3.5 text-[0.82rem] font-semibold text-white shadow-[0_12px_28px_-12px_rgba(107,168,217,0.65)] transition hover:brightness-105 sm:h-11 sm:px-5 sm:text-[0.9rem]"
            href="#book"
          >
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book a consultation</span>
            <span aria-hidden>↗</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e3e6ee] bg-white text-[#100C22] lg:hidden"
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
                className="block rounded-xl px-3 py-3.5 text-[0.95rem] font-semibold text-[#100C22] hover:bg-[#f4f5f8]"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--asp-blue)] text-[0.92rem] font-semibold text-white"
              href="#book"
              onClick={() => setOpen(false)}
            >
              Book a consultation ↗
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
