import React from "react";
import type { Metadata } from "next";
import { PolicyLayout } from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for SANWAY e-commerce and OEM services.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <PolicyLayout
      eyebrow="Legal & Compliance"
      title="Terms & Conditions"
      updatedAt="2026"
      sections={[
        {
          heading: "1. Acceptance of Terms",
          body: "By accessing or placing an order or enquiry on the SANWAY website operated by MRP Home Appliances Private Limited (24/4/3, Nathupur Industrial Area, Sonipat, Haryana), you agree to abide by these terms and applicable Indian commercial laws.",
        },
        {
          heading: "2. Product Information & Specifications",
          body: "All product images represent authentic SANWAY models. Specifications, certifications (ISO, ISI, CE, RoHS), and pricing apply strictly per official model documentation and confirmed proforma invoices.",
        },
        {
          heading: "3. Orders, Proforma & Payments",
          body: "Where online retail pricing and live payment gateway credentials are active, orders are subject to stock confirmation. Where pricing is configured on quote, submitted checkout requests act as verified Proforma / Enquiry Orders until confirmed by our sales desk.",
        },
        {
          heading: "4. Jurisdiction",
          body: "All transactions, distributor agreements, and disputes are subject to the jurisdiction of competent courts in Sonipat / Haryana, India.",
        },
      ]}
    />
  );
}
