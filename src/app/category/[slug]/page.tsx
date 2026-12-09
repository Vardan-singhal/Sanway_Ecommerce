import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllCategories,
  getAllProductsWithRatings,
  getCategoryBySlug,
} from "@/lib/catalog";
import { ProductCatalogClient } from "@/components/shop/ProductCatalogClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) {
    return { title: "Category Not Found" };
  }
  return {
    title: `${category.name} — SANWAY`,
    description: category.description,
    alternates: { canonical: `/category/${category.slug}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [category, categories, products] = await Promise.all([
    getCategoryBySlug(slug),
    getAllCategories(),
    getAllProductsWithRatings(),
  ]);

  if (!category) {
    notFound();
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.sanwaymrp.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.name,
        item: `https://www.sanwaymrp.com/category/${category.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductCatalogClient
        products={products}
        categories={categories}
        initialCategory={category.slug}
        lockCategory
        pageTitle={category.name}
        pageDescription={category.description}
      />
    </>
  );
}
