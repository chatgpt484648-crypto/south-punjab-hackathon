import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Code2, Lightbulb, MapPin, Rocket, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Nav } from "./Nav";
import { event, values } from "@/config/event";

const valueIcons = [Code2, Users, Lightbulb, Rocket];

export function Hero() {
  return (
    <div className="relative bg-stage text-white" id="home">
      <Nav />

      <section className="relative min-h-[92vh] overflow-hidden">
        {/* scene */}
        <img
          src="/hero-scene.jpg"
          alt="Young builders collaborating beneath a glowing coding lightbulb"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stage via-stage/85 to-stage/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-stage via-transparent to-stage/60" />

        <div className="page-width relative flex min-h-[92vh] flex-col justify-center pb-16 pt-32">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 backdrop-blur" style={{ animationDelay: "80ms" }}>
                <span className="status-dot h-1.5 w-1.5 rounded-full bg-highlight" />
                <span className="kicker text-white/70">Ideas meet opportunity</span>
                <Sparkles size={13} className="text-highlight" />
              </div>

              <h1 className="rise mt-6 font-heading text-[13vw] font-extrabold leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl" style={{ animationDelay: "180ms" }}>
                {event.brandFirst}
                <span className="block text-highlight">
                  {event.brandSecond}
                  <span className="text-white">.</span>
                </span>
              </h1>

              <p className="rise mt-5 font-heading text-xl font-medium text-white/90 sm:text-2xl" style={{ animationDelay: "300ms" }}>{event.headline}</p>
              <p className="rise mt-3 max-w-lg text-[15px] leading-relaxed text-white/55" style={{ animationDelay: "380ms" }}>{event.description}</p>

              <div className="rise mt-8 flex flex-wrap items-center gap-6" style={{ animationDelay: "460ms" }}>
                <div className="flex items-center gap-3">
                  <CalendarDays size={20} className="text-highlight" />
                  <div>
                    <p className="kicker text-white/40">The date</p>
                    <p className="font-heading text-[15px] font-bold">{event.dates}</p>
                  </div>
                </div>
                <span className="hidden h-8 w-px bg-white/15 sm:block" />
                <div className="flex items-center gap-3">
                  <MapPin size={20} className="text-highlight" />
                  <div>
                    <p className="kicker text-white/40">The city</p>
                    <p className="font-heading text-[15px] font-bold">{event.city}</p>
                  </div>
                </div>
              </div>

              <div className="rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "540ms" }}>
                <Link href="/register" className="btn-yellow">
                  Let’s build something <ArrowRight size={18} />
                </Link>
                <a href="#about" className="group inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-white/75 transition hover:text-white">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 transition group-hover:border-highlight group-hover:text-highlight">
                    <ArrowUpRight size={16} />
                  </span>
                  Explore the event
                </a>
              </div>

              <p className="rise mt-8 flex items-center gap-2 text-[12px] text-white/35" style={{ animationDelay: "620ms" }}>
                <ShieldCheck size={14} /> {event.footnote}
              </p>
            </div>

            {/* floating note */}
            <div className="rise hidden flex-col items-end gap-5 lg:flex" style={{ animationDelay: "420ms" }}>
              <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-stage/50 px-3 py-1.5 text-[11px] text-white/70 backdrop-blur">
                <MapPin size={12} className="text-highlight" /> Made for {event.cityShort}
              </span>
              <div className="w-fit rounded-3xl border border-white/10 bg-stage/40 px-6 py-5 backdrop-blur-sm">
                <p className="font-heading text-2xl font-bold leading-tight">
                  Let’s <span className="text-glow">build</span>
                  <br />
                  together<span className="text-highlight">!</span>
                </p>
                <svg viewBox="0 0 180 20" className="mt-2 h-4 w-32 text-white/40" aria-hidden="true">
                  <path d="M5 16 Q85 0 175 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* values strip */}
        <div className="relative border-t border-white/10 bg-stage/60 backdrop-blur">
          <div className="page-width flex flex-wrap items-center justify-between gap-4 py-5">
            {values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <span key={v} className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/50">
                  <Icon size={14} className="text-highlight" /> {v}
                  {i < values.length - 1 && <span className="ml-3 hidden h-1 w-1 rounded-full bg-white/20 sm:block" />}
                </span>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
