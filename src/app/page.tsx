import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Cpu,
  Factory,
  Layers,
  ShieldAlert,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  getAllCategories,
  getAllProductsWithRatings,
  getRecentReviews,
  type ProductWithRating,
} from "@/lib/catalog";
import { SANWAY_BRAND } from "@/data/brand";
import { HeroSection } from "@/components/home/HeroSection";
import { ShopByCategorySection } from "@/components/home/ShopByCategorySection";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { FeaturedShowcaseClient } from "@/components/home/FeaturedShowcaseClient";
import { HomeReviewsSection } from "@/components/home/HomeReviewsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import styles from "./HomePage.module.css";
import {
  RevealUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

const FEATURE_ICONS = [Factory, Cpu, Layers, ShieldAlert, Sparkles, Award];

const GALLERY_PHOTOS = [
  { src: "/images/sanway/products/mixer-grinder.jpeg", alt: "SANWAY mixer grinder with stainless steel jars" },
  { src: "/images/sanway/manufacturing/toolroom.webp", alt: "Tooling equipment inside the SANWAY factory" },
  { src: "/images/sanway/products/hand-blender.jpg", alt: "SANWAY hand blender" },
  { src: "/images/sanway/manufacturing/moulding.webp", alt: "Moulding equipment at the SANWAY facility" },
];

function HomeProductSection({
  headingId,
  title,
  products,
}: {
  headingId: string;
  title: string;
  products: ProductWithRating[];
}) {
  return (
    <section aria-labelledby={headingId} className="border-t border-sanway-border bg-sanway-pearl py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <RevealUp>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id={headingId} className="font-display text-3xl font-semibold text-sanway-dark sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <Link href="/shop" className="inline-flex items-center gap-2 rounded-xl bg-sanway-tangerine px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-sanway-tangerine-hover">
              See all products
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </RevealUp>

        {products.length > 0 ? (
          <FeaturedShowcaseClient products={products} />
        ) : (
          <p className="mt-5 text-sm text-sanway-muted">Check back for appliance picks.</p>
        )}
      </div>
    </section>
  );
}

export default async function HomePage() {
  const [categories, products, recentReviews] = await Promise.all([
    getAllCategories(),
    getAllProductsWithRatings(),
    getRecentReviews(6),
  ]);

  const bestSellers = products.filter((product) => product.isBestseller);
  const categoryPicks = categories.flatMap((category) => {
    const pick = bestSellers.find((product) => product.categorySlug === category.slug);
    return pick ? [pick] : [];
  });
  const bestSellerPreview = [...categoryPicks, ...bestSellers.filter((product) => !categoryPicks.includes(product))].slice(0, 8);
  const newArrivals = [...products]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime() || b.id - a.id)
    .slice(0, 4);

  return (
    <div className={`${styles.page} bg-sanway-pearl`}>
      <HeroSection />

      <ShopByCategorySection categories={categories.map(({ slug, name, imageUrl }) => ({ slug, name, imageUrl }))} />

      <BestSellersSection products={bestSellerPreview} />

      <section aria-labelledby="home-promotion-heading" className="bg-sanway-dark py-12 text-sanway-pearl sm:py-16">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <div>
            <h2 id="home-promotion-heading" className="font-display text-3xl font-semibold sm:text-4xl">
              Find your next kitchen essential
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-sanway-pearl/85 sm:text-base">
              Compare models, features, and specifications in the SANWAY appliance catalogue.
            </p>
          </div>
          <a href={SANWAY_BRAND.contact.catalogueUrl} className="inline-flex items-center gap-3 rounded-xl bg-sanway-tangerine px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-sanway-tangerine-hover">
            View the catalogue
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>

      <HomeProductSection headingId="new-arrivals-heading" title="New Arrivals" products={newArrivals} />

      <section aria-labelledby="home-about-heading" className="border-y border-sanway-border bg-white py-12 sm:py-16">
        <RevealUp className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 id="home-about-heading" className="font-display text-3xl font-semibold text-sanway-dark sm:text-4xl">About SANWAY</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-sanway-muted sm:text-base">
            {SANWAY_BRAND.shortAbout}
          </p>
          <Link href="/about" className="mt-5 inline-flex items-center gap-3 border-b border-sanway-tangerine py-2 text-sm font-semibold text-sanway-emerald hover:text-sanway-tangerine-hover">
            Our story
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </RevealUp>
      </section>

      <section aria-labelledby="who-we-are-heading" className="relative overflow-hidden border-y border-sanway-border bg-sanway-pearl py-12 sm:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.5),transparent_65%)]" />
        <div className="relative mx-auto grid max-w-[1440px] items-stretch gap-9 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:px-10">
          <RevealUp className="min-w-0">
            <div className="relative pb-14 pr-8 sm:pb-20 sm:pr-16">
              <figure className="relative overflow-hidden border border-white/80 bg-sanway-pearl">
                <img
                  src="/images/sanway/manufacturing/moulding.webp"
                  alt="Inside the SANWAY manufacturing facility in Sonipat"
                  loading="lazy"
                  className="h-[320px] w-full object-cover sm:h-[370px]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-sanway-dark/80 via-transparent to-transparent" />
                <figcaption className="absolute bottom-6 left-6 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-sanway-tangerine-soft">
                  <span aria-hidden="true" className="h-px w-7 bg-sanway-tangerine-soft" />
                  The craft behind SANWAY
                </figcaption>
              </figure>
              <div className="absolute bottom-0 right-0 grid w-[44%] gap-2 border border-sanway-pearl bg-sanway-pearl p-2 shadow-[0_12px_30px_-15px_rgba(23,61,50,0.35)]">
                <img src="/images/sanway/manufacturing/motor.webp" alt="SANWAY in-house motor production" loading="lazy" className="h-[90px] w-full border border-white/80 object-cover sm:h-[110px]" />
                <img src="/images/sanway/manufacturing/toolroom.webp" alt="Precision tooling at the SANWAY factory" loading="lazy" className="h-[90px] w-full border border-white/80 object-cover sm:h-[110px]" />
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-3 divide-x divide-sanway-border/45 border border-sanway-border/35 bg-sanway-pearl/70 py-5 text-center sm:mt-6">
              {[
                { value: "40+", label: "Years of experience" },
                { value: "16", label: "Signature models" },
                { value: "5", label: "Appliance families" },
              ].map((stat) => (
                <div key={stat.label} className="px-2">
                  <dt className="text-[8px] font-medium uppercase tracking-[0.14em] text-sanway-muted sm:text-[9px]">{stat.label}</dt>
                  <dd className="mt-2 font-display text-3xl text-sanway-dark sm:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </RevealUp>

          <RevealUp delay={0.08} className="h-full">
            <div className="flex h-full flex-col border border-sanway-border/40 bg-sanway-pearl/65 p-6 sm:p-8 lg:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-sanway-emerald">
                  <span aria-hidden="true" className="h-px w-8 bg-sanway-emerald" />
                  {SANWAY_BRAND.legalName}
                </span>
                <Link href="/manufacturing" className="group inline-flex items-center gap-3 bg-sanway-dark px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-sanway-pearl transition-colors hover:bg-sanway-emerald focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sanway-dark">
                  Explore manufacturing
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </div>
              <h2 id="who-we-are-heading" className="mt-6 max-w-xl font-display text-3xl font-semibold leading-tight text-sanway-dark sm:text-4xl lg:text-5xl">
                Who We Are
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-sanway-muted sm:text-base">
                Our team in Sonipat, Haryana brings product design, motor winding, moulding, and tooling together under one roof. We use that expertise to build appliances for everyday Indian kitchens and develop custom products for OEM partners.
              </p>
              <div className="my-7 flex items-center gap-3 border-y border-sanway-border/45 py-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-sanway-muted">
                <span>Designed with care</span>
                <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-sanway-tangerine" />
                <span>Built to last</span>
              </div>
              <div className="mt-auto grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { Icon: Factory, title: "Made in-house", detail: "Motor winding, moulding and tooling under one roof." },
                  { Icon: Wrench, title: "Made for everyday", detail: "Practical appliances for the rhythm of Indian kitchens." },
                  { Icon: Award, title: "Made with care", detail: "Decades of engineering experience in every detail." },
                ].map(({ Icon, title, detail }) => (
                  <div key={title} className="border border-sanway-border/40 bg-sanway-pearl/70 p-4">
                    <span className="inline-flex h-9 w-9 items-center justify-center border border-sanway-border/60 text-sanway-emerald">
                      <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.4} />
                    </span>
                    <h3 className="mt-4 font-display text-[13px] font-semibold leading-snug text-sanway-dark">{title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-sanway-muted">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealUp>
        </div>
      </section>

      <section aria-labelledby="why-sanway-heading" className="border-t border-sanway-emerald/30 bg-sanway-dark py-16 sm:py-20">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine-soft">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
              Engineering standards
            </span>
            <h2 id="why-sanway-heading" className="mt-3 text-3xl font-semibold text-sanway-pearl sm:text-4xl lg:text-5xl">
              Why Choose SANWAY
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-sanway-pearl sm:text-base">
              Thoughtful design, in-house expertise and dependable performance for everyday Indian kitchens.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {SANWAY_BRAND.whyChoose.map((item, index) => {
              const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
              return (
                <article key={item.id} className="group flex h-full flex-col rounded-2xl border border-sanway-border bg-sanway-pearl p-6 transition-[border-color,box-shadow] duration-300 hover:border-sanway-tangerine hover:shadow-lg sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sanway-emerald text-white transition-colors group-hover:bg-sanway-tangerine">
                      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <span aria-hidden="true" className="text-xs font-semibold text-sanway-emerald/60">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-sanway-dark">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-sanway-muted">{item.description}</p>
                  <p className="mt-5 border-t border-sanway-border pt-4 text-xs leading-relaxed text-sanway-emerald">{item.scopeNote}</p>
                </article>
              );
            })}
          </div>
          <div className="mx-auto mt-12 max-w-7xl rounded-2xl bg-sanway-pearl px-4 py-10 sm:mt-16 sm:px-6 lg:px-8">
            <RevealUp>
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine">
                  <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
                  Compliance & Standards
                </span>
                <h3 className="mt-2 font-display text-3xl font-semibold text-sanway-dark sm:text-4xl">
                  Product Certifications & Quality Systems
                </h3>
                <p className="mx-auto mt-2 max-w-2xl text-xs text-sanway-muted sm:text-sm">
                  Displayed certifications apply strictly in accordance with SANWAY’s official certification documentation and applicable product scope.
                </p>
              </div>
            </RevealUp>

            <StaggerContainer className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              {SANWAY_BRAND.certifications.map((cert) => (
                <StaggerItem key={cert.code}>
                  <div className="flex h-full flex-col items-center rounded-2xl border border-sanway-border bg-sanway-pearl/50 p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-sanway-tangerine/60 hover:bg-white hover:shadow-md sm:p-7">
                    <div className="flex h-16 w-24 max-w-full items-center justify-center">
                      <img
                        src={cert.image}
                        alt={`${cert.code} Certification`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <h4 className="mt-5 text-sm font-bold text-sanway-dark">
                      {cert.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-sanway-muted">
                      {cert.scope}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <HomeReviewsSection
        initialReviews={recentReviews}
        productOptions={products.map((p) => ({ slug: p.slug, name: p.name }))}
      />

      <section aria-labelledby="instagram-gallery-heading" className="border-y border-sanway-border bg-sanway-pearl py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="instagram-gallery-heading" className="font-display text-3xl font-semibold text-sanway-dark sm:text-4xl">
              Instagram Gallery
            </h2>
            <a href={SANWAY_BRAND.contact.instagram} className="inline-flex items-center gap-3 border-b border-sanway-tangerine py-2 text-sm font-semibold text-sanway-emerald hover:text-sanway-tangerine-hover">
              @sanwayhomeappliances
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {GALLERY_PHOTOS.map((photo) => (
              <div key={photo.src} className="relative aspect-square overflow-hidden rounded-xl border border-sanway-border bg-white">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="clientele-heading" className="bg-sanway-pearl py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-sanway-border bg-white p-6 sm:p-10">
            <div>
              <h2 id="clientele-heading" className="font-display text-3xl font-semibold text-sanway-dark sm:text-4xl">Clientele</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sanway-muted sm:text-base">
                SANWAY serves households, appliance brands looking for OEM and private-label manufacturing, and distributors bringing SANWAY products to local markets.
              </p>
            </div>
            <Link href="/distributor-enquiry" className="inline-flex items-center gap-3 rounded-xl bg-sanway-emerald px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-sanway-dark">
              OEM &amp; distributor enquiries
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
