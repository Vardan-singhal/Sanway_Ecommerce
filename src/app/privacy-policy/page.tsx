import React from "react";
import type { Metadata } from "next";
import { PolicyLayout } from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for SANWAY (MRP Home Appliances Private Limited).",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Legal & Compliance"
      title="Privacy Policy"
      updatedAt="2026"
      sections={[
        {
          heading: "1. Information We Collect",
          body: "When you create a SANWAY account, submit a product review, place an order or proforma request, subscribe to our newsletter, or send an OEM/distributor enquiry, MRP Home Appliances Private Limited collects the contact details you provide—such as your name, email address, phone number, and delivery address.",
        },
        {
          heading: "2. How We Use Your Information",
          body: "We use your information strictly to process and fulfill appliance orders, prepare proforma/GST invoices, respond to distributor or OEM inquiries, provide after-sales support, and deliver requested product updates.",
        },
        {
          heading: "3. Data Protection & Third Parties",
          body: "SANWAY does not sell or rent customer personal data. Information is shared only with authorized logistics partners, tax compliance systems, or configured payment gateway providers solely as needed to complete your requested transaction.",
        },
        {
          heading: "4. Contact & Data Requests",
          body: "You may request access to, correction of, or deletion of your account details at any time by contacting mrpinternational2019@gmail.com or calling (+91)-8860-950905.",
        },
      ]}
    />
  );
}
