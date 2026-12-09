import React from "react";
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
} from "@/lib/catalog";
import { SANWAY_BRAND } from "@/data/brand";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedShowcaseClient } from "@/components/home/FeaturedShowcaseClient";
import { HomeReviewsSection } from "@/components/home/HomeReviewsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import {
  RevealUp,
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

  const featuredCategories = categories.slice(0, 4);

  return (
    <div className="bg-sanway-pearl">
      {/* SECTION 1: PREMIUM HERO SECTION */}
      <HeroSection />

      {/* ARCHITECTURAL ENGINEERING MARQUEE */}
      <div className="overflow-hidden border-b border-sanway-border bg-sanway-dark py-3 text-white">
        <div className="animate-sanway-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.14em] text-sanway-pearl whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-sanway-tangerine" />
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 2: FEATURED COLLECTIONS */}
      <section aria-labelledby="featured-collections-heading" className="relative overflow-hidden border-y border-sanway-border bg-sanway-pearl py-16 sm:py-24">
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <RevealUp>
            <div className="flex flex-col justify-between gap-7 border-b border-sanway-border pb-9 sm:flex-row sm:items-end sm:pb-11">
              <div>
                <span className="inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.32em] text-sanway-muted">
                  THE SANWAY EDIT
                  <span className="h-px w-12 bg-sanway-tangerine" />
                </span>
                <h2 id="featured-collections-heading" className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-sanway-dark sm:text-4xl lg:text-5xl">
                  Featured <span className="text-sanway-tangerine">collections</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-sanway-muted">
                  Considered design. Everyday ease. Discover the essentials for a well-made kitchen.
                </p>
              </div>
              <Link
                href="/shop"
                className="group inline-flex w-fit shrink-0 items-center gap-5 border-b border-sanway-tangerine py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-sanway-dark transition-colors hover:border-sanway-dark hover:text-sanway-tangerine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sanway-tangerine"
              >
                Explore collections
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" />
              </Link>
            </div>
          </RevealUp>

          <div className="mt-9 grid auto-cols-[85%] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain pb-4 snap-x snap-mandatory sm:auto-cols-[46%] sm:gap-5 lg:grid-cols-4 lg:auto-cols-auto lg:gap-6">
            {featuredCategories.map((category, index) => (
              <RevealUp key={category.slug} delay={0.06 * index} className="h-full min-w-0 snap-start">
                <Link
                  href={`/category/${category.slug}`}
                  className="group relative isolate flex h-full min-h-[435px] flex-col overflow-hidden rounded-t-[3px] border border-sanway-border bg-sanway-pearl transition-[border-color,box-shadow] duration-500 hover:border-sanway-border hover:shadow-[0_12px_30px_-18px_rgba(36,49,41,0.2)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sanway-tangerine"
                >
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[310px] bg-radial from-sanway-pearl via-sanway-pearl to-sanway-pearl" />
                  <div className="relative z-10 flex items-center justify-between px-5 pt-5 xl:px-6">
                    <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-sanway-muted">
                      {["Prep & perfect", "Pour some freshness", "Blend beautifully", "Your daily ritual"][index]}
                    </span>
                    <span className="font-display text-sm text-sanway-tangerine">0{index + 1}</span>
                  </div>

                  <div className="relative flex h-[260px] shrink-0 items-center justify-center px-7 py-8 xl:h-[285px] xl:px-8">
                    <img
                      src={category.imageUrl}
                      alt={`SANWAY ${category.name}`}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="relative mt-auto flex flex-1 flex-col justify-start border-t border-sanway-border bg-sanway-pearl p-5 text-sanway-dark xl:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold leading-tight tracking-tight xl:text-2xl">
                        {category.name}
                      </h3>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sanway-border text-sanway-tangerine transition-colors duration-300 group-hover:border-sanway-dark group-hover:bg-sanway-dark group-hover:text-sanway-pearl">
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-sanway-muted">
                      {[
                        "Bring every recipe to life.",
                        "Fresh flavours. Every day.",
                        "Smooth blends, effortless control.",
                        "Make time for your perfect cup.",
                      ][index]}
                    </p>
                  </div>
                </Link>
              </RevealUp>
            ))}
          </div>
        </div>
      </section>

      {/* HOMEPAGE ABOUT SANWAY */}
      <section aria-labelledby="home-about-heading" className="relative overflow-hidden border-y border-sanway-border bg-sanway-pearl py-12 sm:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.5),transparent_65%)]" />
        <div className="relative mx-auto grid max-w-[1440px] items-stretch gap-9 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:px-10">
          <RevealUp className="min-w-0">
            <div className="relative pb-14 pr-8 sm:pb-20 sm:pr-16">
              {/* Temporary main photo; replace with the director portrait when supplied. */}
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
                  About Sanway
                </span>
                <Link href="/about" className="group inline-flex items-center gap-3 bg-sanway-dark px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-sanway-pearl transition-colors hover:bg-sanway-emerald focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sanway-dark">
                  Our story
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </div>
              <h2 id="home-about-heading" className="mt-6 max-w-xl font-display text-3xl font-semibold leading-tight text-sanway-dark sm:text-4xl lg:text-5xl">
                Thoughtfully made.<br />Trusted every day.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-sanway-muted sm:text-base">
                For over four decades, SANWAY has crafted dependable home and kitchen appliances in Sonipat, Haryana. Thoughtful design and in-house manufacturing bring lasting quality to everyday Indian homes.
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

      {/* SCROLL-TRIGGERED ANIMATED METRIC STRIP */}
      <section className="border-b border-sanway-border bg-sanway-pearl py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <StaggerItem className="flex flex-col items-center rounded-2xl border border-sanway-border bg-white p-5 text-center shadow-2xs">
              <span className="font-display text-3xl font-bold text-sanway-emerald sm:text-4xl">
                <AnimatedCounter value={40} suffix="+" />
              </span>
              <span className="mt-1 text-xs font-bold uppercase tracking-wider text-sanway-tangerine">
                Years Legacy
              </span>
              <span className="mt-0.5 text-[11px] text-sanway-muted">
                OEM & Retail Manufacturing
              </span>
            </StaggerItem>

            <StaggerItem className="flex flex-col items-center rounded-2xl border border-sanway-border bg-white p-5 text-center shadow-2xs">
              <span className="font-display text-3xl font-bold text-sanway-emerald sm:text-4xl">
                <AnimatedCounter value={100} suffix="%" />
              </span>
              <span className="mt-1 text-xs font-bold uppercase tracking-wider text-sanway-tangerine">
                In-House Motor
              </span>
              <span className="mt-0.5 text-[11px] text-sanway-muted">
                Winding & Balancing Plant
              </span>
            </StaggerItem>

            <StaggerItem className="flex flex-col items-center rounded-2xl border border-sanway-border bg-white p-5 text-center shadow-2xs">
              <span className="font-display text-3xl font-bold text-sanway-emerald sm:text-4xl">
                <AnimatedCounter value={16} />
              </span>
              <span className="mt-1 text-xs font-bold uppercase tracking-wider text-sanway-tangerine">
                Signature Models
              </span>
              <span className="mt-0.5 text-[11px] text-sanway-muted">
                Across 5 Appliance Families
              </span>
            </StaggerItem>

            <StaggerItem className="flex flex-col items-center rounded-2xl border border-sanway-border bg-white p-5 text-center shadow-2xs">
              <span className="font-display text-3xl font-bold text-sanway-emerald sm:text-4xl">
                ISO 9002
              </span>
              <span className="mt-1 text-xs font-bold uppercase tracking-wider text-sanway-tangerine">
                Quality Systems
              </span>
              <span className="mt-0.5 text-[11px] text-sanway-muted">
                ISI, CE & RoHS Scope
              </span>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE FEATURED PRODUCTS */}
      <section className="border-t border-sanway-border bg-sanway-pearl/70 py-20 sm:py-24">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine">
                  <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
                  Signature Models
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold text-sanway-dark sm:text-4xl lg:text-5xl">
                  Featured Appliances
                </h2>
                <p className="mt-2 max-w-xl text-sm text-sanway-muted">
                  Tested for daily Indian cooking loads: masalas, wet batters, purees, juice extraction, and rapid water heating.
                </p>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-sanway-tangerine px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sanway-tangerine-hover"
              >
                <span>See all products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealUp>

          <FeaturedShowcaseClient products={products} />
        </div>
      </section>

      {/* DESIGN APPROACH & BUSINESS ENQUIRIES */}
      <section aria-labelledby="design-partnership-heading" className="border-y border-sanway-border bg-sanway-pearl py-16 sm:py-20">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
              Ideas into everyday essentials
            </span>
            <h2 id="design-partnership-heading" className="mt-3 max-w-4xl font-display text-3xl font-semibold leading-tight text-sanway-dark sm:text-4xl lg:text-5xl">
              Designed with purpose.<br className="hidden sm:block" /> Built for partnership.
            </h2>
          </RevealUp>

          <div className="mt-9 grid gap-5 lg:grid-cols-2 lg:gap-6">
            <RevealUp className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sanway-border bg-sanway-pearl sm:flex-row">
                <div className="relative min-h-[220px] overflow-hidden bg-sanway-pearl sm:w-[40%] sm:shrink-0">
                  <img src="/images/sanway/manufacturing/toolroom.webp" alt="SANWAY precision tooling and product development" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <div aria-hidden="true" className="absolute inset-0 bg-sanway-dark/10" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <span className="text-xs font-semibold text-sanway-tangerine">01 / Thoughtful engineering</span>
                  <h3 className="mt-4 text-2xl font-semibold text-sanway-dark sm:text-3xl">Design approach</h3>
                  <p className="mt-4 text-sm leading-relaxed text-sanway-muted">
                    Every appliance starts with the way you cook. Practical controls, durable materials and precise engineering make everyday tasks feel effortless.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-sanway-border pt-4 text-xs font-semibold text-sanway-emerald">
                    <span>Design</span><span>Develop</span><span>Test</span>
                  </div>
                  <Link href="/manufacturing" className="group mt-auto inline-flex w-fit items-center gap-3 pt-7 text-sm font-semibold text-sanway-emerald transition-colors hover:text-sanway-tangerine-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sanway-emerald">
                    Explore our process
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </RevealUp>

            <RevealUp delay={0.08} className="h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-sanway-emerald bg-sanway-dark p-6 text-white sm:p-8 lg:p-10">
                <span className="text-xs font-semibold text-sanway-tangerine-soft">02 / Grow with SANWAY</span>
                <h3 className="mt-4 max-w-xl text-2xl font-semibold leading-tight sm:text-3xl">OEM & Distributor Enquiry</h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-sanway-pearl/85">
                  Bring your appliance range to life or introduce SANWAY to your market. Connect with our team to discuss your business requirements.
                </p>
                <div className="my-6 grid gap-5 border-y border-white/15 py-5 sm:grid-cols-2 sm:gap-6">
                  <div>
                    <Factory aria-hidden="true" className="h-5 w-5 text-sanway-tangerine-soft" strokeWidth={1.5} />
                    <h4 className="mt-3 text-sm font-semibold">OEM & private label</h4>
                    <p className="mt-2 text-xs leading-relaxed text-sanway-pearl/80">Custom branding, product development and in-house manufacturing.</p>
                  </div>
                  <div>
                    <Layers aria-hidden="true" className="h-5 w-5 text-sanway-tangerine-soft" strokeWidth={1.5} />
                    <h4 className="mt-3 text-sm font-semibold">Distribution partnerships</h4>
                    <p className="mt-2 text-xs leading-relaxed text-sanway-pearl/80">Explore wholesale supply and opportunities in your region.</p>
                  </div>
                </div>
                <Link href="/distributor-enquiry" className="group mt-auto inline-flex w-fit items-center gap-5 rounded-lg bg-sanway-tangerine px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sanway-tangerine-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sanway-tangerine-soft">
                  Make an enquiry
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </article>
            </RevealUp>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE SANWAY */}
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
        </div>
      </section>

      {/* JOURNALS */}
      <section aria-labelledby="journals-heading" className="border-y border-sanway-border bg-sanway-pearl py-16 sm:py-20">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-sanway-emerald">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
                The SANWAY edit
              </span>
              <h2 id="journals-heading" className="mt-3 text-3xl font-semibold text-sanway-dark sm:text-4xl lg:text-5xl">Journals</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-sanway-muted sm:text-base">
                Kitchen inspiration, everyday care and a closer look at the craft behind SANWAY.
              </p>
            </div>
            <Link href="/blog" className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-xl bg-sanway-emerald px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sanway-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sanway-emerald">
              Visit the journal
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3 lg:gap-6">
            {[
              {
                category: "Kitchen inspiration",
                title: "Everyday essentials, endless possibilities",
                description: "From fresh chutneys to a morning blend, discover inspiration for making more of the appliances in your kitchen.",
                image: "/images/sanway/products/mixer-grinder.jpeg",
                alt: "SANWAY mixer grinder with stainless steel jars",
                imageClass: "object-contain p-8",
              },
              {
                category: "Appliance care",
                title: "A little care goes a long way",
                description: "Simple habits make a difference: unplug before cleaning, keep motor bases dry and follow the care instructions for your appliance.",
                image: "/images/sanway/products/hand-blender.jpg",
                alt: "SANWAY hand blender",
                imageClass: "object-contain p-8",
              },
              {
                category: "Behind the craft",
                title: "Where thoughtful engineering takes shape",
                description: "A look inside our Sonipat facility, where in-house tooling, motor manufacturing and moulding bring SANWAY appliances to life.",
                image: "/images/sanway/manufacturing/toolroom.webp",
                alt: "SANWAY in-house tool room in Sonipat",
                imageClass: "object-cover",
              },
            ].map((journal, index) => (
              <article key={journal.category} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sanway-border bg-white">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-sanway-border bg-sanway-pearl">
                  <img src={journal.image} alt={journal.alt} loading="lazy" className={`h-full w-full transition-transform duration-700 motion-safe:group-hover:scale-[1.04] ${journal.imageClass}`} />
                  <span aria-hidden="true" className="absolute bottom-4 left-5 rounded-full bg-sanway-dark px-3 py-1 text-[10px] font-semibold tracking-wider text-white">0{index + 1}</span>
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-sanway-emerald">{journal.category}</p>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-sanway-dark lg:text-2xl">{journal.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-sanway-muted">{journal.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <HomeReviewsSection
        initialReviews={recentReviews}
        productOptions={products.map((p) => ({ slug: p.slug, name: p.name }))}
      />

      {/* SECTION 8: CERTIFICATIONS AND QUALITY */}
      <section className="border-t border-sanway-border bg-sanway-pearl py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine">
                <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
                Compliance & Standards
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-sanway-dark sm:text-4xl">
                Product Certifications & Quality Systems
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-xs text-sanway-muted sm:text-sm">
                Displayed certifications apply strictly in accordance with SANWAY’s official certification documentation and applicable product scope.
              </p>
            </div>
          </RevealUp>

          <StaggerContainer className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {SANWAY_BRAND.certifications.map((cert) => (
              <StaggerItem key={cert.code}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-sanway-border bg-sanway-pearl/50 p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-sanway-tangerine/60 hover:bg-white hover:shadow-md">
                  <div className="flex h-16 w-24 items-center justify-center">
                    <img
                      src={cert.image}
                      alt={`${cert.code} Certification`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <h3 className="mt-5 font-sans text-sm font-bold text-sanway-dark">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-sanway-muted">
                    {cert.scope}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 10: NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}
