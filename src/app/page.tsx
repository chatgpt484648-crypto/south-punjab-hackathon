import Link from "next/link";
import { Nav } from "@/components/Nav";
import { RegisterForm } from "@/components/RegisterForm";
import { Logo } from "@/components/Logo";
import { event, tracks, timeline, rules, faqs } from "@/config/event";

export default function Home() {
  return (
    <main>
      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 15%, #d9b45b 0, transparent 42%), radial-gradient(circle at 82% 70%, #12513c 0, transparent 55%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="container-x relative py-20 sm:py-28">
          <p className="eyebrow">{event.tagline}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] sm:text-6xl">
            {event.edition}
            <span className="mt-2 block text-gold">{event.headline}</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-cream/70">{event.subline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="pill">
              <span className="text-gold">◷</span> {event.dates}
            </span>
            <span className="pill">
              <span className="text-gold">◉</span> {event.venue}
            </span>
            <span className="pill">
              <span className="text-gold">◆</span> Entry {event.currency} {event.fee.toLocaleString()}
            </span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/register" className="btn-gold">
              Register Now
            </Link>
            <a href="#about" className="btn-ghost">
              How it works
            </a>
            <span className="text-[12.5px] text-cream/50">Registrations close {event.registrationDeadline}</span>
          </div>
        </div>

        {/* prize strip */}
        <div className="relative border-t border-white/10 bg-forest/60">
          <div className="container-x grid gap-4 py-7 sm:grid-cols-3">
            {event.prizes.map((p, i) => (
              <div key={p.place} className="flex items-center gap-4">
                <span className="font-display text-2xl font-semibold text-gold">{["01", "02", "03"][i]}</span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/50">{p.place}</p>
                  <p className="font-display text-xl font-semibold text-cream">
                    {event.currency} {p.amount.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="container-x py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow !text-forest">About the event</p>
            <h2 className="section-title mt-3">
              A platform for young minds to build solutions that matter.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/70">
              {event.name} brings students from across South Punjab together for {event.dates === "" ? "" : "36 hours"} of
              focused building. You get real problem statements, mentors who have shipped products, and a jury that
              rewards working demos over slide decks.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
              Solo or in a team of up to four, you will leave with a working prototype, feedback from industry
              mentors, a certificate, and a network of builders from your own region.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                { k: "36", v: "Hours of building" },
                { k: "4", v: "Max team size" },
                { k: "6", v: "Problem tracks" },
                { k: "3", v: "Cash prizes" },
              ].map((s) => (
                <div key={s.v} className="rounded-xl border border-ink/10 bg-white px-4 py-3">
                  <p className="font-display text-2xl font-semibold text-forest">{s.k}</p>
                  <p className="text-[12.5px] text-ink/55">{s.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-forest p-8 text-cream shadow-soft">
            <p className="eyebrow">Event timeline</p>
            <ol className="mt-6 space-y-6">
              {timeline.map((t) => (
                <li key={t.title} className="relative border-l border-white/15 pl-5">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-gold" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{t.when}</p>
                  <p className="mt-1 font-display text-lg font-semibold">{t.title}</p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-cream/65">{t.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* TRACKS */}
      <section id="tracks" className="bg-white py-20">
        <div className="container-x">
          <p className="eyebrow !text-forest">Problem tracks</p>
          <h2 className="section-title mt-3">Pick a problem worth solving.</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tracks.map((t, i) => (
              <div key={t.title} className="group rounded-2xl border border-ink/10 bg-cream/60 p-6 transition hover:border-forest/40 hover:bg-white hover:shadow-soft">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-forest/50">
                  Track {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">{t.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink/65">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIZES */}
      <section id="prizes" className="container-x py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow !text-forest">Prizes &amp; perks</p>
            <h2 className="section-title mt-3">{event.currency} 85,000 in cash prizes.</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/70">
              Every participant gets a certificate, meals through the event and mentorship. The top three teams take
              home cash, and the best projects get an introduction to our partner network.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {event.perks.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[13.5px] text-ink/75">
                  <span className="mt-0.5 text-gold">◆</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4">
            {event.prizes.map((p, i) => (
              <div
                key={p.place}
                className={`flex items-center justify-between rounded-2xl border px-6 py-5 ${
                  i === 0 ? "border-gold bg-gold/15" : "border-ink/10 bg-white"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest font-display text-sm font-semibold text-gold">
                    {["1st", "2nd", "3rd"][i]}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-ink">{p.place}</p>
                    <p className="text-[12.5px] text-ink/55">{p.note}</p>
                  </div>
                </div>
                <p className="font-display text-xl font-semibold text-forest">
                  {event.currency} {p.amount.toLocaleString()}
                </p>
              </div>
            ))}
            <div className="rounded-2xl bg-ink px-6 py-5 text-cream">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Participation fee</p>
                  <p className="mt-1 font-display text-lg font-semibold">
                    {event.currency} {event.fee.toLocaleString()} / participant
                  </p>
                </div>
                <p className="max-w-[42%] text-right text-[12px] leading-snug text-cream/60">
                  Paid via JazzCash, Easypaisa or bank transfer with proof upload
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RULES */}
      <section id="rules" className="bg-white py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow !text-forest">Rules</p>
            <h2 className="section-title mt-3">Keep it fair, keep it yours.</h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-ink/65">
              These rules keep the competition honest and the demos real. Read them before you register.
            </p>
          </div>
          <ol className="space-y-3">
            {rules.map((r, i) => (
              <li key={r} className="flex gap-4 rounded-xl border border-ink/10 bg-cream/50 px-4 py-3.5">
                <span className="font-mono text-[12px] font-semibold text-forest/60">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[14px] leading-relaxed text-ink/75">{r}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* REGISTER */}
      <section id="register" className="container-x py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow !text-forest">Registration</p>
          <h2 className="section-title mt-3">Reserve your seat.</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
            Fill your details, pay the {event.currency} {event.fee.toLocaleString()} entry fee, and upload the payment
            screenshot. Your seat is confirmed as soon as our team verifies the payment.
          </p>
        </div>
        <RegisterForm />
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow !text-forest">FAQ</p>
            <h2 className="section-title mt-3">Questions, answered.</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-ink/10 bg-cream/50 px-5 py-4 open:bg-white open:shadow-soft">
                <summary className="flex items-center justify-between gap-4 font-display text-[16px] font-semibold text-ink">
                  {f.q}
                  <span className="text-forest transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[13.5px] leading-relaxed text-ink/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="bg-ink text-cream">
        <div className="container-x grid gap-10 py-16 md:grid-cols-3">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-cream/60">
              {event.edition}. {event.dates}, {event.venue}.
            </p>
            <p className="mt-4 text-[13px] text-cream/45">
              Organised by <span className="font-semibold text-gold">{event.organizers.name}</span> · {event.organizers.org}
            </p>
          </div>
          <div>
            <p className="eyebrow">Contact</p>
            <ul className="mt-4 space-y-2 text-[13.5px] text-cream/70">
              <li>WhatsApp: {event.contact.whatsapp}</li>
              <li>Phone: {event.contact.phone}</li>
              <li>Email: {event.contact.email}</li>
              <li>{event.city}</li>
            </ul>
          </div>
          <div>
            <p className="eyebrow">Be a part of something big</p>
            <p className="mt-4 text-[13.5px] text-cream/60">
              Bring your own laptop (BYOL). Meals, internet and mentorship provided.
            </p>
            <Link href="/register" className="btn-gold mt-5">
              Register Now
            </Link>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-[12px] text-cream/40 sm:flex-row">
            <p>
              © {event.year} {event.name}. All rights reserved.
            </p>
            <p>{event.contact.website}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
