import React from "react";
import type { Metadata } from "next";
import { PolicyLayout } from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description: "Shipping and delivery guidelines for SANWAY appliances across India.",
  alternates: { canonical: "/shipping-delivery" },
};

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Fulfillment Policy"
      title="Shipping & Delivery"
      updatedAt="2026"
      sections={[
        {
          heading: "1. Dispatch Location",
          body: "All retail orders and wholesale consignments are inspected and dispatched from our manufacturing facility at 24/4/3, Nathupur Industrial Area, Sonipat, Haryana - 131029.",
        },
        {
          heading: "2. Delivery Timelines",
          body: "Confirmed retail appliance orders are typically dispatched within 2–3 working days. Delivery across India generally takes 4–8 business days depending on destination PIN code and courier coverage. Bulk OEM consignments follow agreed production schedules.",
        },
        {
          heading: "3. Shipping Charges",
          body: "For configured retail orders above ₹2,500, standard shipping is complimentary. Orders below ₹2,500 incur a flat ₹149 shipping fee unless otherwise specified on a proforma invoice.",
        },
        {
          heading: "4. Order Tracking",
          body: "Use your SANWAY Order Reference Number on our Track Order page to inspect current confirmation and dispatch status.",
        },
      ]}
    />
  );
}
