import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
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
} from "@/lib/catalog";
import { SANWAY_BRAND } from "@/data/brand";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedShowcaseClient } from "@/components/home/FeaturedShowcaseClient";
import { HomeReviewsSection } from "@/components/home/HomeReviewsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ProductCard } from "@/components/ProductCard";
import {
  RevealUp,
  RevealLeft,
  RevealRight,
  ClipReveal,
  ParallaxBox,
  AnimatedCounter,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

const FEATURE_ICONS = [Factory, Cpu, Layers, ShieldAlert, Sparkles, Award];

const MARQUEE_ITEMS = [
  "In-House Copper Motor Winding",
  "Precision ABS Injection Moulding",
  "Dedicated In-House Tool Room",
  "ISO 9002 Management Systems",
  "Food-Grade Stainless Steel Jars",
  "Custom OEM & Private Label Solutions",
  "40+ Years of Engineering Excellence",
  "Made in Sonipat, Haryana",
];

export default async function HomePage() {
  const [categories, products, recentReviews] = await Promise.all([
    getAllCategories(),
    getAllProductsWithRatings(),
    getRecentReviews(6),
  ]);

  const bestsellerProducts = products.filter((p) => p.isBestseller).slice(0, 4);

  const primaryCat = categories[0]; // Mixer Grinders
  const secondaryCats = categories.slice(1, 5);

  return (
    <div className="bg-[#D1FAE5]">
      {/* SECTION 1: PREMIUM HERO SECTION */}
      <HeroSection />

      {/* ARCHITECTURAL ENGINEERING MARQUEE */}
      <div className="overflow-hidden border-b border-[#D1FAE5] bg-[#064E3B] py-3 text-white">
        <div className="animate-sanway-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.14em] text-[#D1FAE5] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F97316]" />
            </span>
          ))}
        </div>
      </div>

      {/* SCROLL-TRIGGERED ANIMATED METRIC STRIP */}
      <section className="border-b border-[#D1FAE5] bg-[#A7F3D0] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <StaggerItem className="flex flex-col items-center rounded-2xl border border-[#D1FAE5] bg-white p-5 text-center shadow-2xs">
              <span className="font-display text-3xl font-bold text-[#047857] sm:text-4xl">
                <AnimatedCounter value={40} suffix="+" />
              </span>
              <span className="mt-1 text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Years Legacy
              </span>
              <span className="mt-0.5 text-[11px] text-[#5B6B64]">
                OEM & Retail Manufacturing
              </span>
            </StaggerItem>

            <StaggerItem className="flex flex-col items-center rounded-2xl border border-[#D1FAE5] bg-white p-5 text-center shadow-2xs">
              <span className="font-display text-3xl font-bold text-[#047857] sm:text-4xl">
                <AnimatedCounter value={100} suffix="%" />
              </span>
              <span className="mt-1 text-xs font-bold uppercase tracking-wider text-[#F97316]">
                In-House Motor
              </span>
              <span className="mt-0.5 text-[11px] text-[#5B6B64]">
                Winding & Balancing Plant
              </span>
            </StaggerItem>

            <StaggerItem className="flex flex-col items-center rounded-2xl border border-[#D1FAE5] bg-white p-5 text-center shadow-2xs">
              <span className="font-display text-3xl font-bold text-[#047857] sm:text-4xl">
                <AnimatedCounter value={16} />
              </span>
              <span className="mt-1 text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Signature Models
              </span>
              <span className="mt-0.5 text-[11px] text-[#5B6B64]">
                Across 5 Appliance Families
              </span>
            </StaggerItem>

            <StaggerItem className="flex flex-col items-center rounded-2xl border border-[#D1FAE5] bg-white p-5 text-center shadow-2xs">
              <span className="font-display text-3xl font-bold text-[#047857] sm:text-4xl">
                ISO 9002
              </span>
              <span className="mt-1 text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Quality Systems
              </span>
              <span className="mt-0.5 text-[11px] text-[#5B6B64]">
                ISI, CE & RoHS Scope
              </span>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 2: SHOP BY CATEGORY (Asymmetric Editorial Bento Layout) */}
      <section className="py-20 sm:py-26 bg-[#D1FAE5] relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F97316]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  Curated Collections
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#064E3B] sm:text-4xl lg:text-5xl">
                  Shop by Appliance Category
                </h2>
                <p className="mt-2 text-sm text-[#5B6B64] max-w-xl">
                  Architectural precision and endurance engineering across all SANWAY product families.
                </p>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#047857] hover:text-[#F97316] transition-colors group"
              >
                <span>View Complete Catalog</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </RevealUp>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Lead Asymmetric Card: Mixer Grinders */}
            {primaryCat && (
              <RevealLeft className="lg:col-span-5 h-full">
                <Link
                  href={`/category/${primaryCat.slug}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#D1FAE5] bg-gradient-to-b from-[#F2FBF7] via-white to-[#FFF7ED]/40 p-7 sm:p-9 transition-all duration-500 hover:border-[#047857] hover:shadow-[0_24px_54px_-16px_rgba(4,120,87,0.18)]"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#EA580C] border border-[#FED7AA]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                      Flagship Line
                    </span>
                    <h3 className="mt-5 font-display text-3xl font-semibold text-[#064E3B] sm:text-4xl">
                      {primaryCat.name}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5B6B64]">
                      {primaryCat.description}
                    </p>
                  </div>

                  <div className="my-8 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-white p-6 border border-[#D1FAE5] shadow-xs group-hover:shadow-md transition-shadow">
                    <img
                      src={primaryCat.imageUrl}
                      alt={`SANWAY ${primaryCat.name}`}
                      className="max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                    />
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#047857] group-hover:text-[#F97316] transition-colors">
                    <span>Explore Collection</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F97316] text-white transition-transform group-hover:translate-x-1">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </Link>
              </RevealLeft>
            )}

            {/* Asymmetric 2x2 Grid for remaining 4 categories */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {secondaryCats.map((cat, idx) => (
                <RevealRight key={cat.slug} delay={0.07 * (idx + 1)}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#D1FAE5] bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#F97316]/60 hover:bg-[#F2FBF7]/40 hover:shadow-[0_20px_42px_-14px_rgba(4,120,87,0.14)]"
                  >
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#064E3B] group-hover:text-[#047857]">
                        {cat.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5B6B64] line-clamp-2">
                        {cat.description}
                      </p>
                    </div>

                    <div className="my-5 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-[#F2FBF7]/60 p-4 border border-[#F2FBF7] group-hover:bg-white transition-colors">
                      <img
                        src={cat.imageUrl}
                        alt={`SANWAY ${cat.name}`}
                        className="max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                      />
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#047857] group-hover:text-[#EA580C] transition-colors">
                      <span>Explore Collection</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#F97316] transition-transform group-hover:translate-x-1.5" />
                    </span>
                  </Link>
                </RevealRight>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE FEATURED PRODUCTS */}
      <section className="border-t border-[#D1FAE5] bg-[#A7F3D0]/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F97316]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  Signature Models
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#064E3B] sm:text-4xl lg:text-5xl">
                  Featured Appliances
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#5B6B64]">
                  Tested for daily Indian cooking loads: masalas, wet batters, purees, juice extraction, and rapid water heating.
                </p>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#EA580C]"
              >
                <span>Shop All 16 Models</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealUp>

          <FeaturedShowcaseClient products={products} />
        </div>
      </section>

      {/* SECTION 4: BRAND STORY WITH SCROLL PARALLAX */}
      <section className="border-t border-[#34D399]/25 bg-[#065F46] py-20 sm:py-28 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="grid grid-cols-2 gap-5">
                  <ParallaxBox offset={22}>
                    <div className="overflow-hidden rounded-3xl border border-[#34D399]/25 bg-[#064E3B] aspect-[4/5] shadow-md group">
                      <img
                        src="/images/sanway/manufacturing/moulding.webp"
                        alt="SANWAY precision in-house plastic injection moulding facility"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </ParallaxBox>
                  <ParallaxBox offset={-22} className="mt-10">
                    <div className="overflow-hidden rounded-3xl border border-[#34D399]/25 bg-[#064E3B] aspect-[4/5] shadow-md group">
                      <img
                        src="/images/sanway/manufacturing/motor.webp"
                        alt="SANWAY in-house copper motor manufacturing unit"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </ParallaxBox>
                </div>

                {/* Floating Tangerine + Emerald Location Pill */}
                <div className="absolute -bottom-5 left-6 rounded-2xl border border-[#34D399]/30 bg-[#065F46]/95 px-5 py-3.5 shadow-xl backdrop-blur-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
                    <p className="text-xs font-bold text-[#ECFDF5]">
                      Sonipat, Haryana
                    </p>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#A7F3D0]">
                    Nathupur Vertically Integrated Plant
                  </p>
                </div>
              </div>
            </div>

            <RevealRight delay={0.1} className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Our Heritage & Mission
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#ECFDF5] sm:text-4xl lg:text-[2.95rem]">
                Engineering Quality.{" "}
                <span className="text-[#6EE7B7]">Delivering Reliability.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A7F3D0]">
                {SANWAY_BRAND.shortAbout}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#A7F3D0]">
                {SANWAY_BRAND.mission}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#34D399]/25 py-6">
                <div>
                  <p className="font-display text-4xl font-bold text-[#6EE7B7]">
                    40+ Yrs
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#A7F3D0]">
                    Manufacturing & Engineering Legacy
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl font-bold text-[#FDBA74]">
                    100%
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#A7F3D0]">
                    In-House Vertical Integration
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#047857] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#064E3B]"
                >
                  <span>Discover SANWAY</span>
                  <ArrowRight className="h-4 w-4 text-[#FED7AA]" />
                </Link>
                <Link
                  href="/manufacturing"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#34D399]/30 bg-[#064E3B] px-6 py-3.5 text-sm font-bold text-[#FDBA74] transition-colors hover:bg-[#F97316] hover:text-white"
                >
                  <span>Explore Manufacturing</span>
                </Link>
              </div>
            </RevealRight>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE SANWAY */}
      <section className="border-t border-[#34D399]/25 bg-[#064E3B] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Engineering Standards
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#ECFDF5] sm:text-4xl lg:text-5xl">
                Why Choose SANWAY
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7F3D0] sm:text-base">
                Every design decision balances real kitchen ergonomics, electrical safety, and vertically integrated production discipline.
              </p>
            </div>
          </RevealUp>

          <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SANWAY_BRAND.whyChoose.map((item, index) => {
              const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
              return (
                <StaggerItem key={item.id}>
                  <div className="group flex h-full flex-col rounded-3xl border border-[#34D399]/25 bg-[#065F46] p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-[#F97316]/60 hover:shadow-[0_20px_44px_-14px_rgba(4,120,87,0.14)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#064E3B] text-[#6EE7B7] border border-[#34D399]/25 transition-all duration-300 group-hover:bg-[#F97316] group-hover:border-[#F97316] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-sans text-lg font-bold text-[#ECFDF5] group-hover:text-[#6EE7B7] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A7F3D0]">
                      {item.description}
                    </p>
                    <p className="mt-5 border-t border-[#F2FBF7] pt-3 text-[11px] font-semibold text-[#FDBA74]">
                      {item.scopeNote}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 6: BESTSELLERS / POPULAR PRODUCTS */}
      <section className="border-t border-[#34D399]/25 bg-[#064E3B] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  Most Requested Models
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#ECFDF5] sm:text-4xl lg:text-5xl">
                  Popular Appliances
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-xl border border-[#047857] bg-[#064E3B] px-6 py-3 text-sm font-semibold text-[#6EE7B7] transition-all hover:bg-[#047857] hover:text-white"
              >
                <span>View All Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealUp>

          <StaggerContainer className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {bestsellerProducts.map((product) => (
              <StaggerItem key={product.slug}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 7: MANUFACTURING EXCELLENCE (ClipReveal Showcases) */}
      <section className="border-t border-[#D1FAE5] bg-[#A7F3D0]/70 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F97316]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  OEM & Vertical Integration
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#064E3B] sm:text-4xl lg:text-5xl">
                  Manufacturing Excellence Under One Roof
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5B6B64] sm:text-base">
                  Beyond our retail appliance range, SANWAY (MRP Home Appliances Pvt. Ltd.) is an established OEM partner—controlling motor manufacturing, injection moulding, tooling, and quality validation in-house.
                </p>
              </div>
              <Link
                href="/distributor-enquiry"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#EA580C]"
              >
                <Wrench className="h-4 w-4" />
                <span>Partner for OEM / Distribution</span>
              </Link>
            </div>
          </RevealUp>

          <div className="mt-14 space-y-10">
            {SANWAY_BRAND.manufacturingPillars.map((pillar, idx) => (
              <ClipReveal key={pillar.title} delay={0.05 * idx}>
                <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-[#D1FAE5] bg-white p-7 sm:p-10 lg:grid-cols-12 shadow-xs hover:border-[#047857]/60 hover:shadow-lg transition-all">
                  <div
                    className={`lg:col-span-5 ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#D1FAE5] bg-[#F2FBF7]">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.05]"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      idx % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={pillar.icon}
                        alt=""
                        className="h-10 w-10 rounded-xl border border-[#D1FAE5] bg-[#F2FBF7] p-1.5 object-contain"
                      />
                      <span className="rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#EA580C]">
                        0{idx + 1} · Vertical Capability
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5B6B64] sm:text-base">
                      {pillar.description}
                    </p>
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {pillar.points.map((pt) => (
                        <div
                          key={pt}
                          className="flex items-center gap-2.5 text-xs font-semibold text-[#111C18] sm:text-sm"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857]" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ClipReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CERTIFICATIONS AND QUALITY */}
      <section className="border-t border-[#D1FAE5] bg-[#D1FAE5] py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Compliance & Standards
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#064E3B] sm:text-4xl">
                Product Certifications & Quality Systems
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-xs text-[#5B6B64] sm:text-sm">
                Displayed certifications apply strictly in accordance with SANWAY’s official certification documentation and applicable product scope.
              </p>
            </div>
          </RevealUp>

          <StaggerContainer className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {SANWAY_BRAND.certifications.map((cert) => (
              <StaggerItem key={cert.code}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-[#D1FAE5] bg-[#F2FBF7]/50 p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:bg-white hover:shadow-md">
                  <div className="flex h-16 w-24 items-center justify-center">
                    <img
                      src={cert.image}
                      alt={`${cert.code} Certification`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <h3 className="mt-5 font-sans text-sm font-bold text-[#064E3B]">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5B6B64]">
                    {cert.scope}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 9: CUSTOMER REVIEWS */}
      <HomeReviewsSection
        initialReviews={recentReviews}
        productOptions={products.map((p) => ({ slug: p.slug, name: p.name }))}
      />

      {/* SECTION 10: NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}
