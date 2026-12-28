import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Factory,
  ShieldCheck,
} from "lucide-react";
import { SANWAY_BRAND } from "@/data/brand";
import {
  RevealUp,
  RevealLeft,
  RevealRight,
  ClipReveal,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Manufacturing & OEM Capabilities",
  description:
    "Explore SANWAY's vertically integrated manufacturing unit in Sonipat, Haryana: in-house motor manufacturing, injection moulding, tool room, and ISO 9002 quality systems.",
  alternates: { canonical: "/manufacturing" },
};

export default function ManufacturingPage() {
  return (
    <div className="bg-sanway-pearl">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-sanway-border bg-gradient-to-br from-sanway-deep via-sanway-dark to-sanway-emerald py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sanway-emerald-light/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="inline-flex items-center gap-2 rounded-full border border-sanway-emerald-light/30 bg-sanway-dark px-3.5 py-1.5 text-xs font-bold text-sanway-tangerine-soft shadow-2xs">
              <Factory className="h-3.5 w-3.5 text-sanway-tangerine-soft" />
              <span>Sonipat, Haryana Facility · 24/4/3 Nathupur</span>
            </div>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold text-sanway-pearl sm:text-5xl lg:text-6xl">
              Vertically Integrated Appliance Manufacturing & OEM Excellence
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sanway-pearl sm:text-lg">
              Every SANWAY appliance reflects complete in-house engineering control—from CAD product design and toolmaking to motor winding, ABS injection moulding, assembly, and ISO 9002 quality testing.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/distributor-enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-sanway-tangerine px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-sanway-tangerine-hover"
              >
                <span>Request OEM Partnership</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SANWAY_BRAND.contact.catalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-sanway-emerald bg-white px-6 py-3.5 text-sm font-semibold text-sanway-pearl hover:bg-sanway-pearl"
              >
                <span>Download Official E-Catalogue</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </RevealUp>
        </div>
      </section>

      {/* Manufacturing Pillars */}
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-18 sm:px-6 lg:px-8">
        {SANWAY_BRAND.manufacturingPillars.map((pillar, idx) => (
          <ClipReveal key={pillar.title} delay={0.05 * idx}>
            <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-sanway-border bg-white p-7 sm:p-12 lg:grid-cols-12 shadow-xs hover:border-sanway-emerald/60 hover:shadow-lg transition-all">
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-sanway-border bg-sanway-pearl group">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
              <div
                className={`lg:col-span-7 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-sanway-tangerine-soft border border-sanway-tangerine-border px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-sanway-tangerine-hover">
                    Capability 0{idx + 1}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-sanway-emerald" />
                  <span className="text-xs font-medium text-sanway-muted">
                    Sonipat Plant
                  </span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-semibold text-sanway-dark sm:text-4xl">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-sanway-muted sm:text-base">
                  {pillar.description}
                </p>
                <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {pillar.points.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-center gap-2.5 text-sm font-semibold text-sanway-ink"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sanway-emerald" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ClipReveal>
        ))}
      </section>

      <section id="catalogue" aria-labelledby="catalogue-heading" className="bg-sanway-dark py-12 text-sanway-pearl sm:py-16">
        <RevealUp className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <div>
            <h2 id="catalogue-heading" className="font-display text-3xl font-semibold sm:text-4xl">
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
        </RevealUp>
      </section>

      {/* Product Design & Quality Control */}
      <section className="border-t border-sanway-border bg-sanway-pearl py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <RevealLeft>
              <div className="rounded-3xl border border-sanway-border bg-white p-8 sm:p-10 h-full shadow-xs">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine">
                  Design & Development
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-sanway-dark sm:text-3xl">
                  In-House Product Design & Prototyping
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-sanway-muted sm:text-base">
                  Our industrial design team develops unique, updated silhouettes exclusive to our retail line and OEM buyers—translating ergonomic jar grips, tactile speed dials, and clean body proportions into production-ready moulds.
                </p>
              </div>
            </RevealLeft>

            <RevealRight>
              <div className="rounded-3xl border border-sanway-border bg-white p-8 sm:p-10 h-full shadow-xs">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine">
                  Quality Assurance
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-sanway-dark sm:text-3xl">
                  Implementing ISO 9002 Management Systems
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-sanway-muted sm:text-base">
                  Every batch undergoes electrical safety verification, insulation checks, motor load testing, and visual inspection before dispatch from Nathupur Industrial Area, Sonipat.
                </p>
              </div>
            </RevealRight>
          </div>

          {/* Certifications Row */}
          <RevealUp className="mt-12">
            <div className="rounded-3xl border border-sanway-border bg-white p-8 sm:p-10 shadow-xs">
              <div className="flex items-center gap-2.5 text-sanway-dark">
                <ShieldCheck className="h-6 w-6 text-sanway-tangerine" />
                <h2 className="font-display text-2xl font-semibold text-sanway-dark sm:text-3xl">
                  Certifications & Applicable Product Scope
                </h2>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {SANWAY_BRAND.certifications.map((cert) => (
                  <div
                    key={cert.code}
                    className="flex flex-col items-center rounded-2xl border border-sanway-border bg-sanway-pearl/50 p-6 text-center transition-all hover:bg-white hover:border-sanway-tangerine/60 hover:shadow-sm"
                  >
                    <img
                      src={cert.image}
                      alt={cert.code}
                      className="h-12 w-auto object-contain"
                    />
                    <p className="mt-3 text-xs font-bold text-sanway-dark">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-[11px] text-sanway-muted">
                      {cert.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealUp>
        </div>
      </section>
    </div>
  );
}
