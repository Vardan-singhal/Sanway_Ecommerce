"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  RevealUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, hydrated } = useStore();

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-10 w-48 rounded-lg skeleton-shimmer" />
        <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-72 rounded-xl skeleton-shimmer" />
          ))}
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
              Saved Appliances
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#ECFDF5] sm:text-5xl">
              My Wishlist ({wishlist.length})
            </h1>
          </RevealUp>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {wishlist.length === 0 ? (
          <RevealUp>
            <div className="rounded-3xl border border-dashed border-[#D1FAE5] bg-[#F2FBF7]/50 p-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] text-[#F97316]">
                <Heart className="h-7 w-7" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-[#064E3B]">
                No saved models yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5B6B64]">
                Tap the heart icon on any SANWAY appliance to bookmark models for easy comparison or ordering later.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#EA580C]"
              >
                <span>Browse Appliances</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealUp>
        ) : (
          <StaggerContainer className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {wishlist.map((item) => (
              <StaggerItem key={item.productSlug}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D1FAE5] bg-white transition-all hover:-translate-y-1 hover:border-[#047857] hover:shadow-md">
                  <Link
                    href={`/product/${item.productSlug}`}
                    className="aspect-square bg-white p-5 border-b border-[#F2FBF7] flex items-center justify-center"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="text-[11px] font-bold text-[#F97316]">
                      {item.modelCode}
                    </span>
                    <Link
                      href={`/product/${item.productSlug}`}
                      className="mt-1 font-sans text-base font-semibold text-[#111C18] hover:text-[#047857]"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs font-medium text-[#5B6B64]">
                      {item.priceInr !== null
                        ? `₹${(
                            item.discountPriceInr ?? item.priceInr
                          ).toLocaleString("en-IN")}`
                        : "Direct & OEM Pricing on Request"}
                    </p>

                    <div className="mt-auto pt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(
                            {
                              slug: item.productSlug,
                              name: item.name,
                              modelCode: item.modelCode,
                              categorySlug: item.categorySlug,
                              imageUrl: item.imageUrl,
                              priceInr: item.priceInr,
                              discountPriceInr: item.discountPriceInr,
                            },
                            1
                          )
                        }
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#047857] px-3 py-2 text-xs font-semibold text-white hover:bg-[#064E3B] cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 text-[#FED7AA]" />
                        <span>Add to Cart</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          toggleWishlist({
                            slug: item.productSlug,
                            name: item.name,
                            modelCode: item.modelCode,
                            categorySlug: item.categorySlug,
                            imageUrl: item.imageUrl,
                            priceInr: item.priceInr,
                            discountPriceInr: item.discountPriceInr,
                          })
                        }
                        aria-label={`Remove ${item.name} from wishlist`}
                        className="rounded-xl border border-[#D1FAE5] p-2 text-[#5B6B64] hover:border-red-300 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </section>
    </div>
  );
}
