import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/catalog";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProductBySlug(slug);
  if (!data) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${data.product.name} (${data.product.modelCode})`,
    description: data.product.shortDescription,
    openGraph: {
      title: `SANWAY ${data.product.name}`,
      description: data.product.shortDescription,
      images: [data.product.imageUrl],
    },
    alternates: { canonical: `/product/${data.product.slug}` },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getProductBySlug(slug);
  if (!data) {
    notFound();
  }

  const productJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `SANWAY ${data.product.name}`,
    sku: data.product.modelCode,
    image: data.product.galleryImages,
    description: data.product.overview,
    brand: {
      "@type": "Brand",
      name: "SANWAY",
    },
    manufacturer: {
      "@type": "Organization",
      name: "MRP Home Appliances Private Limited",
    },
  };

  if (data.product.priceInr !== null) {
    productJsonLd.offers = {
      "@type": "Offer",
      priceCurrency: "INR",
      price: data.product.discountPriceInr ?? data.product.priceInr,
      availability: "https://schema.org/InStock",
    };
  }

  if (data.product.reviewCount > 0 && data.product.averageRating !== null) {
    productJsonLd.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: data.product.averageRating,
      reviewCount: data.product.reviewCount,
    };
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
        name: data.category?.name || "Shop",
        item: `https://www.sanwaymrp.com/category/${data.product.categorySlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: data.product.name,
        item: `https://www.sanwaymrp.com/product/${data.product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailClient
        product={data.product}
        category={data.category}
        initialReviews={data.reviews}
        related={data.related}
      />
    </>
  );
}
