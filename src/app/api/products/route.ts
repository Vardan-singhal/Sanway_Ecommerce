import { NextRequest } from "next/server";
import { getAllProductsWithRatings, getAllCategories } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category")?.trim();
    const q = searchParams.get("q")?.trim().toLowerCase();
    const featured = searchParams.get("featured");

    const [products, categories] = await Promise.all([
      getAllProductsWithRatings(),
      getAllCategories(),
    ]);

    let filtered = products;
    if (category && category !== "all") {
      filtered = filtered.filter((p) => p.categorySlug === category);
    }
    if (featured === "true") {
      filtered = filtered.filter((p) => p.isFeatured);
    }
    if (q) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.modelCode.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q)
      );
    }

    return Response.json({ products: filtered, categories });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return Response.json({ error: "Failed to load products" }, { status: 500 });
  }
}
