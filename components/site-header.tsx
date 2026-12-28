"use client";

import { useState } from "react";

const links = [
  { href: "#customers", label: "Customer updates" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "Questions" },
];

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
      <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4">
        <circle cx="14" cy="14" r="12" />
        <path d="M14 2v24M3.6 8l20.8 12M3.6 20 24.4 8" strokeWidth="1.4" />
        <circle cx="14" cy="14" r="3" fill="currentColor" stroke="none" />
      </svg>
      Wheelhand
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" aria-label="Wheelhand, back to top"><Logo /></a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-medium text-steel hover:text-ink">{l.label}</a>
          ))}
          <a href="#contact" className="rounded-md bg-ink px-4 py-2 font-semibold text-white hover:bg-frame-dark">Book a demo</a>
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="-mr-3 min-h-11 px-3 font-semibold md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="wrap grid pb-4 md:hidden">
          {[...links, { href: "#contact", label: "Book a demo" }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-t border-line py-3.5 text-lg font-medium">{l.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
