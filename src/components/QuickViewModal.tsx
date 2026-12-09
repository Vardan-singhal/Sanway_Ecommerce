"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Heart, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [quickViewProduct?.slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeQuickView]);

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
            className="fixed inset-0 bg-[#064E3B]/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 grid w-full max-w-3xl overflow-hidden rounded-3xl border border-[#D1FAE5] bg-white shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-[#D1FAE5] bg-white text-[#111C18] transition-colors hover:bg-[#FFF7ED] hover:border-[#F97316] hover:text-[#EA580C] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center bg-gradient-to-b from-[#F2FBF7] to-white p-8 border-b md:border-b-0 md:border-r border-[#D1FAE5]">
              <div className="aspect-square w-full max-w-[300px] rounded-2xl bg-white p-5 flex items-center justify-center border border-[#D1FAE5] shadow-xs">
                <img
                  src={quickViewProduct.imageUrl}
                  alt={`SANWAY ${quickViewProduct.name}`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-[#F2FBF7] px-2.5 py-1 text-xs font-bold text-[#047857] border border-[#D1FAE5]">
                  {quickViewProduct.modelCode}
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF7ED] px-2.5 py-1 text-xs font-semibold text-[#EA580C] border border-[#FED7AA]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  {quickViewProduct.availability === "IN_STOCK"
                    ? "Available"
                    : quickViewProduct.availability.replace(/_/g, " ")}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                {quickViewProduct.name}
              </h2>

              <div className="mt-2">
                {quickViewProduct.priceInr !== null ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-[#047857]">
                      ₹
                      {(
                        quickViewProduct.discountPriceInr ??
                        quickViewProduct.priceInr
                      ).toLocaleString("en-IN")}
                    </span>
                    {quickViewProduct.discountPriceInr &&
                      quickViewProduct.discountPriceInr <
                        quickViewProduct.priceInr && (
                        <span className="text-sm text-[#5B6B64] line-through">
                          ₹{quickViewProduct.priceInr.toLocaleString("en-IN")}
                        </span>
                      )}
                  </div>
                ) : (
                  <p className="text-sm font-semibold text-[#EA580C]">
                    Price on Direct / OEM Configuration
                  </p>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#5B6B64]">
                {quickViewProduct.overview}
              </p>

              <ul className="mt-4 space-y-1.5">
                {quickViewProduct.features.slice(0, 3).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-xs text-[#111C18]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex items-center rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2.5 text-[#047857] hover:bg-[#D1FAE5]/60 rounded-l-xl cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-9 text-center text-sm font-bold text-[#111C18]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-2.5 text-[#047857] hover:bg-[#D1FAE5]/60 rounded-r-xl cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct, qty);
                    closeQuickView();
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#047857] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#064E3B] cursor-pointer shadow-xs"
                >
                  <ShoppingBag className="h-4 w-4 text-[#FED7AA]" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct)}
                  aria-label="Toggle wishlist"
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                    isInWishlist(quickViewProduct.slug)
                      ? "border-[#F97316] bg-[#F97316] text-white"
                      : "border-[#D1FAE5] bg-white text-[#111C18] hover:border-[#F97316] hover:text-[#F97316]"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isInWishlist(quickViewProduct.slug) ? "fill-current" : ""
                    }`}
                  />
                </button>
              </div>

              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F97316] hover:text-[#EA580C]"
              >
                <span>View Full Product Details & Specifications</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
