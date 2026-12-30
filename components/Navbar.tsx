"use client";

import { useState } from "react";
import Image from "next/image";
import { navLinks, site } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-ink bg-paper">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
          <Image
            src="/images/logo.svg"
            alt="Shree Ram Marketing Agency logo"
            width={48}
            height={48}
            priority
            className="h-12 w-12 shrink-0 rounded-full border-[3px] border-ink object-cover shadow-hard-sm"
          />
          <span className="leading-none">
            <span className="block font-display text-lg uppercase tracking-wide sm:text-xl">
              Shree Ram
            </span>
            <span className="block text-[11px] font-extrabold uppercase tracking-[0.28em] text-flame-dark">
              Marketing Agency
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-extrabold uppercase tracking-wider text-ink underline-offset-4 hover:text-flame-dark hover:underline"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="border-[3px] border-ink bg-ink px-5 py-2.5 text-sm font-extrabold uppercase tracking-wider text-paper shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:bg-flame hover:text-ink"
          >
            Get a Free Consultation
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center border-[3px] border-ink bg-cream text-2xl font-bold lg:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t-[3px] border-ink bg-cream px-4 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block px-2 py-2.5 font-display text-2xl uppercase text-ink hover:text-flame-dark"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 block border-[3px] border-ink bg-flame px-5 py-3 text-center font-extrabold uppercase tracking-wider text-ink shadow-hard-sm"
          >
            Get a Free Consultation
          </a>
        </nav>
      )}
    </header>
  );
}
