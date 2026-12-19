import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getPool, ensureDb, dbConfigured } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!dbConfigured()) return NextResponse.json({ error: "Database not configured." }, { status: 503 });

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const status = body?.status;
  if (!["pending", "approved", "rejected"].includes(status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }
  const note = typeof body?.admin_note === "string" ? body.admin_note.slice(0, 500) : null;

  try {
    await ensureDb();
    const pool = getPool();
    const res = await pool.query(
      "UPDATE registrations SET status = $1, admin_note = COALESCE($2, admin_note) WHERE id = $3 RETURNING id, status",
      [status, note, params.id]
    );
    if (!res.rowCount) return NextResponse.json({ error: "Registration not found." }, { status: 404 });
    return NextResponse.json({ ok: true, ...res.rows[0] });
  } catch (err) {
    console.error("admin update error", err);
    return NextResponse.json({ error: "Could not update this registration." }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!dbConfigured()) return NextResponse.json({ error: "Database not configured." }, { status: 503 });

  try {
    await ensureDb();
    const pool = getPool();
    await pool.query("DELETE FROM registrations WHERE id = $1", [params.id]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("admin delete error", err);
    return NextResponse.json({ error: "Could not delete this registration." }, { status: 500 });
  }
}
