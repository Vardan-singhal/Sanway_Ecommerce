"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, PackageSearch, Truck } from "lucide-react";
import type { OrderRecord } from "@/db/schema";
import { RevealUp, RevealScale } from "@/components/MotionPrimitives";

function TrackOrderInner() {
  const searchParams = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(
    searchParams.get("orderNumber") || ""
  );
  const [contact, setContact] = useState("");
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOrder(null);

    try {
      const res = await fetch(
        `/api/orders?orderNumber=${encodeURIComponent(
          orderNumber.trim()
        )}&contact=${encodeURIComponent(contact.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No matching order found.");
      } else {
        setOrder(data.order);
      }
    } catch {
      setError("Network error while looking up order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#E0F5EA]">
      <section className="border-b border-[#D1FAE5] bg-gradient-to-br from-[#022C22] via-[#064E3B] to-[#047857] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              Dispatch & Proforma Lookup
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#ECFDF5] sm:text-5xl">
              Track Your Order
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#A7F3D0]">
              Enter your SANWAY Order Reference (e.g., SW-2026-XXXXXX) along with the email or mobile number used at checkout.
            </p>
          </RevealUp>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <RevealUp>
          <form
            onSubmit={handleLookup}
            className="rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7]/70 p-6 sm:p-8 shadow-2xs"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#111C18]">
                  Order Reference Number *
                </label>
                <input
                  type="text"
                  required
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="SW-2026-XXXXXX"
                  className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm uppercase focus:border-[#047857] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111C18]">
                  Email or Mobile Number *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Email or phone used at checkout"
                  className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#EA580C] disabled:opacity-60 cursor-pointer"
            >
              <PackageSearch className="h-4 w-4" />
              <span>{loading ? "Checking..." : "Track Order"}</span>
            </button>

            {error && (
              <p className="mt-4 text-sm font-medium text-red-700">{error}</p>
            )}
          </form>
        </RevealUp>

        {order && (
          <RevealScale className="mt-8">
            <div className="rounded-3xl border border-[#D1FAE5] bg-white p-6 sm:p-8 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F2FBF7] pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                    Order Reference
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                    {order.orderNumber}
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl bg-[#FFF7ED] px-3.5 py-2 text-xs font-bold text-[#EA580C] border border-[#FED7AA]">
                  <Truck className="h-4 w-4 text-[#F97316]" />
                  <span>{order.orderStatus.replace(/_/g, " ")}</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#5B6B64]">Customer</p>
                  <p className="font-semibold text-[#111C18]">
                    {order.customerName}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#5B6B64]">Payment State</p>
                  <p className="font-semibold text-[#047857]">
                    {order.paymentStatus.replace(/_/g, " ")} (
                    {order.paymentMethod})
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-[#5B6B64]">Delivery Address</p>
                  <p className="font-medium text-[#111C18]">
                    {order.address}, {order.city}, {order.state} -{" "}
                    {order.pinCode}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#D1FAE5] pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#064E3B]">
                  Items in Order
                </p>
                <ul className="mt-3 space-y-2">
                  {order.items.map((item, idx) => (
                    <li
                      key={`${item.productSlug}-${idx}`}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="flex items-center gap-2 text-[#111C18]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#047857]" />
                        {item.name} ({item.modelCode}) × {item.quantity}
                      </span>
                      <span className="font-bold text-[#047857]">
                        {item.unitPriceInr !== null
                          ? `₹${(
                              item.unitPriceInr * item.quantity
                            ).toLocaleString("en-IN")}`
                          : "On Proforma"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealScale>
        )}
      </section>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-16">
          <div className="h-64 rounded-3xl skeleton-shimmer" />
        </div>
      }
    >
      <TrackOrderInner />
    </Suspense>
  );
}
