import { FRONTEND_ONLY } from "@/lib/runtime-mode";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  if (FRONTEND_ONLY) return Response.json({ ok: true, mode: "frontend-only" });
  try {
    const { db } = await import("@/db");
    await db.execute(sql`select 1`);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
