import type { MetadataRoute } from "next";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.sanwaymrp.com";

  const staticRoutes = [
    "",
    "/shop",
    "/categories",
    "/blog",
    "/about",
    "/manufacturing",
    "/distributor-enquiry",
    "/contact",
    "/cart",
    "/checkout",
    "/wishlist",
    "/account",
    "/track-order",
    "/faq",
    "/privacy-policy",
    "/terms-and-conditions",
    "/shipping-delivery",
    "/returns-refunds",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const categoryRoutes = SEED_CATEGORIES.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const productRoutes = SEED_PRODUCTS.map((prod) => ({
    url: `${baseUrl}/product/${prod.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
