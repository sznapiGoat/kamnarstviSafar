"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { company, navLinks } from "@/lib/content";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 shadow-soft backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/erb.png"
            alt="Erb firmy Michal Šafář"
            width={44}
            height={44}
            className="h-11 w-11 object-contain"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base font-semibold text-ink">
              {company.owner}
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Kamnářství · Kominictví
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-ink-muted transition-colors hover:text-brick"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={company.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brick"
          >
            <Phone className="h-4 w-4 text-brick" strokeWidth={1.8} />
            {company.phone}
          </a>
          <a
            href="#kontakt"
            className="rounded-full bg-brick px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brick-dark"
          >
            Nezávazná poptávka
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-ink lg:hidden"
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-cream lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-3 border-t border-line pt-4">
              <a
                href={company.phoneHref}
                className="flex items-center gap-2 font-semibold text-ink"
              >
                <Phone className="h-4 w-4 text-brick" strokeWidth={1.8} />
                {company.phone}
              </a>
              <a
                href="#kontakt"
                onClick={() => setOpen(false)}
                className="rounded-full bg-brick px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Nezávazná poptávka
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
