import { NextRequest } from "next/server";
import { FRONTEND_ONLY } from "@/lib/runtime-mode";
import { newsletterSubscribers } from "@/db/schema";

export async function POST(req: NextRequest) {
  if (FRONTEND_ONLY) return Response.json({ error: "This feature will be available when the backend is connected." }, { status: 503 });
  try {
    const { db } = await import("@/db");
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    await db
      .insert(newsletterSubscribers)
      .values({ email })
      .onConflictDoNothing({ target: newsletterSubscribers.email });

    return Response.json(
      { ok: true, message: "Thank you for subscribing to SANWAY updates." },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/newsletter error:", error);
    return Response.json(
      { error: "Unable to subscribe right now. Please try again." },
      { status: 500 }
    );
  }
}
