import React from "react";
import type { Metadata } from "next";
import { getAllCategories, getAllProductsWithRatings } from "@/lib/catalog";
import { ProductCatalogClient } from "@/components/shop/ProductCatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All Home Appliances",
  description:
    "Browse the complete range of SANWAY Mixer Grinders, Juice Mixers, Hand Blenders, Electric Kettles, and Immersion Rods engineered by MRP Home Appliances Pvt. Ltd.",
  alternates: { canonical: "/shop" },
};

export default async function ShopAllPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; bestsellers?: string }>;
}) {
  const sp = await searchParams;
  const [products, categories] = await Promise.all([
    getAllProductsWithRatings(),
    getAllCategories(),
  ]);
  const bestSellersOnly = sp.bestsellers === "1";

  return (
    <ProductCatalogClient
      products={bestSellersOnly ? products.filter((product) => product.isBestseller) : products}
      categories={categories}
      initialCategory={sp.category || "all"}
      initialQuery={sp.q || ""}
      resetHref={bestSellersOnly ? "/shop?bestsellers=1" : undefined}
      pageTitle={bestSellersOnly ? "Shop SANWAY Best Sellers" : "Shop All SANWAY Appliances"}
      pageDescription={bestSellersOnly
        ? "Explore SANWAY’s bestselling kitchen appliances."
        : "Explore all 16 precision-engineered models across Mixer Grinders, Juice Mixers, Hand Blenders, Electric Kettles, and Immersion Rods—available for household retail and OEM partner supply."}
    />
  );
}
