import { NextRequest, NextResponse } from "next/server";
import { FRONTEND_ONLY } from "@/lib/runtime-mode";
import { users, orders } from "@/db/schema";
import { getCurrentSessionUser } from "@/lib/auth";
import { desc, eq, or } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  if (FRONTEND_ONLY) return Response.json({ user: null, orders: [] });
  try {
    const { db } = await import("@/db");
    const session = await getCurrentSessionUser();
    if (!session) {
      return NextResponse.json({ user: null, orders: [] });
    }

    const rows = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        phone: users.phone,
        defaultAddress: users.defaultAddress,
        city: users.city,
        state: users.state,
        pinCode: users.pinCode,
        createdAt: users.createdAt,
      })
      .from(users)
      .where(eq(users.id, session.userId))
      .limit(1);

    if (rows.length === 0) {
      return NextResponse.json({ user: null, orders: [] });
    }

    const userOrders = await db
      .select()
      .from(orders)
      .where(
        or(eq(orders.userId, session.userId), eq(orders.email, session.email))
      )
      .orderBy(desc(orders.createdAt));

    return NextResponse.json({ user: rows[0], orders: userOrders });
  } catch (error) {
    console.error("GET /api/auth/me error:", error);
    return NextResponse.json({ error: "Failed to load profile" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  if (FRONTEND_ONLY) return Response.json({ error: "This feature will be available when the backend is connected." }, { status: 503 });
  try {
    const { db } = await import("@/db");
    const session = await getCurrentSessionUser();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = await req.json();

    const [updated] = await db
      .update(users)
      .set({
        name: body.name ? String(body.name).trim() : undefined,
        phone: body.phone !== undefined ? String(body.phone).trim() : undefined,
        defaultAddress:
          body.defaultAddress !== undefined
            ? String(body.defaultAddress).trim()
            : undefined,
        city: body.city !== undefined ? String(body.city).trim() : undefined,
        state: body.state !== undefined ? String(body.state).trim() : undefined,
        pinCode:
          body.pinCode !== undefined ? String(body.pinCode).trim() : undefined,
      })
      .where(eq(users.id, session.userId))
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        phone: users.phone,
        defaultAddress: users.defaultAddress,
        city: users.city,
        state: users.state,
        pinCode: users.pinCode,
      });

    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("PATCH /api/auth/me error:", error);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
