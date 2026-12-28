import {
  getAllCategories,
  getAllProductsWithRatings,
  getRecentReviews,
} from "@/lib/catalog";
import { HomeAboutSection, HomeBenefitsDivider } from "@/components/home/HomeAboutSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ShopByCategorySection } from "@/components/home/ShopByCategorySection";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { FeaturedShowcaseClient } from "@/components/home/FeaturedShowcaseClient";
import { HomeCertificationsSection } from "@/components/home/HomeCertificationsSection";
import { HomeReviewsSection } from "@/components/home/HomeReviewsSection";
import { ClienteleSection } from "@/components/home/clientele/ClienteleSection";
import styles from "./HomePage.module.css";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, products, recentReviews] = await Promise.all([
    getAllCategories(),
    getAllProductsWithRatings(),
    getRecentReviews(6),
  ]);

  const bestSellers = products.filter((product) => product.isBestseller);
  const categoryPicks = ["mixer-grinder", "electric-kettle", "hand-blender", "juice-mixer", "immersion-rod"].flatMap((slug) => {
    const pick =
      bestSellers.find((product) => product.categorySlug === slug) ??
      products.find((product) => product.categorySlug === slug);
    return pick ? [pick] : [];
  });
  const sellerShowcase = [...new Set([...categoryPicks, ...bestSellers, ...products])];
  const newArrivals = [...products]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime() || b.id - a.id)
    .slice(0, 16);

  return (
    <div className={`${styles.page} bg-sanway-pearl`}>
      <HeroSection />
      <HomeBenefitsDivider />
      <HomeAboutSection />

      <ShopByCategorySection categories={categories.map(({ slug, name, imageUrl }) => ({ slug, name, imageUrl }))} />

      <BestSellersSection products={sellerShowcase} />

      <WhyChooseSection />

      <FeaturedShowcaseClient
        products={newArrivals}
        categoryNames={Object.fromEntries(categories.map(({ slug, name }) => [slug, name]))}
      />

      <HomeCertificationsSection />

      <HomeReviewsSection
        initialReviews={recentReviews}
        productOptions={products.map((p) => ({ slug: p.slug, name: p.name }))}
      />

      <ClienteleSection />
    </div>
  );
}
