"use client";

import { useState } from "react";
import { BOOKING_URL, navLinks } from "@/lib/content";
import CTAButton from "./CTAButton";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/10 bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="font-serif text-2xl tracking-tight text-espresso">
          A/Bsolutely Labs
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="underline-draw text-sm font-semibold text-espresso/80 hover:text-espresso"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <CTAButton href={BOOKING_URL} className="px-5 py-2.5 text-xs">
            Book a Discovery Call
          </CTAButton>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/20 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="text-lg">
            {open ? "✕" : "☰"}
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-espresso/10 bg-cream px-5 pb-6 md:hidden">
          <ul className="flex flex-col gap-1 pt-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-2.5 text-base font-semibold text-espresso/85"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <CTAButton href={BOOKING_URL} className="mt-3 w-full">
            Book a Discovery Call
          </CTAButton>
        </div>
      )}
    </header>
  );
}
