export type RegisterPayload = {
  full_name: string;
  email: string;
  phone: string;
  institute: string;
  city: string;
  skills: string;
  team_type: "solo" | "team";
  team_name: string;
  team_members: { name: string; contact?: string }[];
  payment_method: "jazzcash" | "easypaisa" | "bank";
  transaction_id: string;
  proof_mime: string;
  proof_data: string;
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[0-9+\-\s()]{10,20}$/;

export function validateRegistration(raw: any): { ok: true; value: RegisterPayload } | { ok: false; error: string } {
  const v = (k: string, max = 300) => String(raw?.[k] ?? "").trim().slice(0, max);

  const full_name = v("full_name", 120);
  const email = v("email", 180).toLowerCase();
  const phone = v("phone", 30);
  const institute = v("institute", 160);
  const city = v("city", 80);
  const skills = v("skills", 600);
  const team_type = raw?.team_type === "team" ? "team" : "solo";
  const team_name = v("team_name", 120);
  const payment_method = ["jazzcash", "easypaisa", "bank"].includes(raw?.payment_method)
    ? (raw.payment_method as RegisterPayload["payment_method"])
    : null;
  const transaction_id = v("transaction_id", 80);
  const proof_mime = v("proof_mime", 60);
  const proof_data = String(raw?.proof_data ?? "");

  let team_members: { name: string; contact?: string }[] = [];
  if (Array.isArray(raw?.team_members)) {
    team_members = raw.team_members
      .filter((m: any) => String(m?.name ?? "").trim())
      .slice(0, 3)
      .map((m: any) => ({
        name: String(m.name).trim().slice(0, 80),
        contact: String(m?.contact ?? "").trim().slice(0, 60),
      }));
  }

  if (full_name.length < 3) return { ok: false, error: "Please enter your full name." };
  if (!emailRe.test(email)) return { ok: false, error: "Please enter a valid email address." };
  if (!phoneRe.test(phone)) return { ok: false, error: "Please enter a valid phone number." };
  if (!institute) return { ok: false, error: "Please enter your institute or university." };
  if (!payment_method) return { ok: false, error: "Please choose a payment method." };
  if (team_type === "team" && !team_name) return { ok: false, error: "Please enter your team name." };
  if (!transaction_id) return { ok: false, error: "Please enter the transaction ID (TID) of your payment." };
  if (!proof_data) return { ok: false, error: "Please upload your payment screenshot." };
  if (!/^image\/(png|jpe?g|webp)$/.test(proof_mime)) return { ok: false, error: "Payment proof must be a PNG, JPG or WEBP image." };
  if (proof_data.length > 1_600_000) return { ok: false, error: "Screenshot is too large. Please use a smaller image." };

  return {
    ok: true,
    value: {
      full_name,
      email,
      phone,
      institute,
      city,
      skills,
      team_type,
      team_name,
      team_members,
      payment_method,
      transaction_id,
      proof_mime,
      proof_data,
    },
  };
}
