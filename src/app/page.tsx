import Link from "next/link";
import { ArrowUpRight, ChevronDown, Code2, Sparkles, ShieldCheck, Trophy, Users } from "lucide-react";
import { Hero } from "@/components/Hero";
import { IntroLoader } from "@/components/IntroLoader";
import { Reveal } from "@/components/Reveal";
import { RegisterSection } from "@/components/RegisterSection";
import { BulbMark } from "@/components/Logo";
import { event, faqs, pillars, prizeCard, rulesCard } from "@/config/event";

const pillarIcons = { code: Code2, users: Users, trophy: Trophy };

export default function Home() {
  return (
    <main>
      <IntroLoader />
      <Hero />

      {/* ABOUT */}
      <section id="about" className="page-width py-20 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <Reveal variant="up">
            <div>
              <span className="kicker text-violet">A city full of possibilities</span>
              <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.03] tracking-tight text-ink sm:text-5xl">
                Small city. <span className="text-violet">Big ideas.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal variant="up" delay={140}>
            <p className="text-[14.5px] leading-relaxed text-muted lg:pb-2">
              More than a coding event. A meeting point for creativity, collaboration, and the next generation of
              changemakers.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, index) => {
            const Icon = pillarIcons[p.icon as keyof typeof pillarIcons];
            return (
              <Reveal key={p.num} variant="push" delay={index * 120}>
              <article
                key={p.num}
                className="group h-full rounded-3xl border border-ink/10 bg-white p-7 transition hover:-translate-y-0.5 hover:border-violet/30 hover:shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet/10 text-violet transition group-hover:bg-violet group-hover:text-white">
                    <Icon size={21} />
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-ink/25">{p.num}</span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{p.text}</p>
              </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* REGISTER */}
      <RegisterSection />

      {/* RULES + PRIZES */}
      <section className="page-width grid gap-4 py-20 sm:py-24 lg:grid-cols-2">
        <Reveal variant="left" className="h-full">
        <div id="rules" className="h-full scroll-mt-24 rounded-3xl border border-ink/10 bg-white p-8">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet/10 text-violet">
            <ShieldCheck size={21} />
          </span>
          <span className="kicker mt-5 block text-violet">{rulesCard.kicker}</span>
          <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-ink">{rulesCard.title}</h3>
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{rulesCard.text}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-lavender px-3.5 py-1.5 text-[11.5px] font-semibold text-violet">
            <Sparkles size={12} /> {rulesCard.tag}
          </span>
        </div>
        </Reveal>

        <Reveal variant="push" delay={120} className="h-full">
        <div id="prizes" className="h-full scroll-mt-24 rounded-3xl border border-violet/20 bg-stage p-8 text-white">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-highlight/20 text-highlight">
            <Trophy size={21} />
          </span>
          <span className="kicker mt-5 block text-highlight">{prizeCard.kicker}</span>
          <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-tight">{prizeCard.title}</h3>
          <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">{prizeCard.text}</p>

          <div className="mt-6 space-y-2">
            {event.prizes.map((p, i) => (
              <div
                key={p.place}
                className={`flex items-center justify-between rounded-xl border px-4 py-2.5 ${
                  i === 0 ? "border-highlight/40 bg-highlight/10" : "border-white/10 bg-white/[0.04]"
                }`}
              >
                <span className="flex items-center gap-2.5 text-[13px] font-semibold">
                  <span className="font-mono text-[11px] text-white/40">0{i + 1}</span>
                  {p.place}
                </span>
                <span className="font-heading text-[15px] font-extrabold text-highlight">
                  {event.currency} {p.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11.5px] text-white/40">
            Entry fee {event.currency} {event.fee.toLocaleString()} per participant · certificates for everyone
          </p>
        </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="page-width grid gap-10 pb-24 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal variant="up">
        <div>
          <span className="kicker text-violet">A few things you might be wondering</span>
          <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.03] tracking-tight text-ink sm:text-5xl">
            Good questions.
            <br />
            <span className="text-violet">Clear answers.</span>
          </h2>
          <p className="mt-4 text-[14px] text-muted">Everything you need to take the first step.</p>
        </div>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} variant="push" delay={Math.min(i * 90, 360)}>
            <details className="group rounded-2xl border border-ink/10 bg-white px-5 py-4 open:shadow-soft">
              <summary className="flex items-center justify-between gap-4 font-heading text-[15px] font-bold text-ink">
                {f.q}
                <ChevronDown size={18} className="faq-chevron shrink-0 text-violet transition" />
              </summary>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{f.a}</p>
            </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stage text-white">
        <div className="page-width flex flex-col items-center gap-5 border-b border-white/10 py-12 sm:flex-row sm:justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <BulbMark size={30} />
            <span className="font-heading text-[15px] font-extrabold leading-[1.1]">
              {event.brandFirst}
              <span className="block">
                {event.brandSecond}
                <span className="text-highlight">.</span>
              </span>
            </span>
          </Link>
          <p className="text-[13px] text-white/50">Built on ideas. Powered by people.</p>
          <Link href="/register" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/80 hover:text-highlight">
            Be part of the story <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="page-width flex flex-col items-center justify-between gap-2 py-5 text-[11.5px] text-white/35 sm:flex-row">
          <span>
            {event.name} · {event.dates}
          </span>
          <span>{event.tagline}</span>
        </div>
      </footer>
    </main>
  );
}
