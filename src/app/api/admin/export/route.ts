import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getPool, ensureDb, dbConfigured } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const esc = (v: any) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET() {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!dbConfigured()) return NextResponse.json({ error: "Database not configured." }, { status: 503 });

  try {
    await ensureDb();
    const pool = getPool();
    const res = await pool.query(`
      SELECT id, created_at, full_name, email, phone, institute, city, skills, team_type, team_name,
             team_members, payment_method, transaction_id, amount, status, admin_note
      FROM registrations ORDER BY created_at DESC`);

    const head = [
      "Reference", "Registered At", "Full Name", "Email", "Phone", "Institute", "City", "Skills",
      "Type", "Team Name", "Team Members", "Payment Method", "Transaction ID", "Amount", "Status", "Admin Note",
    ];

    const lines = [head.map(esc).join(",")];
    for (const r of res.rows) {
      const members = Array.isArray(r.team_members)
        ? r.team_members.map((m: any) => `${m.name}${m.contact ? ` (${m.contact})` : ""}`).join("; ")
        : "";
      lines.push(
        [
          r.id, new Date(r.created_at).toISOString(), r.full_name, r.email, r.phone, r.institute, r.city, r.skills,
          r.team_type, r.team_name, members, r.payment_method, r.transaction_id, r.amount, r.status, r.admin_note,
        ].map(esc).join(",")
      );
    }

    return new NextResponse("\uFEFF" + lines.join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="muzaffargarh-hackathon-registrations.csv"`,
      },
    });
  } catch (err) {
    console.error("export error", err);
    return NextResponse.json({ error: "Could not export." }, { status: 500 });
  }
}
