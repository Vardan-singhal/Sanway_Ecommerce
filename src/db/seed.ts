import { categories, products } from "./schema";
import { count } from "drizzle-orm";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "@/data/catalog";
export { SEED_CATEGORIES, SEED_PRODUCTS } from "@/data/catalog";

let seeded = false;

export async function ensureSeeded() {
  if (seeded) return;
  const { db } = await import("./index");
  try {
    const [{ value: catCount }] = await db.select({ value: count() }).from(categories);
    if (catCount === 0) {
      await db.insert(categories).values(SEED_CATEGORIES).onConflictDoNothing();
    }
    const [{ value: prodCount }] = await db.select({ value: count() }).from(products);
    if (prodCount === 0) {
      await db.insert(products).values(SEED_PRODUCTS).onConflictDoNothing();
    }
    seeded = true;
  } catch (err) {
    console.error("Seed check error:", err);
  }
}
