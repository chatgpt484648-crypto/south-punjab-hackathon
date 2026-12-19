"use client";

import { useCallback, useEffect, useState } from "react";
import { event } from "@/config/event";

type Row = {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string;
  institute: string | null;
  city: string | null;
  skills: string | null;
  team_type: string;
  team_name: string | null;
  team_members: { name: string; contact?: string }[];
  payment_method: string;
  transaction_id: string | null;
  amount: number;
  status: string;
  admin_note: string | null;
  has_proof: boolean;
};

type Stats = {
  total: number;
  approved: number;
  pending: number;
  rejected: number;
  teams: number;
  solo: number;
  collected: number;
};

const statusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-700",
};

export function AdminApp() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [status, setStatus] = useState("all");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Row | null>(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (status !== "all") params.set("status", status);
    if (q.trim()) params.set("q", q.trim());
    const res = await fetch(`/api/admin/registrations?${params.toString()}`, { cache: "no-store" });
    if (res.status === 401) {
      setAuthed(false);
      setLoading(false);
      return;
    }
    const json = await res.json();
    if (res.ok) {
      setAuthed(true);
      setRows(json.rows || []);
      setStats(json.stats || null);
    } else {
      setNotice(json?.error || "Could not load data.");
    }
    setLoading(false);
  }, [status, q]);

  useEffect(() => {
    load();
  }, [load]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setPassword("");
      load();
    } else {
      const j = await res.json().catch(() => ({}));
      setLoginError(j?.error || "Incorrect password.");
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setRows([]);
    setStats(null);
  }

  async function setStatusFor(id: string, next: string) {
    const res = await fetch(`/api/admin/registrations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) {
      setNotice(`Marked ${id} as ${next}.`);
      setSelected((s) => (s && s.id === id ? { ...s, status: next } : s));
      load();
    } else {
      setNotice("Could not update that registration.");
    }
  }

  async function remove(id: string) {
    if (!confirm(`Delete registration ${id}? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/registrations/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSelected(null);
      setNotice(`Deleted ${id}.`);
      load();
    } else {
      setNotice("Could not delete that registration.");
    }
  }

  if (authed === null) {
    return <div className="flex min-h-screen items-center justify-center bg-ink text-cream/60">Loading…</div>;
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink px-5">
        <form onSubmit={login} className="w-full max-w-sm rounded-2xl bg-white p-7 shadow-soft">
          <p className="eyebrow !text-violet">Restricted</p>
          <h1 className="mt-2 font-heading text-2xl font-semibold text-ink">Admin access</h1>
          <p className="mt-1 text-[13px] text-ink/55">{event.name} · registrations &amp; payments</p>
          <label className="label mt-6" htmlFor="pw">Password</label>
          <input
            id="pw"
            type="password"
            autoFocus
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
          />
          {loginError && <p className="mt-3 text-[13px] font-medium text-red-600">{loginError}</p>}
          <button type="submit" className="btn-dark mt-5 w-full">Sign in</button>
          <p className="mt-4 text-center text-[11.5px] text-ink/40">Private area. Not indexed, not linked publicly.</p>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-ink/10 bg-ink text-cream">
        <div className="container-x flex h-16 items-center justify-between">
          <div>
            <p className="font-heading text-[15px] font-semibold">{event.name}</p>
            <p className="text-[10.5px] uppercase tracking-[0.25em] text-highlight">Admin dashboard</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="/api/admin/export" className="btn border border-white/25 !py-2 !px-4 !text-[12.5px] text-cream hover:border-gold hover:text-highlight">
              Export CSV
            </a>
            <a href="/" className="hidden btn border border-white/25 !py-2 !px-4 !text-[12.5px] text-cream hover:border-gold hover:text-highlight sm:inline-flex">
              View site
            </a>
            <button onClick={logout} className="btn bg-white/10 !py-2 !px-4 !text-[12.5px] text-cream hover:bg-white/20">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container-x py-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Total registrations" value={stats?.total ?? 0} />
          <Stat label="Approved / paid" value={stats?.approved ?? 0} tone="good" />
          <Stat label="Pending verification" value={stats?.pending ?? 0} tone="warn" />
          <Stat label="Teams" value={stats?.teams ?? 0} />
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <Stat label="Solo participants" value={stats?.solo ?? 0} small />
          <Stat label="Rejected" value={stats?.rejected ?? 0} small />
          <Stat label="Fee collected (approved)" value={`${event.currency} ${(stats?.collected ?? 0).toLocaleString()}`} small />
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {["all", "pending", "approved", "rejected"].map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold capitalize transition ${
                  status === s ? "bg-violet text-cream" : "border border-ink/15 text-ink/60 hover:border-ink/30"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <input
            className="input sm:max-w-xs"
            placeholder="Search name, email, TID, reference…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        {notice && (
          <p className="mt-4 rounded-lg bg-violet/10 px-3 py-2 text-[13px] font-medium text-violet">{notice}</p>
        )}

        <div className="mt-4 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[13px]">
              <thead className="bg-cream/70 text-[11px] uppercase tracking-wider text-ink/50">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Institute</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t border-ink/5 hover:bg-cream/50">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-ink">{r.full_name}</p>
                      <p className="text-[11.5px] text-ink/50">{r.email}</p>
                    </td>
                    <td className="px-4 py-3 text-ink/70">
                      {r.institute || "—"}
                      <span className="block text-[11.5px] text-ink/40">{r.city || ""}</span>
                    </td>
                    <td className="px-4 py-3 text-ink/70">
                      {r.team_type === "team" ? r.team_name || "Team" : "Solo"}
                    </td>
                    <td className="px-4 py-3 text-ink/70">
                      <span className="capitalize">{r.payment_method}</span>
                      <span className="block font-mono text-[11px] text-ink/40">{r.transaction_id}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${statusStyles[r.status] || ""}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[12px] text-ink/50">
                      {new Date(r.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => setSelected(r)} className="text-[12.5px] font-semibold text-violet hover:underline">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
                {!rows.length && (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-ink/40">
                      {loading ? "Loading…" : "No registrations match this filter yet."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-ink/40" onClick={() => setSelected(null)}>
          <div className="h-full w-full max-w-lg overflow-y-auto bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink/40">{selected.id}</p>
                <h2 className="mt-1 font-heading text-2xl font-semibold text-ink">{selected.full_name}</h2>
                <p className="text-[13px] text-ink/55">{selected.institute}</p>
              </div>
              <button onClick={() => setSelected(null)} className="rounded-full border border-ink/15 px-2.5 py-1 text-ink/50 hover:border-ink/40">
                ✕
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-[13px]">
              <Field label="Email" value={selected.email} />
              <Field label="Phone" value={selected.phone} />
              <Field label="City" value={selected.city || "—"} />
              <Field label="Type" value={selected.team_type === "team" ? `Team · ${selected.team_name || ""}` : "Solo"} />
              <Field label="Payment" value={selected.payment_method} />
              <Field label="TID" value={selected.transaction_id || "—"} />
              <Field label="Amount" value={`${event.currency} ${selected.amount}`} />
              <Field label="Registered" value={new Date(selected.created_at).toLocaleString("en-GB")} />
            </div>

            {selected.skills && (
              <div className="mt-4 rounded-xl bg-cream px-4 py-3 text-[13px]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/40">Skills</p>
                <p className="mt-1 text-ink/75">{selected.skills}</p>
              </div>
            )}

            {selected.team_members?.length > 0 && (
              <div className="mt-3 rounded-xl bg-cream px-4 py-3 text-[13px]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/40">Team members</p>
                <ul className="mt-1 space-y-1 text-ink/75">
                  {selected.team_members.map((m, i) => (
                    <li key={i}>
                      {m.name} {m.contact && <span className="text-ink/45">· {m.contact}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/40">Payment proof</p>
              {selected.has_proof ? (
                <a href={`/api/admin/proof/${selected.id}`} target="_blank" rel="noreferrer">
                  <img
                    src={`/api/admin/proof/${selected.id}`}
                    alt="Payment proof"
                    className="mt-2 max-h-80 w-full rounded-xl border border-ink/10 object-contain"
                  />
                  <span className="mt-1 inline-block text-[12px] font-semibold text-violet hover:underline">Open full size</span>
                </a>
              ) : (
                <p className="mt-2 text-[13px] text-ink/45">No screenshot uploaded.</p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <button onClick={() => setStatusFor(selected.id, "approved")} className="btn-dark flex-1 !py-2.5">
                Approve payment
              </button>
              <button
                onClick={() => setStatusFor(selected.id, "rejected")}
                className="btn border border-red-200 !py-2.5 text-red-700 hover:bg-red-50"
              >
                Reject
              </button>
              <button
                onClick={() => setStatusFor(selected.id, "pending")}
                className="btn border border-ink/15 !py-2.5 text-ink/60 hover:border-ink/35"
              >
                Reset
              </button>
            </div>
            <button onClick={() => remove(selected.id)} className="mt-3 text-[12px] font-semibold text-red-600 hover:underline">
              Delete this registration
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, tone, small }: { label: string; value: number | string; tone?: "good" | "warn"; small?: boolean }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white px-5 py-4 shadow-soft">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/45">{label}</p>
      <p
        className={`mt-1 font-heading font-semibold ${
          small ? "text-xl" : "text-3xl"
        } ${tone === "good" ? "text-emerald-700" : tone === "warn" ? "text-amber-700" : "text-violet"}`}
      >
        {value}
      </p>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink/10 px-3 py-2">
      <p className="text-[10.5px] font-semibold uppercase tracking-wider text-ink/40">{label}</p>
      <p className="mt-0.5 break-words capitalize text-ink/80">{value}</p>
    </div>
  );
}
