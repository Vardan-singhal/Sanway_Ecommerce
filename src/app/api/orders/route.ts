import { NextRequest } from "next/server";
import { FRONTEND_ONLY } from "@/lib/runtime-mode";
import { orders, products, type OrderItemJson } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { getCurrentSessionUser } from "@/lib/auth";
import { and, desc, eq, inArray, or } from "drizzle-orm";

export const dynamic = "force-dynamic";

function generateOrderNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `SW-${year}-${rand}`;
}

export async function GET(req: NextRequest) {
  if (FRONTEND_ONLY) return Response.json({ orders: [], error: "Order tracking will be available when the backend is connected." }, { status: 503 });
  try {
    const { db } = await import("@/db");
    await ensureSeeded();
    const { searchParams } = new URL(req.url);
    const orderNumber = searchParams.get("orderNumber")?.trim().toUpperCase();
    const contact = searchParams.get("contact")?.trim().toLowerCase();

    if (orderNumber && contact) {
      const found = await db
        .select()
        .from(orders)
        .where(
          and(
            eq(orders.orderNumber, orderNumber),
            or(eq(orders.email, contact), eq(orders.phone, contact))
          )
        )
        .limit(1);

      if (found.length === 0) {
        return Response.json(
          { error: "No matching order found for that reference and contact." },
          { status: 404 }
        );
      }
      return Response.json({ order: found[0] });
    }

    const session = await getCurrentSessionUser();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userOrders = await db
      .select()
      .from(orders)
      .where(
        or(eq(orders.userId, session.userId), eq(orders.email, session.email))
      )
      .orderBy(desc(orders.createdAt));

    return Response.json({ orders: userOrders });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return Response.json({ error: "Failed to load orders" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (FRONTEND_ONLY) return Response.json({ error: "This feature will be available when the backend is connected." }, { status: 503 });
  try {
    const { db } = await import("@/db");
    await ensureSeeded();
    const body = await req.json();

    const customerName = String(body.customerName || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const address = String(body.address || "").trim();
    const city = String(body.city || "").trim();
    const state = String(body.state || "").trim();
    const pinCode = String(body.pinCode || "").trim();
    const paymentMethod = String(body.paymentMethod || "ENQUIRY").toUpperCase();
    const discountCode = body.discountCode
      ? String(body.discountCode).trim().toUpperCase()
      : null;
    const notes = body.notes ? String(body.notes).trim() : null;
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (!customerName || !email || !phone || !address || !city || !state || !pinCode) {
      return Response.json(
        { error: "All customer and delivery address fields are required." },
        { status: 400 }
      );
    }

    if (rawItems.length === 0) {
      return Response.json(
        { error: "Your cart is empty. Add at least one appliance before submitting." },
        { status: 400 }
      );
    }

    const slugs = rawItems
      .map((i: { productSlug?: string }) => String(i.productSlug || ""))
      .filter(Boolean);

    const dbProducts = await db
      .select()
      .from(products)
      .where(inArray(products.slug, slugs));

    const prodMap = new Map(dbProducts.map((p) => [p.slug, p]));
    const orderItems: OrderItemJson[] = [];
    let allPriced = true;
    let subtotalInr = 0;

    for (const raw of rawItems) {
      const slug = String(raw.productSlug || "");
      const qty = Math.max(1, Math.min(500, Number(raw.quantity) || 1));
      const p = prodMap.get(slug);
      if (!p) continue;
      const effectivePrice = p.discountPriceInr ?? p.priceInr;
      if (effectivePrice === null) {
        allPriced = false;
      } else {
        subtotalInr += effectivePrice * qty;
      }
      orderItems.push({
        productSlug: p.slug,
        name: p.name,
        modelCode: p.modelCode,
        quantity: qty,
        unitPriceInr: effectivePrice,
        imageUrl: p.imageUrl,
      });
    }

    if (orderItems.length === 0) {
      return Response.json(
        { error: "No valid SANWAY products found in cart." },
        { status: 400 }
      );
    }

    const gatewayConfigured = Boolean(
      process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
    );

    const shippingInr = allPriced && subtotalInr < 2500 ? 149 : 0;
    const discountInr = 0;
    const gstInr = allPriced ? Math.round(subtotalInr * 0.18) : null;
    const totalInr = allPriced
      ? subtotalInr + shippingInr - discountInr
      : null;

    const paymentStatus =
      paymentMethod === "COD"
        ? "COD_REQUESTED"
        : paymentMethod === "ENQUIRY" || !allPriced
        ? "PROFORMA_ENQUIRY"
        : gatewayConfigured
        ? "AWAITING_GATEWAY_CAPTURE"
        : "GATEWAY_NOT_CONFIGURED";

    const orderStatus = allPriced && paymentMethod === "COD"
      ? "ORDER_RECEIVED"
      : "PROFORMA_PENDING";

    const session = await getCurrentSessionUser();
    const orderNumber = generateOrderNumber();

    const [created] = await db
      .insert(orders)
      .values({
        orderNumber,
        userId: session?.userId ?? null,
        customerName,
        email,
        phone,
        address,
        city,
        state,
        pinCode,
        paymentMethod,
        paymentStatus,
        orderStatus,
        items: orderItems,
        subtotalInr: allPriced ? subtotalInr : null,
        shippingInr,
        gstInr,
        discountCode,
        discountInr,
        totalInr,
        notes,
      })
      .returning();

    return Response.json(
      {
        ok: true,
        order: created,
        gatewayConfigured,
        allPriced,
        notice: gatewayConfigured && allPriced
          ? "Order created. Redirecting to configured payment gateway."
          : "Order / Proforma Request recorded. Online payment was NOT simulated because live payment gateway credentials or retail SKUs are not yet configured in this environment. Our team will confirm pricing & payment link via phone/email.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return Response.json(
      { error: "Unable to create order request. Please try again." },
      { status: 500 }
    );
  }
}
