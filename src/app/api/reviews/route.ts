import { NextRequest } from "next/server";
import { FRONTEND_ONLY } from "@/lib/runtime-mode";
import { reviews, products } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (FRONTEND_ONLY) return Response.json({ reviews: [] });
  try {
    const { db } = await import("@/db");
    await ensureSeeded();
    const { searchParams } = new URL(req.url);
    const productSlug = searchParams.get("productSlug")?.trim();

    if (productSlug) {
      const items = await db
        .select()
        .from(reviews)
        .where(eq(reviews.productSlug, productSlug))
        .orderBy(desc(reviews.createdAt));
      return Response.json({ reviews: items });
    }

    const items = await db
      .select()
      .from(reviews)
      .orderBy(desc(reviews.createdAt))
      .limit(12);
    return Response.json({ reviews: items });
  } catch (error) {
    console.error("GET /api/reviews error:", error);
    return Response.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (FRONTEND_ONLY) return Response.json({ error: "This feature will be available when the backend is connected." }, { status: 503 });
  try {
    const { db } = await import("@/db");
    await ensureSeeded();
    const body = await req.json();
    const productSlug = String(body.productSlug || "").trim();
    const authorName = String(body.authorName || "").trim();
    const authorLocation = String(body.authorLocation || "").trim();
    const title = String(body.title || "").trim();
    const comment = String(body.comment || "").trim();
    const rating = Number(body.rating);

    if (!productSlug || !authorName || !title || !comment) {
      return Response.json(
        { error: "Product, name, review title, and feedback are required." },
        { status: 400 }
      );
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return Response.json(
        { error: "Rating must be a whole number between 1 and 5." },
        { status: 400 }
      );
    }

    const existingProduct = await db
      .select({ slug: products.slug })
      .from(products)
      .where(eq(products.slug, productSlug))
      .limit(1);

    if (existingProduct.length === 0) {
      return Response.json({ error: "Product not found." }, { status: 404 });
    }

    const [created] = await db
      .insert(reviews)
      .values({
        productSlug,
        authorName: authorName.slice(0, 80),
        authorLocation: authorLocation ? authorLocation.slice(0, 80) : null,
        rating,
        title: title.slice(0, 120),
        comment: comment.slice(0, 1500),
        verifiedPurchase: false,
      })
      .returning();

    return Response.json({ review: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews error:", error);
    return Response.json({ error: "Failed to submit review" }, { status: 500 });
  }
}
