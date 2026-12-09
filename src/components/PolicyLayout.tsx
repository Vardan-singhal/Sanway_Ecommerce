import React from "react";
import Link from "next/link";
import { SANWAY_BRAND } from "@/data/brand";
import { RevealUp, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

export function PolicyLayout({
  eyebrow,
  title,
  updatedAt,
  sections,
}: {
  eyebrow: string;
  title: string;
  updatedAt: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <div className="bg-sanway-pearl">
      <section className="border-b border-sanway-border bg-gradient-to-br from-sanway-deep via-sanway-dark to-sanway-emerald py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
              {eyebrow}
            </span>
            <h1 className="mt-3 font-display text-4xl font-semibold text-sanway-pearl sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-2 text-xs text-sanway-pearl">
              {SANWAY_BRAND.legalName} · Effective {updatedAt}
            </p>
          </RevealUp>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <StaggerContainer className="space-y-6">
          {sections.map((sec) => (
            <StaggerItem key={sec.heading}>
              <article className="rounded-2xl border border-sanway-border bg-white p-7 sm:p-8 shadow-2xs hover:border-sanway-tangerine/60 transition-colors">
                <h2 className="font-display text-2xl font-semibold text-sanway-dark">
                  {sec.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-sanway-muted sm:text-base">
                  {sec.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <RevealUp className="mt-12 rounded-2xl border border-sanway-border bg-sanway-pearl p-6 text-sm text-sanway-muted">
          Questions regarding this policy? Contact{" "}
          <strong className="text-sanway-dark">{SANWAY_BRAND.legalName}</strong>{" "}
          at{" "}
          <a
            href={`mailto:${SANWAY_BRAND.contact.email}`}
            className="font-semibold text-sanway-emerald underline"
          >
            {SANWAY_BRAND.contact.email}
          </a>{" "}
          or{" "}
          <Link
            href="/contact"
            className="font-bold text-sanway-tangerine-hover underline"
          >
            Contact Us
          </Link>
          .
        </RevealUp>
      </section>
    </div>
  );
}
