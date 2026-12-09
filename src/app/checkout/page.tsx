"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Landmark,
  ShieldCheck,
  Smartphone,
  Truck,
  ArrowRight,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { OrderRecord } from "@/db/schema";
import {
  RevealUp,
  RevealLeft,
  RevealRight,
  RevealScale,
} from "@/components/MotionPrimitives";

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Bihar",
  "Chandigarh",
  "Delhi",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

export default function CheckoutPage() {
  const { cart, discountCode, clearCart, hydrated } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Haryana");
  const [pinCode, setPinCode] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<
    "UPI" | "CARD" | "NETBANKING" | "COD" | "ENQUIRY"
  >("ENQUIRY");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<{
    order: OrderRecord;
    notice: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.user) {
          setCustomerName((prev) => prev || data.user.name || "");
          setEmail((prev) => prev || data.user.email || "");
          setPhone((prev) => prev || data.user.phone || "");
          setAddress((prev) => prev || data.user.defaultAddress || "");
          setCity((prev) => prev || data.user.city || "");
          if (data.user.state) setState(data.user.state);
          setPinCode((prev) => prev || data.user.pinCode || "");
        }
      })
      .catch(() => {});
  }, []);

  const allPriced =
    cart.length > 0 &&
    cart.every((i) => (i.discountPriceInr ?? i.priceInr) !== null);

  const subtotal = cart.reduce((sum, item) => {
    const unit = item.discountPriceInr ?? item.priceInr;
    return unit !== null ? sum + unit * item.quantity : sum;
  }, 0);

  const shipping = allPriced ? (subtotal >= 2500 ? 0 : 149) : 0;
  const gstInr = allPriced ? Math.round(subtotal * 0.18) : null;
  const totalInr = allPriced ? subtotal + shipping : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          email,
          phone,
          address,
          city,
          state,
          pinCode,
          paymentMethod,
          discountCode,
          notes,
          items: cart.map((i) => ({
            productSlug: i.productSlug,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to place order request.");
      } else {
        setCompletedOrder({ order: data.order, notice: data.notice });
        clearCart();
      }
    } catch {
      setError("Network error while submitting checkout.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-12 w-60 rounded-lg skeleton-shimmer" />
        <div className="mt-8 h-96 rounded-2xl skeleton-shimmer" />
      </div>
    );
  }

  if (completedOrder) {
    const { order, notice } = completedOrder;
    return (
      <div className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <RevealScale>
            <div className="rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7] p-8 sm:p-10 shadow-lg">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#047857] text-white shadow-sm">
                <CheckCircle2 className="h-7 w-7 text-[#FED7AA]" />
              </div>
              <span className="mt-5 inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#F97316]">
                Order Reference Recorded
              </span>
              <h1 className="mt-2 font-display text-3xl font-semibold text-[#064E3B] sm:text-4xl">
                Reference #{order.orderNumber}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#111C18]">
                {notice}
              </p>

              <div className="mt-6 rounded-2xl border border-[#D1FAE5] bg-white p-5 text-sm">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <span className="text-xs text-[#5B6B64]">Customer</span>
                    <p className="font-semibold text-[#111C18]">
                      {order.customerName}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[#5B6B64]">Payment State</span>
                    <p className="font-semibold text-[#047857]">
                      {order.paymentStatus.replace(/_/g, " ")}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[#5B6B64]">
                      Delivery Address
                    </span>
                    <p className="font-medium text-[#111C18]">
                      {order.address}, {order.city}, {order.state} -{" "}
                      {order.pinCode}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[#5B6B64]">Order Status</span>
                    <p className="font-semibold text-[#EA580C]">
                      {order.orderStatus.replace(/_/g, " ")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/track-order?orderNumber=${encodeURIComponent(
                    order.orderNumber
                  )}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#EA580C]"
                >
                  <span>Track Order Status</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#047857] bg-white px-5 py-3 text-sm font-semibold text-[#047857] hover:bg-[#D1FAE5]/40"
                >
                  <span>Continue Shopping</span>
                </Link>
              </div>
            </div>
          </RevealScale>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#E0F5EA]">
      <section className="border-b border-[#D1FAE5] bg-gradient-to-br from-[#022C22] via-[#064E3B] to-[#047857] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              Secure Order & Proforma Checkout
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#ECFDF5] sm:text-5xl">
              Checkout
            </h1>
          </RevealUp>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          <RevealUp>
            <div className="rounded-3xl border border-dashed border-[#D1FAE5] bg-[#F2FBF7]/50 p-12 text-center">
              <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                No items in checkout
              </h2>
              <p className="mt-2 text-sm text-[#5B6B64]">
                Add at least one SANWAY appliance to your cart before proceeding to checkout.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white hover:bg-[#EA580C]"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealUp>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            {/* Left Form */}
            <RevealLeft className="space-y-8 lg:col-span-7">
              {error && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Delivery Details */}
              <div className="rounded-3xl border border-[#D1FAE5] bg-white p-6 sm:p-8 shadow-2xs">
                <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                  1. Customer & Delivery Details
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#111C18]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter recipient full name"
                      className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-3.5 py-2.5 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111C18]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-3.5 py-2.5 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111C18]">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-3.5 py-2.5 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#111C18]">
                      Delivery Street Address *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Plot No., Street, Landmark"
                      className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-3.5 py-2.5 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111C18]">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-3.5 py-2.5 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111C18]">
                      State *
                    </label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-3.5 py-2.5 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111C18]">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      required
                      pattern="[0-9]{6}"
                      title="Enter a valid 6-digit Indian PIN code"
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      placeholder="6-digit PIN"
                      className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-3.5 py-2.5 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111C18]">
                      Order Notes (Optional)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="GSTIN or delivery instructions"
                      className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-3.5 py-2.5 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Architecture */}
              <div className="rounded-3xl border border-[#D1FAE5] bg-white p-6 sm:p-8 shadow-2xs">
                <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                  2. Payment Method Architecture
                </h2>

                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] p-4 text-xs leading-relaxed text-[#9A3412]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  <span>
                    <strong>Gateway Integration Transparency:</strong> We never simulate a fake card or UPI transaction. Live payment gateway credentials (Razorpay / PayU) are not active in this sandbox, so submitting creates an official persisted Order / Proforma Request in PostgreSQL for manual confirmation or live gateway handoff once credentials are configured.
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      id: "UPI" as const,
                      label: "UPI (GPay, PhonePe, BHIM)",
                      desc: "Gateway-backed instant UPI intent",
                      icon: Smartphone,
                    },
                    {
                      id: "CARD" as const,
                      label: "Credit / Debit Cards",
                      desc: "Visa, Mastercard, RuPay via gateway",
                      icon: CreditCard,
                    },
                    {
                      id: "NETBANKING" as const,
                      label: "Net Banking",
                      desc: "All major Indian banks via gateway",
                      icon: Landmark,
                    },
                    {
                      id: "COD" as const,
                      label: "Cash on Delivery",
                      desc: "Subject to PIN code & order confirmation",
                      icon: Truck,
                    },
                    {
                      id: "ENQUIRY" as const,
                      label: "Proforma / Quote Request",
                      desc: "Ideal for unpriced SKUs & bulk OEM orders",
                      icon: CheckCircle2,
                    },
                  ].map((method) => {
                    const Icon = method.icon;
                    const active = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                          active
                            ? "border-[#047857] bg-[#F2FBF7] ring-1 ring-[#047857]"
                            : "border-[#D1FAE5] bg-white hover:border-[#F97316]/60"
                        }`}
                      >
                        <Icon
                          className={`mt-0.5 h-5 w-5 shrink-0 ${
                            active ? "text-[#F97316]" : "text-[#047857]"
                          }`}
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#111C18]">
                            {method.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5B6B64]">
                            {method.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </RevealLeft>

            {/* Right Summary */}
            <aside className="lg:col-span-5">
              <RevealRight className="sticky top-28 rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7] p-6 sm:p-7 shadow-xs">
                <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                  Order Summary
                </h2>

                <ul className="mt-5 divide-y divide-[#D1FAE5]">
                  {cart.map((item) => {
                    const unit = item.discountPriceInr ?? item.priceInr;
                    return (
                      <li
                        key={item.productSlug}
                        className="flex items-center gap-3 py-3"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-14 w-14 rounded-xl border border-[#D1FAE5] bg-white p-1 object-contain"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-sm font-semibold text-[#111C18]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#5B6B64]">
                            {item.modelCode} × {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-[#047857]">
                          {unit !== null
                            ? `₹${(unit * item.quantity).toLocaleString("en-IN")}`
                            : "On Quote"}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <dl className="mt-4 space-y-2.5 border-t border-[#D1FAE5] pt-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#5B6B64]">Subtotal</dt>
                    <dd className="font-semibold text-[#111C18]">
                      {allPriced
                        ? `₹${subtotal.toLocaleString("en-IN")}`
                        : "Confirmed on Proforma"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#5B6B64]">Shipping Charges</dt>
                    <dd className="font-semibold text-[#111C18]">
                      {allPriced
                        ? shipping === 0
                          ? "Free"
                          : `₹${shipping}`
                        : "Per PIN & Weight"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#5B6B64]">GST Breakdown (18%)</dt>
                    <dd className="font-semibold text-[#111C18]">
                      {gstInr !== null
                        ? `₹${gstInr.toLocaleString("en-IN")}`
                        : "Itemized on GST Invoice"}
                    </dd>
                  </div>
                  {discountCode && (
                    <div className="flex justify-between">
                      <dt className="text-[#EA580C]">Partner / Promo Code</dt>
                      <dd className="font-bold text-[#EA580C]">
                        {discountCode}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#D1FAE5] pt-3 text-base">
                    <dt className="font-bold text-[#064E3B]">Total</dt>
                    <dd className="font-bold text-[#047857]">
                      {totalInr !== null
                        ? `₹${totalInr.toLocaleString("en-IN")}`
                        : "Proforma Quote"}
                    </dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#EA580C] disabled:opacity-60 cursor-pointer"
                >
                  <span>
                    {submitting
                      ? "Recording Order..."
                      : "Submit Order / Proforma Request"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </RevealRight>
            </aside>
          </form>
        )}
      </section>
    </div>
  );
}
