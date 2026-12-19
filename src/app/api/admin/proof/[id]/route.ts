import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getPool, ensureDb, dbConfigured } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!dbConfigured()) return NextResponse.json({ error: "Database not configured." }, { status: 503 });

  try {
    await ensureDb();
    const pool = getPool();
    const res = await pool.query("SELECT proof_mime, proof_data FROM registrations WHERE id = $1", [params.id]);
    const row = res.rows[0];
    if (!row?.proof_data) return NextResponse.json({ error: "No proof uploaded." }, { status: 404 });

    const base64 = String(row.proof_data).replace(/^data:[^;]+;base64,/, "");
    const buf = Buffer.from(base64, "base64");
    return new NextResponse(buf, {
      headers: {
        "Content-Type": row.proof_mime || "image/jpeg",
        "Cache-Control": "private, no-store",
      },
    });
  } catch (err) {
    console.error("proof error", err);
    return NextResponse.json({ error: "Could not load proof." }, { status: 500 });
  }
}
