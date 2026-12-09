import { NextRequest, NextResponse } from "next/server";
import { FRONTEND_ONLY } from "@/lib/runtime-mode";
import { users } from "@/db/schema";
import { hashPassword, signSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  if (FRONTEND_ONLY) return Response.json({ error: "This feature will be available when the backend is connected." }, { status: 503 });
  try {
    const { db } = await import("@/db");
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = body.phone ? String(body.phone).trim() : null;
    const password = String(body.password || "");

    if (!name || !email || password.length < 6) {
      return NextResponse.json(
        { error: "Name, valid email, and password (min 6 chars) are required." },
        { status: 400 }
      );
    }

    const existing = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const [created] = await db
      .insert(users)
      .values({
        name,
        email,
        phone,
        passwordHash: hashPassword(password),
      })
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        phone: users.phone,
      });

    const token = signSessionToken(created.id, created.email);
    const res = NextResponse.json({ user: created }, { status: 201 });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 14,
    });
    return res;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
