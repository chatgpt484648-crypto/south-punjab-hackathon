"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ShieldCheck,
  Upload,
  Users,
} from "lucide-react";
import { benefits, event } from "@/config/event";
import { Reveal } from "./Reveal";

const methods = [
  { id: "jazzcash", label: "JazzCash" },
  { id: "easypaisa", label: "Easypaisa" },
  { id: "bank", label: "Bank Transfer" },
] as const;

type Member = { name: string; contact: string };

async function compress(file: File): Promise<{ data: string; mime: string }> {
  const dataUrl: string = await new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(String(fr.result));
    fr.onerror = () => rej(new Error("read failed"));
    fr.readAsDataURL(file);
  });

  const img = document.createElement("img");
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = rej;
    img.src = dataUrl;
  });

  const max = 1280;
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return { data: dataUrl, mime: file.type };
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return { data: canvas.toDataURL("image/jpeg", 0.72), mime: "image/jpeg" };
}

export function RegisterSection() {
  const [step, setStep] = useState<1 | 2>(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [proof, setProof] = useState<{ data: string; mime: string; name: string } | null>(null);
  const [done, setDone] = useState<{ id: string } | null>(null);
  const [members, setMembers] = useState<Member[]>([{ name: "", contact: "" }]);
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    institute: "",
    city: "",
    skills: "",
    team_type: "solo" as "solo" | "team",
    team_name: "",
    payment_method: "jazzcash" as (typeof methods)[number]["id"],
    transaction_id: "",
    agree: false,
  });

  const set = (k: keyof typeof form, v: any) => setForm((f) => ({ ...f, [k]: v }));

  const pay = event.payment[form.payment_method];
  const payValue =
    form.payment_method === "bank" ? event.payment.bank.account : (pay as any).number;
  const payLabel =
    form.payment_method === "bank" ? event.payment.bank.bank : (pay as any).label;
  const payTitle =
    form.payment_method === "bank" ? event.payment.bank.title : (pay as any).name;

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(payValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      setError("Payment proof must be an image (PNG, JPG or WEBP).");
      return;
    }
    setError("");
    try {
      const { data, mime } = await compress(file);
      setProof({ data, mime, name: file.name });
    } catch {
      setError("Could not read that image. Please try another screenshot.");
    }
  }

  function next() {
    setError("");
    if (form.full_name.trim().length < 3) return setError("Please enter your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) return setError("Please enter a valid email address.");
    if (form.phone.trim().length < 10) return setError("Please enter a valid phone number.");
    if (!form.institute.trim()) return setError("Please enter your institute or university.");
    if (!form.skills.trim()) return setError("Please tell us your skills.");
    if (form.team_type === "team" && !form.team_name.trim()) return setError("Please give your team a name.");
    setStep(2);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.agree) return setError("Please accept the rules to continue.");
    if (!form.transaction_id.trim()) return setError("Please enter the transaction ID (TID) of your payment.");
    if (!proof) return setError("Please upload your payment screenshot.");

    setBusy(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          team_members: form.team_type === "team" ? members.filter((m) => m.name.trim()) : [],
          proof_mime: proof.mime,
          proof_data: proof.data,
        }),
      });
      const json = await res.json();
      if (!res.ok) setError(json?.error || "Something went wrong. Please try again.");
      else setDone({ id: json.id });
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="register" className="bg-stage py-20 text-white sm:py-24">
      <div className="page-width grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        {/* intro */}
        <Reveal variant="left" className="lg:sticky lg:top-10">
        <div>
          <span className="kicker text-highlight">Your next big thing starts here</span>
          <h2 className="mt-4 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
            Bring the idea.
            <br />
            We’ll bring
            <br />
            <span className="text-glow">the opportunity.</span>
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/55">
            Ready to turn your curiosity into something extraordinary? Take your first step.
          </p>

          <ul className="mt-7 space-y-2.5">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-[13.5px] text-white/70">
                <CheckCircle2 size={16} className="text-highlight" /> {b}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet/25 text-highlight">
              <CalendarDays size={22} />
            </span>
            <div>
              <p className="kicker text-white/40">Mark your calendar</p>
              <p className="font-heading text-[15px] font-bold">{event.dates}</p>
              <p className="text-[12px] text-white/45">
                {event.cityShort} · {event.venue}
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4 text-white/10">
            <Code2 size={64} strokeWidth={1.2} />
            <p className="font-heading text-lg font-bold leading-tight text-white/25">
              create.
              <br />
              collaborate.
              <br />
              <span className="text-white/40">innovate.</span>
            </p>
          </div>
        </div>
        </Reveal>

        {/* form card */}
        <Reveal variant="push" delay={140}>
        <div className="rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8">
          {done ? (
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-highlight/25 text-violet">
                <Check size={40} strokeWidth={3} />
              </div>
              <span className="kicker mt-5 block text-violet">You’ve taken the first step</span>
              <h3 className="mt-2 font-heading text-2xl font-extrabold">Registration received!</h3>
              <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted">
                Your details and payment proof have been sent to the organizers. We verify the payment and confirm your
                seat on <span className="font-semibold text-ink">{form.email}</span>.
              </p>
              <div className="mt-5 rounded-2xl border border-dashed border-violet/30 bg-violetSoft/50 px-4 py-3">
                <p className="kicker text-muted">Your registration reference</p>
                <p className="mt-1 font-mono text-[15px] font-bold tracking-tight text-violet">{done.id}</p>
              </div>
              <p className="mt-4 text-[11.5px] leading-relaxed text-muted">
                Keep this reference for your records. Bring your student card and CNIC/B-Form to the venue.
              </p>
              <button
                onClick={() => {
                  setDone(null);
                  setStep(1);
                  setProof(null);
                  setMembers([{ name: "", contact: "" }]);
                  setForm((f) => ({ ...f, full_name: "", email: "", phone: "", institute: "", skills: "", team_name: "", transaction_id: "", agree: false }));
                }}
                className="btn-violet mt-6"
              >
                Register another participant <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet/10 text-violet">
                    <Users size={20} />
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-extrabold leading-tight">Make it official.</h3>
                    <p className="text-[12.5px] text-muted">Register for {event.name}</p>
                  </div>
                </div>
                <span className="rounded-full bg-lavender px-3 py-1 font-mono text-[11px] font-semibold text-violet">
                  0{step} / 02
                </span>
              </div>

              {step === 1 ? (
                <div className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name" required>
                      <input className="field" placeholder="Your full name" value={form.full_name} onChange={(e) => set("full_name", e.target.value)} />
                    </Field>
                    <Field label="Email address" required>
                      <input type="email" className="field" placeholder="you@example.com" value={form.email} onChange={(e) => set("email", e.target.value)} />
                    </Field>
                    <Field label="Phone number" required>
                      <input type="tel" className="field" placeholder="03XX XXXXXXX" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                    </Field>
                    <Field label="Institute / University" required>
                      <input className="field" placeholder="Where do you study or work?" value={form.institute} onChange={(e) => set("institute", e.target.value)} />
                    </Field>
                  </div>

                  <Field label="Your skills" required>
                    <input className="field" placeholder="e.g. Web development, design, AI, problem solving" value={form.skills} onChange={(e) => set("skills", e.target.value)} />
                  </Field>

                  <div>
                    <p className="field-label">
                      How are you participating? <span className="text-violet">*</span>
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {(["solo", "team"] as const).map((t) => {
                        const active = form.team_type === t;
                        return (
                          <button
                            type="button"
                            key={t}
                            onClick={() => set("team_type", t)}
                            className={`relative rounded-2xl border p-4 text-left transition ${
                              active ? "border-violet bg-violet/[0.04] ring-1 ring-violet/30" : "border-ink/12 hover:border-ink/25"
                            }`}
                          >
                            <span className="flex items-center gap-2 font-heading text-[14px] font-bold text-ink">
                              {t === "solo" ? <Code2 size={18} className="text-violet" /> : <Users size={18} className="text-violet" />}
                              {t === "solo" ? "Going solo" : "With my team"}
                            </span>
                            <span className="mt-1 block text-[12px] text-muted">
                              {t === "solo" ? "Just me and my ideas" : "Better when we build together"}
                            </span>
                            {active && (
                              <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-violet text-white">
                                <Check size={11} strokeWidth={3} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {form.team_type === "team" && (
                    <div className="space-y-3 rounded-2xl border border-ink/10 bg-lavender/60 p-4">
                      <Field label="Team name" required>
                        <input className="field" placeholder="Give your team a name" value={form.team_name} onChange={(e) => set("team_name", e.target.value)} />
                      </Field>
                      <div>
                        <p className="field-label">Team members</p>
                        {members.map((m, i) => (
                          <div key={i} className="mb-2 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                            <input className="field" placeholder={`Member ${i + 1} name`} value={m.name} onChange={(e) => setMembers((p) => p.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
                            <input className="field" placeholder="Phone / email" value={m.contact} onChange={(e) => setMembers((p) => p.map((x, j) => (j === i ? { ...x, contact: e.target.value } : x)))} />
                            <button type="button" onClick={() => setMembers((p) => p.filter((_, j) => j !== i))} className="rounded-xl border border-ink/15 px-3 text-sm text-muted hover:border-red-300 hover:text-red-600" aria-label="Remove member">
                              ✕
                            </button>
                          </div>
                        ))}
                        {members.length < 3 && (
                          <button type="button" onClick={() => setMembers((p) => [...p, { name: "", contact: "" }])} className="text-[12.5px] font-semibold text-violet hover:underline">
                            + Add another member
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  <p className="flex items-center gap-1.5 text-[11.5px] text-muted">
                    <ShieldCheck size={14} className="text-violet" /> Your details are only shared with the event organizers.
                  </p>

                  {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-[12.5px] font-medium text-red-700">{error}</p>}

                  <button type="button" onClick={next} className="btn-violet w-full">
                    Continue to payment <ArrowRight size={17} />
                  </button>
                  <p className="text-center text-[11.5px] text-muted">
                    Entry fee {event.currency} {event.fee.toLocaleString()} · paid in the next step
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-5 space-y-4">
                  <div>
                    <p className="field-label">
                      Pay the entry fee <span className="text-violet">*</span>
                    </p>
                    <div className="rounded-2xl bg-stage p-4 text-white">
                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <p className="kicker text-white/40">Amount</p>
                          <p className="font-heading text-2xl font-extrabold">
                            {event.currency} {event.fee.toLocaleString()}
                          </p>
                        </div>
                        <p className="text-right text-[11px] text-white/45">
                          {payLabel}
                          <br />
                          {payTitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={copyNumber}
                        className="mt-3 flex w-full items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-left"
                      >
                        <span className="font-mono text-[15px] font-bold tracking-tight">{payValue}</span>
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-highlight">
                          {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? "Copied" : "Copy"}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="field-label">Payment method</p>
                    <div className="grid grid-cols-3 gap-2">
                      {methods.map((m) => (
                        <button
                          type="button"
                          key={m.id}
                          onClick={() => set("payment_method", m.id)}
                          className={`rounded-xl border px-2 py-2.5 text-[12.5px] font-semibold transition ${
                            form.payment_method === m.id
                              ? "border-violet bg-violet/[0.06] text-violet"
                              : "border-ink/12 text-muted hover:border-ink/25"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Field label="Transaction ID (TID)" required>
                    <input className="field" placeholder="TID from your payment confirmation SMS" value={form.transaction_id} onChange={(e) => set("transaction_id", e.target.value)} />
                  </Field>

                  <div>
                    <p className="field-label">
                      Payment screenshot <span className="text-violet">*</span>
                    </p>
                    <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border border-dashed border-violet/35 bg-violet/[0.03] px-4 py-3 text-left text-[13px] text-muted hover:border-violet"
                    >
                      <span className="flex items-center gap-2">
                        <Upload size={15} className="text-violet" />
                        {proof ? proof.name : "Upload screenshot of your payment"}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-violet">
                        {proof ? "Change" : "Browse"}
                      </span>
                    </button>
                    {proof && <img src={proof.data} alt="Payment proof preview" className="mt-2 max-h-36 rounded-xl border border-ink/10 object-contain" />}
                  </div>

                  <label className="flex items-start gap-2.5 text-[12.5px] text-muted">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 accent-violet" checked={form.agree} onChange={(e) => set("agree", e.target.checked)} />
                    <span>I have read the rules and I agree to the organizers’ decisions and code of conduct.</span>
                  </label>

                  {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-[12.5px] font-medium text-red-700">{error}</p>}

                  <div className="flex gap-2">
                    <button type="button" onClick={() => setStep(1)} className="btn border border-ink/15 px-4 text-muted hover:border-ink/35">
                      <ArrowLeft size={16} />
                    </button>
                    <button type="submit" disabled={busy} className="btn-violet flex-1 disabled:opacity-60">
                      {busy ? "Sending your registration…" : "Count me in"} <ArrowRight size={17} />
                    </button>
                  </div>
                  <p className="text-center text-[11.5px] text-muted">A little courage. A lot of possibility.</p>
                </form>
              )}
            </>
          )}
        </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="field-label">
        {label} {required && <span className="text-violet">*</span>}
      </span>
      {children}
    </label>
  );
}
