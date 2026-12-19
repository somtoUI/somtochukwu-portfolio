"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function Header({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-medium tracking-tight" onClick={() => setOpen(false)}>
          {name}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8 text-[0.95rem]">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="py-2 underline-offset-8 hover:text-cobalt hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="-mr-3 min-h-11 px-3 font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-rule md:hidden">
        <ul className="wrap max-h-[calc(100dvh-4rem)] overflow-y-auto py-2">
          {links.map((l) => (
            <li key={l.href} className="border-b border-rule last:border-0">
              <Link href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
