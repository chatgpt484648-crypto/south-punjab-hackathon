import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getPool, ensureDb, dbConfigured } from "@/lib/db";
import { validateRegistration } from "@/lib/validation";
import { event } from "@/config/event";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!dbConfigured()) {
    return NextResponse.json(
      { error: "Registration is temporarily unavailable. Please contact the organisers on WhatsApp." },
      { status: 503 }
    );
  }

  let raw: any;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = validateRegistration(raw);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const v = parsed.value;
  const id = `SPH-${new Date().getFullYear()}-${randomUUID().slice(0, 6).toUpperCase()}`;

  try {
    await ensureDb();
    const pool = getPool();

    const dupe = await pool.query("SELECT id FROM registrations WHERE lower(email) = lower($1) LIMIT 1", [v.email]);
    if (dupe.rowCount) {
      return NextResponse.json(
        { error: "This email is already registered. Contact us on WhatsApp if you need to update your details." },
        { status: 409 }
      );
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      null;

    await pool.query(
      `INSERT INTO registrations
        (id, full_name, email, phone, institute, city, skills, team_type, team_name, team_members,
         payment_method, transaction_id, amount, proof_mime, proof_data, status, ip)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11,$12,$13,$14,$15,'pending',$16)`,
      [
        id,
        v.full_name,
        v.email,
        v.phone,
        v.institute,
        v.city,
        v.skills,
        v.team_type,
        v.team_name || null,
        JSON.stringify(v.team_members),
        v.payment_method,
        v.transaction_id,
        event.fee,
        v.proof_mime,
        v.proof_data,
        ip,
      ]
    );

    return NextResponse.json({ ok: true, id, status: "pending" }, { status: 201 });
  } catch (err: any) {
    if (err?.code === "23505") {
      return NextResponse.json(
        { error: "This email is already registered. Contact us on WhatsApp if you need to update your details." },
        { status: 409 }
      );
    }
    console.error("register error", err);
    return NextResponse.json({ error: "Could not save your registration. Please try again." }, { status: 500 });
  }
}
