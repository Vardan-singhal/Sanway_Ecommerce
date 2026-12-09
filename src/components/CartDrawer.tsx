"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    isCartOpen,
    closeCart,
    updateCartQty,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  const allPriced =
    cart.length > 0 && cart.every((i) => (i.discountPriceInr ?? i.priceInr) !== null);
  const subtotal = cart.reduce((sum, item) => {
    const unit = item.discountPriceInr ?? item.priceInr;
    return unit !== null ? sum + unit * item.quantity : sum;
  }, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[85] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-sanway-dark/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl border-l border-sanway-border"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-sanway-border bg-sanway-pearl px-6 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sanway-emerald text-white">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <h2 className="font-display text-xl font-semibold text-sanway-dark">
                  Your Bag
                </h2>
                <span className="rounded-full bg-sanway-tangerine px-2 py-0.5 text-xs font-bold text-white">
                  {cartCount}
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart drawer"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-sanway-border bg-white text-sanway-ink hover:border-sanway-tangerine hover:text-sanway-tangerine cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sanway-pearl text-sanway-emerald border border-sanway-border">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-sanway-dark">
                    Your SANWAY bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-sanway-muted">
                    Explore our Mixer Grinders, Juice Mixers, Hand Blenders, Electric Kettles, and Immersion Rods.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sanway-tangerine px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-sanway-tangerine-hover"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cart.map((item) => {
                    const unit = item.discountPriceInr ?? item.priceInr;
                    return (
                      <li
                        key={item.productSlug}
                        className="flex gap-4 rounded-2xl border border-sanway-border bg-white p-3.5 transition-colors hover:border-sanway-emerald/50"
                      >
                        <Link
                          href={`/product/${item.productSlug}`}
                          onClick={closeCart}
                          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-sanway-pearl bg-sanway-pearl p-2"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </Link>

                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/product/${item.productSlug}`}
                                onClick={closeCart}
                                className="text-sm font-semibold text-sanway-ink hover:text-sanway-emerald"
                              >
                                {item.name}
                              </Link>
                              <p className="text-xs text-sanway-muted">
                                Model: {item.modelCode}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productSlug)}
                              aria-label={`Remove ${item.name}`}
                              className="text-sanway-muted hover:text-red-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="flex items-center rounded-lg border border-sanway-border bg-sanway-pearl">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQty(item.productSlug, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="px-2 py-1 text-sanway-emerald hover:bg-sanway-pearl cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold text-sanway-ink">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQty(item.productSlug, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="px-2 py-1 text-sanway-emerald hover:bg-sanway-pearl cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="text-sm font-bold text-sanway-emerald">
                              {unit !== null
                                ? `₹${(unit * item.quantity).toLocaleString("en-IN")}`
                                : "Quote Pricing"}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-sanway-border bg-sanway-pearl px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-sanway-muted">Subtotal</span>
                  <span className="text-base font-bold text-sanway-emerald">
                    {allPriced
                      ? `₹${subtotal.toLocaleString("en-IN")}`
                      : "Confirmed on Proforma / Enquiry"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-sanway-muted">
                  Shipping & applicable GST calculated at checkout.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="flex items-center justify-center rounded-xl border border-sanway-emerald bg-white px-4 py-2.5 text-sm font-semibold text-sanway-emerald transition-colors hover:bg-sanway-pearl/40"
                  >
                    View Cart
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-sanway-tangerine px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-sanway-tangerine-hover"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-3 w-full text-center text-xs font-medium text-sanway-muted hover:text-sanway-emerald cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
