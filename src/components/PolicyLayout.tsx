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
    <div className="bg-[#E0F5EA]">
      <section className="border-b border-[#D1FAE5] bg-gradient-to-br from-[#022C22] via-[#064E3B] to-[#047857] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              {eyebrow}
            </span>
            <h1 className="mt-3 font-display text-4xl font-semibold text-[#ECFDF5] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-2 text-xs text-[#A7F3D0]">
              {SANWAY_BRAND.legalName} · Effective {updatedAt}
            </p>
          </RevealUp>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <StaggerContainer className="space-y-6">
          {sections.map((sec) => (
            <StaggerItem key={sec.heading}>
              <article className="rounded-2xl border border-[#D1FAE5] bg-white p-7 sm:p-8 shadow-2xs hover:border-[#F97316]/60 transition-colors">
                <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                  {sec.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5B6B64] sm:text-base">
                  {sec.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <RevealUp className="mt-12 rounded-2xl border border-[#D1FAE5] bg-[#F2FBF7] p-6 text-sm text-[#5B6B64]">
          Questions regarding this policy? Contact{" "}
          <strong className="text-[#064E3B]">{SANWAY_BRAND.legalName}</strong>{" "}
          at{" "}
          <a
            href={`mailto:${SANWAY_BRAND.contact.email}`}
            className="font-semibold text-[#047857] underline"
          >
            {SANWAY_BRAND.contact.email}
          </a>{" "}
          or{" "}
          <Link
            href="/contact"
            className="font-bold text-[#EA580C] underline"
          >
            Contact Us
          </Link>
          .
        </RevealUp>
      </section>
    </div>
  );
}
