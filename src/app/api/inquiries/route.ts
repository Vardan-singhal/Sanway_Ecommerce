import { NextRequest } from "next/server";
import { FRONTEND_ONLY } from "@/lib/runtime-mode";
import { inquiries } from "@/db/schema";

export async function POST(req: NextRequest) {
  if (FRONTEND_ONLY) return Response.json({ error: "This feature will be available when the backend is connected." }, { status: 503 });
  try {
    const { db } = await import("@/db");
    const body = await req.json();
    const type = String(body.type || "CONTACT").toUpperCase();
    const name = String(body.name || "").trim();
    const email = body.email ? String(body.email).trim() : null;
    const phone = String(body.phone || "").trim();
    const companyName = body.companyName ? String(body.companyName).trim() : null;
    const cityState = body.cityState ? String(body.cityState).trim() : null;
    const productInterest = body.productInterest
      ? String(body.productInterest).trim()
      : null;
    const estimatedVolume = body.estimatedVolume
      ? String(body.estimatedVolume).trim()
      : null;
    const message = String(body.message || "").trim();

    if (!name || !phone || !message) {
      return Response.json(
        { error: "Name, phone number, and message are required." },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(inquiries)
      .values({
        type: ["CONTACT", "DISTRIBUTOR_OEM", "PRODUCT_QUOTE"].includes(type)
          ? type
          : "CONTACT",
        name: name.slice(0, 120),
        email: email ? email.slice(0, 140) : null,
        phone: phone.slice(0, 30),
        companyName: companyName ? companyName.slice(0, 150) : null,
        cityState: cityState ? cityState.slice(0, 120) : null,
        productInterest: productInterest ? productInterest.slice(0, 200) : null,
        estimatedVolume: estimatedVolume ? estimatedVolume.slice(0, 100) : null,
        message: message.slice(0, 2000),
      })
      .returning();

    return Response.json(
      {
        ok: true,
        inquiryId: created.id,
        message:
          "Your enquiry has been recorded. Our Sonipat team will respond shortly.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/inquiries error:", error);
    return Response.json(
      { error: "Failed to submit enquiry. Please try again." },
      { status: 500 }
    );
  }
}
