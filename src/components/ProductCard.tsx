"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag, Star, ArrowUpRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { ProductWithRating } from "@/lib/catalog";

const CATEGORY_LABELS: Record<string, string> = {
  "mixer-grinder": "Mixer Grinders",
  "juice-mixer": "Juice Mixers",
  "hand-blender": "Hand Blenders",
  "electric-kettle": "Electric Kettles",
  "immersion-rod": "Immersion Rods",
};

export function ProductCard({ product }: { product: ProductWithRating }) {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView, hydrated } =
    useStore();

  const wishlisted = hydrated && isInWishlist(product.slug);
  const hasPrice = product.priceInr !== null;
  const hasDiscount =
    product.priceInr !== null &&
    product.discountPriceInr !== null &&
    product.discountPriceInr < product.priceInr;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#D1FAE5] bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-[#047857]/70 hover:shadow-[0_22px_48px_-14px_rgba(4,120,87,0.16)]">
      {/* Top Emerald-to-Tangerine animated accent line on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#047857] via-[#10B981] to-[#F97316] transition-transform duration-500 ease-out group-hover:scale-x-100"
      />

      {/* Product Stage */}
      <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-b from-white via-white to-[#F2FBF7]/50 p-5 sm:p-6 border-b border-[#F2FBF7]">
        {/* Top Metadata & Action Overlay */}
        <div className="absolute left-3.5 right-3.5 top-3.5 z-10 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#064E3B] border border-[#D1FAE5] shadow-2xs backdrop-blur-xs">
              {product.modelCode}
            </span>
            {product.isBestseller && (
              <span className="hidden sm:inline-flex items-center rounded-lg bg-[#FFF7ED] px-2 py-0.5 text-[10px] font-bold text-[#EA580C] border border-[#FED7AA]">
                Popular
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={
                wishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Add ${product.name} to wishlist`
              }
              className={`flex h-8 w-8 items-center justify-center rounded-xl border transition-all cursor-pointer ${
                wishlisted
                  ? "border-[#F97316] bg-[#F97316] text-white shadow-xs"
                  : "border-[#D1FAE5] bg-white/95 text-[#111C18] hover:border-[#F97316] hover:text-[#F97316]"
              }`}
            >
              <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => openQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#D1FAE5] bg-white/95 text-[#111C18] transition-all hover:border-[#047857] hover:bg-[#F2FBF7] hover:text-[#047857] cursor-pointer"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="flex h-full w-full items-center justify-center"
        >
          <img
            src={product.imageUrl}
            alt={`SANWAY ${product.name} (${product.modelCode})`}
            loading="lazy"
            className="max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.08]"
          />
        </Link>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#047857]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            {CATEGORY_LABELS[product.categorySlug] ?? product.categorySlug}
          </span>

          {product.reviewCount > 0 && product.averageRating !== null && (
            <div className="flex items-center gap-1 text-xs font-semibold text-[#111C18]">
              <Star className="h-3.5 w-3.5 fill-[#F97316] text-[#F97316]" />
              <span>{product.averageRating.toFixed(1)}</span>
              <span className="text-[#5B6B64] font-normal">({product.reviewCount})</span>
            </div>
          )}
        </div>

        <Link href={`/product/${product.slug}`} className="group/title">
          <h3 className="font-sans text-base font-semibold tracking-tight text-[#111C18] transition-colors group-hover/title:text-[#047857] sm:text-lg line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs leading-relaxed text-[#5B6B64] line-clamp-2 sm:text-sm">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4">
          {/* Pricing (only shown when configured in DB) */}
          <div className="mb-3.5 min-h-[24px] flex items-baseline gap-2">
            {hasPrice ? (
              hasDiscount ? (
                <>
                  <span className="text-base font-bold text-[#047857]">
                    ₹{product.discountPriceInr!.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-[#5B6B64] line-through">
                    ₹{product.priceInr!.toLocaleString("en-IN")}
                  </span>
                </>
              ) : (
                <span className="text-base font-bold text-[#047857]">
                  ₹{product.priceInr!.toLocaleString("en-IN")}
                </span>
              )
            ) : (
              <span className="inline-flex items-center rounded-md bg-[#FFF7ED] px-2 py-0.5 text-[11px] font-semibold text-[#EA580C] border border-[#FED7AA]/70">
                Direct & OEM Pricing on Request
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#047857] px-3.5 py-2.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-[#064E3B] hover:shadow-sm sm:text-sm cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#FED7AA]" />
              <span>Add to Cart</span>
            </button>
            <Link
              href={`/product/${product.slug}`}
              className="inline-flex items-center gap-1 rounded-xl border border-[#D1FAE5] bg-[#F2FBF7] px-3 py-2.5 text-xs font-semibold text-[#064E3B] transition-all hover:border-[#F97316] hover:bg-[#FFF7ED] hover:text-[#EA580C] sm:text-sm"
            >
              <span>Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
