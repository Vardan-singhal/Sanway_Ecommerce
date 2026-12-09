import { FRONTEND_ONLY } from "@/lib/runtime-mode";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "@/data/catalog";
import { categories, products, reviews, type CategoryRecord, type ProductRecord, type ReviewRecord } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { asc, desc, eq, sql } from "drizzle-orm";

export interface ProductWithRating extends ProductRecord {
  averageRating: number | null;
  reviewCount: number;
}

export async function getAllCategories(): Promise<CategoryRecord[]> {
  if (FRONTEND_ONLY) {
    return SEED_CATEGORIES.map((category, index) => ({ id: index + 1, ...category }))
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }
  const { db } = await import("@/db");
  await ensureSeeded();
  return db.select().from(categories).orderBy(asc(categories.sortOrder));
}

export async function getCategoryBySlug(slug: string): Promise<CategoryRecord | null> {
  if (FRONTEND_ONLY) return (await getAllCategories()).find((category) => category.slug === slug) ?? null;
  const { db } = await import("@/db");
  await ensureSeeded();
  const rows = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getAllProductsWithRatings(): Promise<ProductWithRating[]> {
  if (FRONTEND_ONLY) {
    return SEED_PRODUCTS.map((product, index) => ({
      id: index + 1,
      priceInr: null,
      discountPriceInr: null,
      availability: "IN_STOCK",
      isFeatured: false,
      isBestseller: false,
      ...product,
      createdAt: new Date("2026-01-01T00:00:00Z"),
      averageRating: null,
      reviewCount: 0,
    }));
  }
  const { db } = await import("@/db");
  await ensureSeeded();
  const allProducts = await db.select().from(products).orderBy(asc(products.id));
  const ratingAggs = await db
    .select({
      productSlug: reviews.productSlug,
      avgRating: sql<number>`ROUND(AVG(${reviews.rating})::numeric, 1)::float`,
      reviewCount: sql<number>`COUNT(*)::int`,
    })
    .from(reviews)
    .groupBy(reviews.productSlug);

  const ratingMap = new Map(
    ratingAggs.map((r) => [r.productSlug, { avgRating: r.avgRating, reviewCount: r.reviewCount }])
  );

  return allProducts.map((p) => {
    const agg = ratingMap.get(p.slug);
    return {
      ...p,
      averageRating: agg && agg.reviewCount > 0 ? agg.avgRating : null,
      reviewCount: agg ? agg.reviewCount : 0,
    };
  });
}

export async function getProductBySlug(slug: string): Promise<{
  product: ProductWithRating;
  category: CategoryRecord | null;
  reviews: ReviewRecord[];
  related: ProductWithRating[];
} | null> {
  const all = await getAllProductsWithRatings();
  const product = all.find((p) => p.slug === slug);
  if (!product) return null;

  const category = await getCategoryBySlug(product.categorySlug);
  const productReviews = FRONTEND_ONLY ? [] : await (await import("@/db")).db
    .select()
    .from(reviews)
    .where(eq(reviews.productSlug, slug))
    .orderBy(desc(reviews.createdAt));

  const related = all
    .filter((p) => p.slug !== slug && p.categorySlug === product.categorySlug)
    .slice(0, 4);

  if (related.length < 4) {
    const extras = all
      .filter((p) => p.slug !== slug && p.categorySlug !== product.categorySlug)
      .slice(0, 4 - related.length);
    related.push(...extras);
  }

  return {
    product,
    category,
    reviews: productReviews,
    related,
  };
}

export async function getRecentReviews(limit = 6): Promise<ReviewRecord[]> {
  if (FRONTEND_ONLY) return [];
  const { db } = await import("@/db");
  await ensureSeeded();
  return db.select().from(reviews).orderBy(desc(reviews.createdAt)).limit(limit);
}
