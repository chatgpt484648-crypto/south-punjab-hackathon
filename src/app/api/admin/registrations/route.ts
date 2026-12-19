import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getPool, ensureDb, dbConfigured } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!dbConfigured()) {
    return NextResponse.json({ error: "Database not configured. Add DATABASE_URL in Vercel." }, { status: 503 });
  }

  const url = new URL(req.url);
  const status = url.searchParams.get("status") || "all";
  const q = (url.searchParams.get("q") || "").trim();

  const where: string[] = [];
  const params: any[] = [];

  if (["pending", "approved", "rejected"].includes(status)) {
    params.push(status);
    where.push(`status = $${params.length}`);
  }
  if (q) {
    params.push(`%${q.toLowerCase()}%`);
    where.push(`(lower(full_name) LIKE $${params.length} OR lower(email) LIKE $${params.length} OR lower(coalesce(institute,'')) LIKE $${params.length} OR lower(coalesce(team_name,'')) LIKE $${params.length} OR coalesce(phone,'') LIKE $${params.length} OR lower(coalesce(transaction_id,'')) LIKE $${params.length} OR lower(id) LIKE $${params.length})`);
  }

  try {
    await ensureDb();
    const pool = getPool();
    const listSql = `
      SELECT id, created_at, full_name, email, phone, institute, city, skills, team_type, team_name,
             team_members, payment_method, transaction_id, amount, status, admin_note,
             (proof_data IS NOT NULL) AS has_proof
      FROM registrations
      ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
      ORDER BY created_at DESC
      LIMIT 500`;
    const rows = await pool.query(listSql, params);

    const stats = await pool.query(`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE status = 'approved')::int AS approved,
        count(*) FILTER (WHERE status = 'pending')::int AS pending,
        count(*) FILTER (WHERE status = 'rejected')::int AS rejected,
        count(*) FILTER (WHERE team_type = 'team')::int AS teams,
        count(*) FILTER (WHERE team_type = 'solo')::int AS solo,
        coalesce(sum(amount) FILTER (WHERE status = 'approved'), 0)::int AS collected
      FROM registrations`);

    return NextResponse.json({ rows: rows.rows, stats: stats.rows[0] });
  } catch (err) {
    console.error("admin list error", err);
    return NextResponse.json({ error: "Could not load registrations." }, { status: 500 });
  }
}
