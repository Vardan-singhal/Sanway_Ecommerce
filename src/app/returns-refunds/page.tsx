import React from "react";
import type { Metadata } from "next";
import { PolicyLayout } from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description: "Return, replacement, and refund policy for SANWAY home appliances.",
  alternates: { canonical: "/returns-refunds" },
};

export default function ReturnsPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Customer Assurance"
      title="Returns & Refunds Policy"
      updatedAt="2026"
      sections={[
        {
          heading: "1. Eligibility for Return or Replacement",
          body: "If a retail appliance arrives physically damaged in transit, missing accessories, or with a manufacturing defect, please notify SANWAY Support within 7 days of delivery with your Order Reference Number and unboxing photos.",
        },
        {
          heading: "2. Inspection & Resolution",
          body: "Approved cases are eligible for a replacement unit, spare component dispatch, or full refund depending on inspection results and stock availability. Returned products must include original packaging, jars, and accessories.",
        },
        {
          heading: "3. Refund Processing",
          body: "For prepaid orders captured through an active payment gateway, approved refunds are initiated back to the original payment method within 5–7 business days after inspection.",
        },
        {
          heading: "4. OEM & Wholesale Orders",
          body: "B2B, distributor, and custom-branded OEM runs are governed by the terms stated in the respective signed supply agreement or proforma invoice.",
        },
      ]}
    />
  );
}
