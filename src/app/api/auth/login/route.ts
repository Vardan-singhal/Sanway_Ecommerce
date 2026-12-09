import { NextRequest, NextResponse } from "next/server";
import { FRONTEND_ONLY } from "@/lib/runtime-mode";
import { users } from "@/db/schema";
import { verifyPassword, signSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  if (FRONTEND_ONLY) return Response.json({ error: "This feature will be available when the backend is connected." }, { status: 503 });
  try {
    const { db } = await import("@/db");
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const rows = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (rows.length === 0 || !verifyPassword(password, rows[0].passwordHash)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const user = rows[0];
    const token = signSessionToken(user.id, user.email);
    const res = NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        defaultAddress: user.defaultAddress,
        city: user.city,
        state: user.state,
        pinCode: user.pinCode,
      },
    });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 14,
    });
    return res;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Sign in failed." }, { status: 500 });
  }
}
