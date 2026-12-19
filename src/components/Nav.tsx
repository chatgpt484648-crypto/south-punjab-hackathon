"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { event, navLinks } from "@/config/event";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="page-width flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label={`${event.name} home`}>
          <Logo light />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1.5 backdrop-blur lg:flex">
          {navLinks.map((l, i) => (
            <Link
              key={l.label}
              href={l.href}
              className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
                i === 0 ? "bg-violet text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/register" className="hidden btn-violet !px-5 !py-2.5 !text-[13px] sm:inline-flex">
            Register now <ArrowUpRight size={16} />
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-full border border-white/15 p-2 text-white lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="page-width lg:hidden">
          <div className="rounded-2xl border border-white/10 bg-stage/95 p-3 backdrop-blur">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-[14px] text-white/80 hover:bg-white/5"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="mt-1 block rounded-xl bg-violet px-4 py-2.5 text-center text-[14px] font-semibold text-white"
            >
              Register now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
