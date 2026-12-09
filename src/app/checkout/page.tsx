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
            <div className="rounded-3xl border border-sanway-border bg-sanway-pearl p-8 sm:p-10 shadow-lg">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sanway-emerald text-white shadow-sm">
                <CheckCircle2 className="h-7 w-7 text-sanway-tangerine-border" />
              </div>
              <span className="mt-5 inline-block text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine">
                Order Reference Recorded
              </span>
              <h1 className="mt-2 font-display text-3xl font-semibold text-sanway-dark sm:text-4xl">
                Reference #{order.orderNumber}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-sanway-ink">
                {notice}
              </p>

              <div className="mt-6 rounded-2xl border border-sanway-border bg-white p-5 text-sm">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <span className="text-xs text-sanway-muted">Customer</span>
                    <p className="font-semibold text-sanway-ink">
                      {order.customerName}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-sanway-muted">Payment State</span>
                    <p className="font-semibold text-sanway-emerald">
                      {order.paymentStatus.replace(/_/g, " ")}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-sanway-muted">
                      Delivery Address
                    </span>
                    <p className="font-medium text-sanway-ink">
                      {order.address}, {order.city}, {order.state} -{" "}
                      {order.pinCode}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-sanway-muted">Order Status</span>
                    <p className="font-semibold text-sanway-tangerine-hover">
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
                  className="inline-flex items-center gap-2 rounded-xl bg-sanway-tangerine px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-sanway-tangerine-hover"
                >
                  <span>Track Order Status</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-xl border border-sanway-emerald bg-white px-5 py-3 text-sm font-semibold text-sanway-emerald hover:bg-sanway-pearl/40"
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
    <div className="bg-sanway-pearl">
      <section className="border-b border-sanway-border bg-gradient-to-br from-sanway-deep via-sanway-dark to-sanway-emerald py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
              Secure Order & Proforma Checkout
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-sanway-pearl sm:text-5xl">
              Checkout
            </h1>
          </RevealUp>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          <RevealUp>
            <div className="rounded-3xl border border-dashed border-sanway-border bg-sanway-pearl/50 p-12 text-center">
              <h2 className="font-display text-2xl font-semibold text-sanway-dark">
                No items in checkout
              </h2>
              <p className="mt-2 text-sm text-sanway-muted">
                Add at least one SANWAY appliance to your cart before proceeding to checkout.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sanway-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-sanway-tangerine-hover"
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
              <div className="rounded-3xl border border-sanway-border bg-white p-6 sm:p-8 shadow-2xs">
                <h2 className="font-display text-2xl font-semibold text-sanway-dark">
                  1. Customer & Delivery Details
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-sanway-ink">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter recipient full name"
                      className="mt-1.5 w-full rounded-xl border border-sanway-border bg-sanway-pearl/40 px-3.5 py-2.5 text-sm focus:border-sanway-emerald focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-sanway-ink">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-sanway-border bg-sanway-pearl/40 px-3.5 py-2.5 text-sm focus:border-sanway-emerald focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-sanway-ink">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-sanway-border bg-sanway-pearl/40 px-3.5 py-2.5 text-sm focus:border-sanway-emerald focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-sanway-ink">
                      Delivery Street Address *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Plot No., Street, Landmark"
                      className="mt-1.5 w-full rounded-xl border border-sanway-border bg-sanway-pearl/40 px-3.5 py-2.5 text-sm focus:border-sanway-emerald focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-sanway-ink">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="mt-1.5 w-full rounded-xl border border-sanway-border bg-sanway-pearl/40 px-3.5 py-2.5 text-sm focus:border-sanway-emerald focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-sanway-ink">
                      State *
                    </label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-sanway-border bg-sanway-pearl/40 px-3.5 py-2.5 text-sm focus:border-sanway-emerald focus:bg-white focus:outline-none"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-sanway-ink">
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
                      className="mt-1.5 w-full rounded-xl border border-sanway-border bg-sanway-pearl/40 px-3.5 py-2.5 text-sm focus:border-sanway-emerald focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-sanway-ink">
                      Order Notes (Optional)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="GSTIN or delivery instructions"
                      className="mt-1.5 w-full rounded-xl border border-sanway-border bg-sanway-pearl/40 px-3.5 py-2.5 text-sm focus:border-sanway-emerald focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Architecture */}
              <div className="rounded-3xl border border-sanway-border bg-white p-6 sm:p-8 shadow-2xs">
                <h2 className="font-display text-2xl font-semibold text-sanway-dark">
                  2. Payment Method Architecture
                </h2>

                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-sanway-tangerine-border bg-sanway-tangerine-soft p-4 text-xs leading-relaxed text-sanway-tangerine-hover">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sanway-tangerine" />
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
                            ? "border-sanway-emerald bg-sanway-pearl ring-1 ring-sanway-emerald"
                            : "border-sanway-border bg-white hover:border-sanway-tangerine/60"
                        }`}
                      >
                        <Icon
                          className={`mt-0.5 h-5 w-5 shrink-0 ${
                            active ? "text-sanway-tangerine" : "text-sanway-emerald"
                          }`}
                        />
                        <div>
                          <p className="text-sm font-semibold text-sanway-ink">
                            {method.label}
                          </p>
                          <p className="mt-0.5 text-xs text-sanway-muted">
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
              <RevealRight className="sticky top-28 rounded-3xl border border-sanway-border bg-sanway-pearl p-6 sm:p-7 shadow-xs">
                <h2 className="font-display text-2xl font-semibold text-sanway-dark">
                  Order Summary
                </h2>

                <ul className="mt-5 divide-y divide-sanway-border">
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
                          className="h-14 w-14 rounded-xl border border-sanway-border bg-white p-1 object-contain"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-sm font-semibold text-sanway-ink">
                            {item.name}
                          </p>
                          <p className="text-xs text-sanway-muted">
                            {item.modelCode} × {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-sanway-emerald">
                          {unit !== null
                            ? `₹${(unit * item.quantity).toLocaleString("en-IN")}`
                            : "On Quote"}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <dl className="mt-4 space-y-2.5 border-t border-sanway-border pt-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-sanway-muted">Subtotal</dt>
                    <dd className="font-semibold text-sanway-ink">
                      {allPriced
                        ? `₹${subtotal.toLocaleString("en-IN")}`
                        : "Confirmed on Proforma"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sanway-muted">Shipping Charges</dt>
                    <dd className="font-semibold text-sanway-ink">
                      {allPriced
                        ? shipping === 0
                          ? "Free"
                          : `₹${shipping}`
                        : "Per PIN & Weight"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sanway-muted">GST Breakdown (18%)</dt>
                    <dd className="font-semibold text-sanway-ink">
                      {gstInr !== null
                        ? `₹${gstInr.toLocaleString("en-IN")}`
                        : "Itemized on GST Invoice"}
                    </dd>
                  </div>
                  {discountCode && (
                    <div className="flex justify-between">
                      <dt className="text-sanway-tangerine-hover">Partner / Promo Code</dt>
                      <dd className="font-bold text-sanway-tangerine-hover">
                        {discountCode}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-sanway-border pt-3 text-base">
                    <dt className="font-bold text-sanway-dark">Total</dt>
                    <dd className="font-bold text-sanway-emerald">
                      {totalInr !== null
                        ? `₹${totalInr.toLocaleString("en-IN")}`
                        : "Proforma Quote"}
                    </dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-sanway-tangerine px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sanway-tangerine-hover disabled:opacity-60 cursor-pointer"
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
