"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  RevealUp,
  RevealRight,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

export default function CartPage() {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    discountCode,
    setDiscountCode,
    hydrated,
  } = useStore();
  const [promoInput, setPromoInput] = useState(discountCode);
  const [promoNotice, setPromoNotice] = useState<string | null>(null);

  const allPriced =
    cart.length > 0 &&
    cart.every((item) => (item.discountPriceInr ?? item.priceInr) !== null);

  const subtotal = cart.reduce((sum, item) => {
    const unit = item.discountPriceInr ?? item.priceInr;
    return unit !== null ? sum + unit * item.quantity : sum;
  }, 0);

  const shipping = allPriced ? (subtotal >= 2500 ? 0 : 149) : 0;
  const gstEstimate = allPriced ? Math.round(subtotal * 0.18) : null;
  const total = allPriced ? subtotal + shipping : null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    setDiscountCode(cleaned);
    if (!cleaned) {
      setPromoNotice(null);
    } else {
      setPromoNotice(
        `Promo code "${cleaned}" attached to your order summary for verification at checkout.`
      );
    }
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-10 w-56 rounded-lg skeleton-shimmer" />
        <div className="mt-8 h-64 rounded-2xl skeleton-shimmer" />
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
              SANWAY Storefront Bag
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#ECFDF5] sm:text-5xl">
              Shopping Cart
            </h1>
          </RevealUp>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          <RevealUp>
            <div className="rounded-3xl border border-dashed border-[#D1FAE5] bg-[#F2FBF7]/50 p-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D1FAE5] bg-white text-[#047857]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-[#064E3B]">
                Your shopping cart is empty
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5B6B64]">
                Browse our Mixer Grinders, Juice Mixers, Hand Blenders, Electric Kettles, and Immersion Rods to add appliances to your bag.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#EA580C]"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealUp>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Cart Items */}
            <div className="space-y-4 lg:col-span-8">
              <StaggerContainer className="space-y-4">
                {cart.map((item) => {
                  const unit = item.discountPriceInr ?? item.priceInr;
                  return (
                    <StaggerItem key={item.productSlug}>
                      <div className="flex flex-col gap-4 rounded-2xl border border-[#D1FAE5] bg-white p-5 transition-all hover:border-[#047857]/60 hover:shadow-sm sm:flex-row sm:items-center">
                        <Link
                          href={`/product/${item.productSlug}`}
                          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-[#F2FBF7] bg-[#F2FBF7] p-2"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/product/${item.productSlug}`}
                            className="font-sans text-base font-semibold text-[#111C18] hover:text-[#047857]"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-[#5B6B64]">
                            Model:{" "}
                            <span className="font-semibold text-[#047857]">
                              {item.modelCode}
                            </span>
                          </p>
                          <p className="mt-2 text-sm font-semibold text-[#EA580C]">
                            {unit !== null
                              ? `₹${unit.toLocaleString("en-IN")} each`
                              : "Direct & OEM Pricing on Quote"}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <div className="flex items-center rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQty(item.productSlug, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="p-2 text-[#047857] hover:bg-[#D1FAE5] rounded-l-xl cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-10 text-center text-sm font-bold text-[#111C18]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQty(item.productSlug, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="p-2 text-[#047857] hover:bg-[#D1FAE5] rounded-r-xl cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="w-28 text-right">
                            <p className="text-sm font-bold text-[#064E3B]">
                              {unit !== null
                                ? `₹${(unit * item.quantity).toLocaleString("en-IN")}`
                                : "On Request"}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productSlug)}
                            aria-label={`Remove ${item.name}`}
                            className="rounded-xl border border-[#D1FAE5] p-2 text-[#5B6B64] hover:border-red-300 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>

              <div className="pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#047857] hover:text-[#F97316]"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </div>

            {/* Summary Column */}
            <aside className="lg:col-span-4">
              <RevealRight>
                <div className="rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7] p-6 sm:p-7 shadow-xs">
                  <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                    Order Summary
                  </h2>

                  {/* Discount Code */}
                  <form onSubmit={handleApplyPromo} className="mt-5">
                    <label className="block text-xs font-semibold text-[#111C18]">
                      Discount / Partner Code
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#F97316]" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Enter code"
                          className="w-full rounded-xl border border-[#D1FAE5] bg-white py-2.5 pl-9 pr-3 text-sm focus:border-[#047857] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="rounded-xl border border-[#047857] bg-white px-4 py-2 text-xs font-bold text-[#047857] hover:bg-[#047857] hover:text-white transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoNotice && (
                      <p className="mt-2 text-xs font-medium text-[#EA580C]">
                        {promoNotice}
                      </p>
                    )}
                  </form>

                  <dl className="mt-6 space-y-3 border-t border-[#D1FAE5] pt-5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-[#5B6B64]">Subtotal</dt>
                      <dd className="font-semibold text-[#111C18]">
                        {allPriced
                          ? `₹${subtotal.toLocaleString("en-IN")}`
                          : "Confirmed on Proforma"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#5B6B64]">Shipping Estimate</dt>
                      <dd className="font-semibold text-[#111C18]">
                        {allPriced
                          ? shipping === 0
                            ? "Free"
                            : `₹${shipping}`
                          : "Calculated by PIN Code"}
                      </dd>
                    </div>
                    {gstEstimate !== null && (
                      <div className="flex justify-between">
                        <dt className="text-[#5B6B64]">Included GST (18%)</dt>
                        <dd className="font-semibold text-[#111C18]">
                          ₹{gstEstimate.toLocaleString("en-IN")}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-[#D1FAE5] pt-3 text-base">
                      <dt className="font-bold text-[#064E3B]">Total Amount</dt>
                      <dd className="font-bold text-[#047857]">
                        {total !== null
                          ? `₹${total.toLocaleString("en-IN")}`
                          : "On Proforma Invoice"}
                      </dd>
                    </div>
                  </dl>

                  <Link
                    href="/checkout"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#EA580C]"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </RevealRight>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
