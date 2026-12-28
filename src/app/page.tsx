import {
  getAllCategories,
  getAllProductsWithRatings,
  getRecentReviews,
} from "@/lib/catalog";
import { HomeAboutSection, HomeAboutTransition, HomeBenefitsDivider } from "@/components/home/HomeAboutSection";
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
      <HomeAboutTransition />
      <ShopByCategorySection categories={categories.map(({ slug, name, imageUrl }) => ({ slug, name, imageUrl }))} />
      <div className={styles.categorySeam} aria-hidden="true">
        <svg viewBox="0 0 1000 165" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="sanway-category-mint" x2="0" y2="1">
              <stop stopColor="#0c603d" />
              <stop offset=".52" stopColor="#a8d9bd" />
              <stop offset="1" stopColor="#e4f4eb" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sanway-category-gold">
              <stop stopColor="#ff940a" />
              <stop offset=".48" stopColor="#efdc83" />
              <stop offset="1" stopColor="#ff950e" />
            </linearGradient>
          </defs>
          <path fill="url(#sanway-category-mint)" d="M0 38C160 1 287 77 447 66S687 64 809 32C891 10 943-9 1000 10V165H0Z" />
          <path fill="#8fb76e" d="M0 38C160 1 287 77 447 66S687 64 809 32C891 10 943-9 1000 10V32C943 15 890 33 809 48 688 75 581 67 447 78 287 87 160 9 0 130Z" />
          <path fill="#065438" d="M0 42C160 8 287 81 447 70S687 68 809 37C891 17 943 9 1000 27V44C940 27 890 40 809 52 687 75 580 68 447 78 285 87 173 13 0 131Z" />
          <path fill="none" stroke="#fff3d6" strokeWidth="3" d="M0 38C160 1 287 77 447 66S687 64 809 32C891 10 943-9 1000 10M0 132C173 13 285 87 447 78S687 75 809 52C890 40 940 27 1000 44" />
          <path fill="none" stroke="url(#sanway-category-gold)" strokeWidth="2.4" d="M0 40C160 3 287 79 447 68S687 66 809 34C891 12 943-7 1000 12M0 135C173 16 285 89 447 80S687 77 809 54C890 42 940 29 1000 46" />
        </svg>
      </div>
      <BestSellersSection products={sellerShowcase} />

      <WhyChooseSection />
      <div className={styles.arrivalsSeam} aria-hidden="true">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="sanway-arrivals-wave-green">
              <stop stopColor="#00513a" />
              <stop offset=".22" stopColor="#076746" />
              <stop offset=".55" stopColor="#b8e7cf" />
              <stop offset=".82" stopColor="#12694c" />
              <stop offset="1" stopColor="#00513a" />
            </linearGradient>
            <linearGradient id="sanway-arrivals-wave-orange">
              <stop stopColor="#bac477" />
              <stop offset=".17" stopColor="#ffa000" />
              <stop offset=".83" stopColor="#ff8500" />
              <stop offset="1" stopColor="#d6c769" />
            </linearGradient>
          </defs>
          <path
            fill="url(#sanway-arrivals-wave-green)"
            d="M0 19C53 54 132 30 201 34C327 37 399 69 520 61C638 56 738 27 833 33C905 37 956 46 1000 17V77C939 50 885 42 833 43C728 45 624 72 520 76C394 81 306 47 201 43C125 40 56 51 0 84Z"
          />
          <path fill="none" stroke="#f8fffa" strokeWidth="3" d="M0 19C53 54 132 30 201 34C327 37 399 69 520 61C638 56 738 27 833 33C905 37 956 46 1000 17M0 84C56 51 125 40 201 43C306 47 394 81 520 76C624 72 728 45 833 43C885 42 939 50 1000 77" />
          <path fill="none" stroke="url(#sanway-arrivals-wave-orange)" strokeWidth="3.2" d="M0 87C56 54 125 43 201 46C306 50 394 84 520 79C624 75 728 48 833 46C885 45 939 53 1000 80" />
        </svg>
      </div>
      <FeaturedShowcaseClient
        products={newArrivals}
        categoryNames={Object.fromEntries(categories.map(({ slug, name }) => [slug, name]))}
      />

      <div className={styles.certificationsSeam} aria-hidden="true">
        <svg viewBox="0 0 1000 160" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="sanway-certifications-wave-fill" x2=".85" y2="1">
              <stop stopColor="#075943" />
              <stop offset=".62" stopColor="#034b36" />
              <stop offset="1" stopColor="#248265" />
            </linearGradient>
            <linearGradient id="sanway-certifications-wave-layer" x2=".9" y2="1">
              <stop stopColor="#b1ddcd" />
              <stop offset=".62" stopColor="#4b9f83" />
              <stop offset="1" stopColor="#0d694d" />
            </linearGradient>
            <linearGradient id="sanway-certifications-wave-taper">
              <stop offset=".77" stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <mask id="sanway-certifications-wave-mask">
              <rect width="1000" height="160" fill="url(#sanway-certifications-wave-taper)" />
            </mask>
          </defs>
          <g mask="url(#sanway-certifications-wave-mask)">
            <path fill="#b9ded0" d="M0 9C252 10 330 62 511 65C683 73 817 54 1000 60C745 59 361 87 0 152Z" />
            <path fill="url(#sanway-certifications-wave-fill)" d="M0 17C251 20 332 71 511 69C696 70 817 54 1000 60C687 56 342 92 0 154Z" />
            <path fill="url(#sanway-certifications-wave-layer)" d="M0 17C251 20 332 71 511 69C696 70 817 54 1000 60C791 59 651 84 452 80C264 78 110 52 0 52Z" />
            <path fill="none" stroke="#f6fff9" strokeWidth="2.6" d="M0 17C251 20 332 71 511 69C696 70 817 54 1000 60M0 154C342 92 687 56 1000 60" />
            <path fill="none" stroke="#ff9408" strokeWidth="3.3" d="M0 157C342 94 687 57 1000 60" />
          </g>
        </svg>
      </div>
      <HomeCertificationsSection />
      <div className={styles.reviewsSeam} aria-hidden="true">
        <svg viewBox="0 0 1000 160" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="sanway-reviews-wave-green">
              <stop stopColor="#8ac6a7" />
              <stop offset=".55" stopColor="#087355" />
              <stop offset="1" stopColor="#034b37" />
            </linearGradient>
            <linearGradient id="sanway-reviews-wave-mint" x2=".7" y2="1">
              <stop stopColor="#cdece0" />
              <stop offset="1" stopColor="#94cdb8" />
            </linearGradient>
            <linearGradient id="sanway-reviews-wave-orange">
              <stop stopColor="#ffad23" stopOpacity="0" />
              <stop offset=".45" stopColor="#ff950b" />
              <stop offset="1" stopColor="#ff7e08" />
            </linearGradient>
            <linearGradient id="sanway-reviews-wave-taper">
              <stop stopColor="white" stopOpacity="0" />
              <stop offset=".2" stopColor="white" />
            </linearGradient>
            <mask id="sanway-reviews-wave-mask">
              <rect width="1000" height="160" fill="url(#sanway-reviews-wave-taper)" />
            </mask>
          </defs>
          <g mask="url(#sanway-reviews-wave-mask)">
            <path fill="url(#sanway-reviews-wave-green)" d="M0 67C216 67 335 53 517 39C761 22 912 17 1000 1V130C858 97 692 74 483 65C307 53 219 67 0 67Z" />
            <path fill="url(#sanway-reviews-wave-mint)" d="M0 67C219 67 307 53 483 65C692 74 858 97 1000 130V160C847 123 709 99 526 84C331 67 202 67 0 67Z" />
            <path fill="none" stroke="#f7fff9" strokeWidth="2" d="M0 67C219 67 307 53 483 65C692 74 858 97 1000 130M0 67C202 67 331 67 526 84C709 99 847 123 1000 160M0 67C216 67 335 53 517 39C761 22 912 17 1000 1" />
            <path fill="none" stroke="url(#sanway-reviews-wave-orange)" strokeWidth="4" d="M0 66C216 66 335 52 517 38C761 21 912 16 1000 1" />
          </g>
        </svg>
      </div>
      <HomeReviewsSection
        initialReviews={recentReviews}
        productOptions={products.map((p) => ({ slug: p.slug, name: p.name }))}
      />

      <ClienteleSection />
    </div>
  );
}
