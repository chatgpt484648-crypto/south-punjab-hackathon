import Link from "next/link";
import { Logo } from "./Logo";
import { event } from "@/config/event";

const links = [
  { href: "#about", label: "About" },
  { href: "#tracks", label: "Tracks" },
  { href: "#prizes", label: "Prizes" },
  { href: "#rules", label: "Rules" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label={event.name}>
          <Logo light />
        </Link>
        <nav className="hidden items-center gap-7 text-[13.5px] font-medium text-cream/75 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-gold">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/register" className="btn-gold !px-5 !py-2.5 !text-[13px]">
            Register Now
          </Link>
        </div>
      </div>
    </header>
  );
}
