"use client";

import { useRef, useState } from "react";
import { event } from "@/config/event";

type Member = { name: string; contact: string };

const methods = [
  { id: "jazzcash", label: "JazzCash" },
  { id: "easypaisa", label: "Easypaisa" },
  { id: "bank", label: "Bank Transfer" },
] as const;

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
  const out = canvas.toDataURL("image/jpeg", 0.72);
  return { data: out, mime: "image/jpeg" };
}

export function RegisterForm() {
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ id: string; status: string } | null>(null);
  const [proof, setProof] = useState<{ data: string; mime: string; name: string } | null>(null);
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
    setStep(2);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.agree) return setError("Please accept the rules to continue.");
    if (!form.transaction_id.trim()) return setError("Please enter the transaction ID (TID) of your payment.");
    if (!proof) return setError("Please upload your payment screenshot.");
    if (form.team_type === "team" && !form.team_name.trim()) return setError("Please enter your team name.");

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
      if (!res.ok) {
        setError(json?.error || "Registration failed. Please try again.");
      } else {
        setDone({ id: json.id, status: json.status });
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="card mx-auto max-w-xl text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-forest/10 text-3xl">🏆</div>
        <h3 className="font-display text-2xl font-semibold text-ink">Registration Successful</h3>
        <p className="mt-2 text-sm text-ink/70">
          Your payment proof is with our team for verification. You will get a confirmation on{" "}
          <span className="font-semibold text-ink">{form.email}</span> once it is approved.
        </p>
        <div className="mt-5 rounded-xl bg-cream px-4 py-3 text-left text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-ink/60">Reference ID</span>
            <span className="font-mono text-[13px] font-semibold text-ink">{done.id}</span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-4">
            <span className="text-ink/60">Status</span>
            <span className="rounded-full bg-gold/25 px-3 py-0.5 text-[12px] font-semibold uppercase tracking-wide text-ink">
              Pending verification
            </span>
          </div>
        </div>
        <p className="mt-5 text-xs text-ink/50">
          Keep this reference ID. Bring your student card and CNIC/B-Form to the venue.
        </p>
        <a href="#prizes" className="btn-dark mt-5">
          Back to event details
        </a>
      </div>
    );
  }

  const pay = event.payment[form.payment_method];

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
      <div className="card">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">Registration Form</h3>
            <p className="text-[12.5px] text-ink/55">Secure &amp; easy registration</p>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider">
            <span className={`rounded-full px-2.5 py-1 ${step === 1 ? "bg-forest text-cream" : "bg-forest/10 text-forest"}`}>1 Details</span>
            <span className={`rounded-full px-2.5 py-1 ${step === 2 ? "bg-forest text-cream" : "bg-forest/10 text-forest"}`}>2 Payment</span>
          </div>
        </div>

        {step === 1 ? (
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="full_name">Full Name</label>
              <input id="full_name" className="input" placeholder="e.g. Ali Raza" value={form.full_name} onChange={(e) => set("full_name", e.target.value)} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="email">Email Address</label>
                <input id="email" type="email" className="input" placeholder="you@example.com" value={form.email} onChange={(e) => set("email", e.target.value)} />
              </div>
              <div>
                <label className="label" htmlFor="phone">Phone / WhatsApp</label>
                <input id="phone" className="input" placeholder="03xx-xxxxxxx" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="institute">Institute / University</label>
                <input id="institute" className="input" placeholder="e.g. Ghazi University" value={form.institute} onChange={(e) => set("institute", e.target.value)} />
              </div>
              <div>
                <label className="label" htmlFor="city">City</label>
                <input id="city" className="input" placeholder="e.g. Dera Ghazi Khan" value={form.city} onChange={(e) => set("city", e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="skills">Skills / Interests</label>
              <textarea id="skills" rows={3} className="input resize-none" placeholder="e.g. React, Python, UI design, Flutter, machine learning" value={form.skills} onChange={(e) => set("skills", e.target.value)} />
            </div>
            <button type="button" onClick={next} className="btn-dark w-full">
              Continue to payment
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <span className="label">Participation Type</span>
              <div className="grid grid-cols-2 gap-3">
                {(["solo", "team"] as const).map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => set("team_type", t)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                      form.team_type === t ? "border-forest bg-forest/5 text-forest" : "border-ink/15 text-ink/60 hover:border-ink/30"
                    }`}
                  >
                    {t === "solo" ? "Solo" : "Team"}
                    <span className="mt-0.5 block text-[11.5px] font-normal text-ink/50">
                      {t === "solo" ? "I will build alone" : "Team of up to 4"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {form.team_type === "team" && (
              <div className="space-y-3 rounded-xl border border-ink/10 bg-cream/60 p-4">
                <div>
                  <label className="label" htmlFor="team_name">Team Name</label>
                  <input id="team_name" className="input" placeholder="e.g. Byte Force" value={form.team_name} onChange={(e) => set("team_name", e.target.value)} />
                </div>
                <span className="label !mb-0">Team Members</span>
                {members.map((m, i) => (
                  <div key={i} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                    <input
                      className="input"
                      placeholder={`Member ${i + 1} name`}
                      value={m.name}
                      onChange={(e) => setMembers((prev) => prev.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))}
                    />
                    <input
                      className="input"
                      placeholder="Phone / email"
                      value={m.contact}
                      onChange={(e) => setMembers((prev) => prev.map((x, j) => (j === i ? { ...x, contact: e.target.value } : x)))}
                    />
                    <button
                      type="button"
                      onClick={() => setMembers((prev) => prev.filter((_, j) => j !== i))}
                      className="rounded-xl border border-ink/15 px-3 text-sm text-ink/50 hover:border-red-300 hover:text-red-600"
                      aria-label="Remove member"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                {members.length < 3 && (
                  <button type="button" onClick={() => setMembers((p) => [...p, { name: "", contact: "" }])} className="text-[13px] font-semibold text-forest hover:underline">
                    + Add another member
                  </button>
                )}
              </div>
            )}

            <div>
              <span className="label">Payment Method</span>
              <div className="grid grid-cols-3 gap-2">
                {methods.map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => set("payment_method", m.id)}
                    className={`rounded-xl border px-3 py-2.5 text-[13px] font-semibold transition ${
                      form.payment_method === m.id ? "border-forest bg-forest/5 text-forest" : "border-ink/15 text-ink/60 hover:border-ink/30"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label" htmlFor="transaction_id">Transaction ID (TID)</label>
              <input id="transaction_id" className="input" placeholder="TID from your payment confirmation SMS" value={form.transaction_id} onChange={(e) => set("transaction_id", e.target.value)} />
            </div>

            <div>
              <span className="label">Payment Screenshot</span>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex w-full items-center justify-between rounded-xl border border-dashed border-ink/25 bg-cream/50 px-4 py-3 text-left text-sm text-ink/60 hover:border-forest hover:text-forest"
              >
                <span>{proof ? `Attached: ${proof.name}` : "Upload screenshot of your payment"}</span>
                <span className="text-[12px] font-semibold uppercase tracking-wide">{proof ? "Change" : "Browse"}</span>
              </button>
              {proof && <img src={proof.data} alt="Payment proof preview" className="mt-3 max-h-40 rounded-lg border border-ink/10 object-contain" />}
            </div>

            <label className="flex items-start gap-2.5 text-[13px] text-ink/70">
              <input type="checkbox" className="mt-0.5 h-4 w-4 accent-forest" checked={form.agree} onChange={(e) => set("agree", e.target.checked)} />
              <span>I have read the rules and I agree to the organisers&apos; decisions and code of conduct.</span>
            </label>

            <div className="flex gap-2">
              <button type="button" onClick={() => setStep(1)} className="btn border border-ink/15 text-ink/70 hover:border-ink/35">
                Back
              </button>
              <button type="submit" disabled={busy} className="btn-dark flex-1 disabled:opacity-60">
                {busy ? "Submitting..." : "Submit Registration"}
              </button>
            </div>
          </div>
        )}

        {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-[13px] font-medium text-red-700">{error}</p>}
      </div>

      <aside className="space-y-4">
        <div className="rounded-2xl bg-forest p-6 text-cream shadow-soft">
          <p className="eyebrow">Entry Fee</p>
          <p className="mt-1 font-display text-4xl font-semibold text-cream">
            {event.currency} {event.fee.toLocaleString()}
            <span className="text-base font-normal text-cream/60"> / participant</span>
          </p>
          <div className="mt-5 space-y-3 text-sm">
            {form.payment_method === "bank" ? (
              <>
                <Row label="Bank" value={event.payment.bank.bank} />
                <Row label="Account" value={event.payment.bank.account} mono />
                <Row label="Title" value={event.payment.bank.title} />
              </>
            ) : (
              <>
                <Row label={pay.label} value={(pay as any).number} mono />
                <Row label="Account title" value={(pay as any).name} />
              </>
            )}
            <Row label="Amount" value={`${event.currency} ${event.fee.toLocaleString()}`} />
          </div>
          <p className="mt-4 rounded-xl bg-white/10 px-3 py-2.5 text-[12.5px] leading-relaxed text-cream/80">
            Send the fee first, then upload the screenshot and transaction ID here. No merchant account or card is needed.
          </p>
        </div>

        <div className="card !p-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-forest">What you get</p>
          <ul className="mt-3 space-y-2 text-[13.5px] text-ink/75">
            {event.perks.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="text-gold">◆</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="card !p-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-forest">Need help?</p>
          <p className="mt-2 text-[13.5px] text-ink/70">
            WhatsApp <span className="font-semibold text-ink">{event.contact.whatsapp}</span> or email{" "}
            <span className="font-semibold text-ink">{event.contact.email}</span>
          </p>
        </div>
      </aside>
    </form>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2 last:border-0">
      <span className="text-cream/60">{label}</span>
      <span className={`font-semibold ${mono ? "font-mono tracking-tight" : ""}`}>{value}</span>
    </div>
  );
}
