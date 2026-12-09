"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { RevealUp, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

const FAQS = [
  {
    q: "Who manufactures SANWAY appliances?",
    a: "SANWAY appliances are engineered and manufactured by MRP Home Appliances Private Limited at our vertically integrated facility in Nathupur Industrial Area, Sonipat, Haryana, India.",
  },
  {
    q: "Do all SANWAY mixer grinders use 100% copper motors and overload protection?",
    a: "SANWAY manufactures 100% copper-wound motors and incorporates automatic overload cut-off switches on applicable models. Because we also manufacture custom OEM configurations, please check the specific model specification sheet or confirm during quote/order confirmation.",
  },
  {
    q: "How do I place a retail order or request OEM bulk pricing?",
    a: "For retail or proforma requests, add your desired SANWAY appliances to your shopping bag and complete Checkout to receive an official Order Reference. For bulk wholesale, private-label OEM manufacturing, or custom finishes, submit a request via our Distributor Enquiry page.",
  },
  {
    q: "Why are some product prices marked as 'Direct & OEM Pricing on Request'?",
    a: "To maintain complete transparency and avoid displaying unverified retail prices, models without pre-configured online MRP are handled via verified Proforma / Enquiry Confirmation from our Sonipat desk.",
  },
  {
    q: "Which certifications apply to SANWAY products?",
    a: "SANWAY operates under ISO 9002 management systems and holds ISI, CE, and RoHS certifications strictly in accordance with our official certification documentation and applicable product scope.",
  },
  {
    q: "How can I contact SANWAY customer support or spare parts?",
    a: "You can reach our team directly by phone at (+91)-8860-950905, email at mrpinternational2019@gmail.com, or through our Contact Us page.",
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-[#E0F5EA]">
      <section className="border-b border-[#D1FAE5] bg-gradient-to-br from-[#022C22] via-[#064E3B] to-[#047857] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              Help Center & Support
            </span>
            <h1 className="mt-3 font-display text-4xl font-semibold text-[#ECFDF5] sm:text-5xl lg:text-6xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 text-sm text-[#A7F3D0] sm:text-base">
              Answers regarding SANWAY appliances, OEM manufacturing, ordering, and compliance.
            </p>
          </RevealUp>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <StaggerContainer className="space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <StaggerItem key={item.q}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                    isOpen
                      ? "border-[#047857] shadow-sm"
                      : "border-[#D1FAE5] hover:border-[#F97316]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-sans text-base font-semibold text-[#064E3B] hover:bg-[#F2FBF7]/60 cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#F97316] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#F2FBF7] bg-[#F2FBF7]/40 px-6 py-5 text-sm leading-relaxed text-[#5B6B64]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <RevealUp className="mt-12 rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7] p-8 text-center shadow-2xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#F97316] border border-[#FED7AA] shadow-2xs">
            <HelpCircle className="h-6 w-6" />
          </div>
          <p className="mt-4 font-display text-2xl font-semibold text-[#064E3B]">
            Still have questions about a model or OEM build?
          </p>
          <p className="mt-1.5 text-xs text-[#5B6B64]">
            Our engineering and customer support representatives are available Monday to Saturday.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-[#047857] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#064E3B]"
            >
              Contact Support
            </Link>
            <Link
              href="/distributor-enquiry"
              className="rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#EA580C]"
            >
              Distributor & OEM Enquiry
            </Link>
          </div>
        </RevealUp>
      </section>
    </div>
  );
}
