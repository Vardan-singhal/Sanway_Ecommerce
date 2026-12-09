"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const HERO_SLIDES = [
  {
    slug: "mixer-grinder",
    model: "SW-MG-01",
    category: "Mixer Grinders",
    badge: "Flagship 3-Jar",
    title: "Classic 3-Jar Mixer Grinder",
    caption:
      "Three food-grade stainless steel jars with ventilated motor housing and pulse control.",
    image: "/images/sanway/products/mixer-grinder.jpeg",
  },
  {
    slug: "crush-pro",
    model: "SW-CRUSH-PRO",
    category: "Mixer Grinders",
    badge: "Dual-Tone Series",
    title: "Crush Pro Series",
    caption:
      "Dual-tone architectural housing engineered for daily masala, batter, and chutney prep.",
    image: "/images/sanway/products/crush-pro.jpg",
  },
  {
    slug: "turbo-jet",
    model: "SW-TURBO-JET",
    category: "Juice Mixers",
    badge: "High Extraction",
    title: "Turbo Jet + Juicer Mixer",
    caption:
      "Maximum juice extraction paired with dedicated liquidising and stainless steel jars.",
    image: "/images/sanway/products/turbo-jet.jpg",
  },
  {
    slug: "hot-mix-kettle",
    model: "SW-HMK-01",
    category: "Electric Kettles",
    badge: "Rapid Boil SS",
    title: "Hot Mix Stainless Kettle",
    caption:
      "Brushed stainless steel construction with ergonomic cool-touch handle and fast boil.",
    image: "/images/sanway/products/hot-mix-kettle.jpg",
  },
];

const SLIDE_DURATION_MS = 5400;

export function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [activeIdx]);

  const current = HERO_SLIDES[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#10B981]/30 bg-gradient-to-br from-[#022C22] via-[#064E3B] to-[#047857]"
    >
      {/* Ambient Emerald + Tangerine Studio Glows on Clean White */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-[460px] w-[460px] rounded-full bg-[#10B981]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-16 h-[380px] w-[380px] rounded-full bg-[#34D399]/20 blur-3xl"
      />

      {/* Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 emerald-grid-bg opacity-70"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 88%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#34D399]/30 bg-[#065F46] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#ECFDF5] shadow-2xs">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F97316] text-white">
                <Sparkles className="h-3 w-3" />
              </span>
              <span>Engineered in India · 40+ Years of Appliance Craft</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#ECFDF5] sm:text-5xl lg:text-[3.65rem]">
              Powering Every Kitchen.{" "}
              <span className="bg-gradient-to-r from-[#6EE7B7] via-[#A7F3D0] to-[#FDBA74] bg-clip-text text-transparent">
                Elevating Every Moment.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A7F3D0] sm:text-lg">
              Discover thoughtfully engineered home appliances designed to bring performance, reliability and convenience into your everyday life.
            </p>

            {/* Key Authentic Highlights */}
            <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold text-[#ECFDF5]">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#34D399]/30 bg-[#065F46]/80 px-3 py-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#6EE7B7]" />
                100% Copper Motor*
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#34D399]/30 bg-[#065F46]/80 px-3 py-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#6EE7B7]" />
                Food-Grade SS Jars
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#34D399]/30 bg-[#064E3B] px-3 py-1.5 text-[#FDBA74]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#FDBA74]" />
                ISO 9002 & ISI Scope
              </span>
            </div>

            {/* CTAs: Emerald + Tangerine Harmony */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-semibold text-[#022C22] shadow-[0_12px_28px_-8px_rgba(4,120,87,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/category/mixer-grinder"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(249,115,22,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#EA580C]"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/distributor-enquiry"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#6EE7B7] underline decoration-[#F97316] decoration-2 underline-offset-4 hover:text-[#EA580C] transition-colors"
              >
                <Factory className="h-4 w-4 text-[#FDBA74]" />
                <span>OEM & Distributor Enquiry</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Product Composition Column with Scroll Parallax */}
          <motion.div
            style={{ y: stageY }}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl border border-[#D1FAE5] bg-white/95 p-5 shadow-[0_28px_70px_-20px_rgba(4,120,87,0.18)] sm:p-7">
              {/* Top Showcase Header */}
              <div className="flex items-center justify-between border-b border-[#F2FBF7] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#047857]">
                      {current.category}
                    </span>
                    <span className="rounded-full bg-[#065F46] border border-[#34D399]/30 px-2 py-0.5 text-[10px] font-bold text-[#EA580C]">
                      {current.badge}
                    </span>
                  </div>
                  <h2 className="mt-0.5 font-sans text-base font-bold text-[#111C18] sm:text-lg">
                    {current.title}
                  </h2>
                </div>
                <span className="rounded-lg border border-[#D1FAE5] bg-[#F2FBF7] px-3 py-1 text-xs font-bold text-[#064E3B]">
                  {current.model}
                </span>
              </div>

              {/* Clean Product Image Stage */}
              <div className="relative my-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-white via-white to-[#F2FBF7]/60 p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.slug}
                    initial={{ opacity: 0, scale: 0.95, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -12 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <Link
                      href={`/product/${current.slug}`}
                      className="flex h-full w-full items-center justify-center"
                    >
                      <img
                        src={current.image}
                        alt={`SANWAY ${current.title}`}
                        className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-col gap-4 border-t border-[#F2FBF7] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-[#5B6B64] sm:max-w-xs">
                  {current.caption}
                </p>
                <Link
                  href={`/product/${current.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#065F46] px-4 py-2 text-xs font-bold text-[#EA580C] border border-[#34D399]/30 transition-all hover:bg-[#F97316] hover:text-white"
                >
                  <span>Inspect Model</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Slide Thumbnails Switcher with Live Tangerine Timer Bar */}
              <div className="mt-4 grid grid-cols-4 gap-2.5">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={slide.slug}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`relative overflow-hidden flex items-center gap-2 rounded-xl border p-2 text-left transition-all cursor-pointer ${
                        isActive
                          ? "border-[#047857] bg-[#F2FBF7] shadow-2xs"
                          : "border-[#D1FAE5] bg-white hover:border-[#F97316]/60"
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="h-9 w-9 shrink-0 rounded-lg bg-white p-0.5 object-contain"
                      />
                      <div className="min-w-0 hidden sm:block">
                        <p className="truncate text-[11px] font-semibold text-[#111C18]">
                          {slide.title.split(" ")[0]}{" "}
                          {slide.title.split(" ")[1] || ""}
                        </p>
                        <p className="truncate text-[10px] font-medium text-[#047857]">
                          {slide.model}
                        </p>
                      </div>
                      {isActive && (
                        <motion.span
                          key={`progress-${activeIdx}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: SLIDE_DURATION_MS / 1000,
                            ease: "linear",
                          }}
                          className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-[#F97316]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
