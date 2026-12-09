import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Factory, ShieldCheck } from "lucide-react";
import { SANWAY_BRAND } from "@/data/brand";
import {
  RevealUp,
  RevealLeft,
  RevealScale,
  ParallaxBox,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About SANWAY",
  description:
    "Learn about SANWAY (MRP Home Appliances Pvt. Ltd.), our 40+ years of appliance engineering heritage, Mission Statement, Core Values, and OEM capabilities in Sonipat, Haryana.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-[#E0F5EA]">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-[#D1FAE5] bg-gradient-to-br from-[#022C22] via-[#064E3B] to-[#047857] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#34D399]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#34D399]/30 bg-[#065F46] px-3.5 py-1.5 text-xs font-bold text-[#FDBA74] shadow-2xs">
              <Factory className="h-3.5 w-3.5 text-[#FDBA74]" />
              <span>{SANWAY_BRAND.legalName}</span>
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight text-[#ECFDF5] sm:text-5xl lg:text-6xl">
              Engineering Quality.{" "}
              <span className="text-[#6EE7B7]">Delivering Reliability.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A7F3D0] sm:text-lg">
              {SANWAY_BRAND.shortAbout}
            </p>
          </RevealUp>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 overflow-hidden">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <RevealLeft className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F97316]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              Mission Statement
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#064E3B] sm:text-4xl lg:text-5xl">
              India’s Trusted Home Appliance & OEM Manufacturing Partner
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5B6B64]">
              {SANWAY_BRAND.mission}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/manufacturing"
                className="inline-flex items-center gap-2 rounded-xl bg-[#047857] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#064E3B]"
              >
                <Factory className="h-4 w-4 text-[#FED7AA]" />
                <span>Explore Manufacturing</span>
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#EA580C]"
              >
                <span>Browse Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealLeft>

          <div className="grid grid-cols-2 gap-5 lg:col-span-6">
            <ParallaxBox offset={20}>
              <div className="overflow-hidden rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7] aspect-[4/5] shadow-md group">
                <img
                  src="/images/sanway/manufacturing/moulding.webp"
                  alt="SANWAY Injection Moulding"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </ParallaxBox>
            <ParallaxBox offset={-20} className="mt-8">
              <div className="overflow-hidden rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7] aspect-[4/5] shadow-md group">
                <img
                  src="/images/sanway/manufacturing/toolroom.webp"
                  alt="SANWAY Tool Room"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </ParallaxBox>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-[#D1FAE5] bg-[#F2FBF7] py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Guiding Principles
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#064E3B] sm:text-4xl lg:text-5xl">
                SANWAY Core Values
              </h2>
            </div>
          </RevealUp>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SANWAY_BRAND.coreValues.map((val, i) => (
              <StaggerItem key={val.title}>
                <div className="rounded-3xl border border-[#D1FAE5] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-md h-full flex flex-col justify-between">
                  <div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-xs font-bold text-[#EA580C]">
                      0{i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-[#064E3B]">
                      {val.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5B6B64]">
                      {val.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Why Partners & Households Choose SANWAY */}
      <section className="border-t border-[#D1FAE5] bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Competitive Advantage
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#064E3B] sm:text-4xl lg:text-5xl">
                Why Leading Brands & Homes Choose SANWAY
              </h2>
            </div>
          </RevealUp>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Customization Capabilities",
                desc: "Tailored colours, surface finishes, packaging, and OEM branding elements aligned with each partner’s market positioning.",
              },
              {
                title: "Cutting-Edge Technology",
                desc: "Continuous R&D and motor refinement so every mixer grinder delivers sustained torque and reliable everyday endurance.",
              },
              {
                title: "Uncompromising Quality",
                desc: "Multi-stage quality inspections across incoming raw materials, motor windings, assembly, and final load testing.",
              },
              {
                title: "Seamless Collaboration",
                desc: "Direct communication from initial concept and tooling design through production launch and after-sales continuity.",
              },
              {
                title: "Scalability and Flexibility",
                desc: "Agile production lines capable of fulfilling specialized pilot runs as well as high-volume national distribution.",
              },
              {
                title: "Vertical Integration",
                desc: "In-house motor manufacturing, plastic injection moulding, and tool room operations reduce lead times and protect IP.",
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="rounded-2xl border border-[#D1FAE5] bg-[#F2FBF7]/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#047857] hover:shadow-md h-full">
                  <div className="flex items-center gap-2.5 text-[#064E3B]">
                    <CheckCircle2 className="h-5 w-5 text-[#F97316] shrink-0" />
                    <h3 className="font-sans text-base font-bold">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#5B6B64]">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <RevealScale className="mt-14">
            <div className="relative overflow-hidden flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-[#047857] bg-gradient-to-r from-[#064E3B] via-[#047857] to-[#064E3B] p-8 sm:p-10 text-white shadow-2xl">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F97316]/20 border border-[#F97316]/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FED7AA]">
                  <ShieldCheck className="h-4 w-4 text-[#F97316]" />
                  <span>Ready to Partner?</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
                  Connect with our Sonipat Manufacturing & OEM Desk
                </h3>
                <p className="mt-2 text-xs text-[#D1FAE5]">
                  Speak directly with engineering and commercial heads for private-label mixer grinders and appliances.
                </p>
              </div>
              <Link
                href="/distributor-enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-7 py-4 text-sm font-bold text-white shadow-lg hover:bg-[#EA580C] transition-all hover:-translate-y-0.5"
              >
                <span>Submit OEM / Distributor Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealScale>
        </div>
      </section>
    </div>
  );
}
