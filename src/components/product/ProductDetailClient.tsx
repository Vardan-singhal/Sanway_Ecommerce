"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  ZoomIn,
  Factory,
} from "lucide-react";
import type { CategoryRecord, ReviewRecord } from "@/db/schema";
import type { ProductWithRating } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import {
  RevealUp,
  RevealLeft,
  RevealRight,
  ClipReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

export function ProductDetailClient({
  product,
  category,
  initialReviews,
  related,
}: {
  product: ProductWithRating;
  category: CategoryRecord | null;
  initialReviews: ReviewRecord[];
  related: ProductWithRating[];
}) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, hydrated } = useStore();

  const images =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : [product.imageUrl];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [qty, setQty] = useState(1);

  const [reviews, setReviews] = useState<ReviewRecord[]>(initialReviews);
  const [authorName, setAuthorName] = useState("");
  const [authorLocation, setAuthorLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewMsg, setReviewMsg] = useState<string | null>(null);
  const [reviewErr, setReviewErr] = useState<string | null>(null);

  const wishlisted = hydrated && isInWishlist(product.slug);
  const currentImage = images[activeImageIdx] || product.imageUrl;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    router.push("/checkout");
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingReview(true);
    setReviewErr(null);
    setReviewMsg(null);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSlug: product.slug,
          authorName,
          authorLocation,
          rating,
          title,
          comment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReviewErr(data.error || "Unable to submit review.");
      } else {
        setReviews((prev) => [data.review, ...prev]);
        setReviewMsg("Thank you! Your review has been published.");
        setAuthorName("");
        setAuthorLocation("");
        setTitle("");
        setComment("");
        setRating(5);
      }
    } catch {
      setReviewErr("Network error submitting review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <div className="bg-white pb-20 lg:pb-0">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#D1FAE5] bg-[#F2FBF7]/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs text-[#5B6B64] sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-[#047857] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#047857] transition-colors">
            Shop All
          </Link>
          {category && (
            <>
              <span>/</span>
              <Link
                href={`/category/${category.slug}`}
                className="hover:text-[#047857] transition-colors"
              >
                {category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="font-semibold text-[#047857]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Gallery Highlight with Zoom */}
          <div className="lg:col-span-6">
            <RevealLeft className="sticky top-28">
              <div
                onClick={() => setZoomed((z) => !z)}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setZoomed(false)}
                className="relative aspect-square w-full overflow-hidden rounded-3xl border border-[#D1FAE5] bg-gradient-to-b from-white via-white to-[#F2FBF7]/50 p-6 sm:p-12 cursor-zoom-in shadow-sm hover:border-[#047857]/60 hover:shadow-lg transition-all"
              >
                <div className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-xl border border-[#FED7AA] bg-[#FFF7ED]/95 px-3 py-1.5 text-[11px] font-bold text-[#EA580C] shadow-2xs backdrop-blur-xs">
                  <ZoomIn className="h-3.5 w-3.5 text-[#F97316]" />
                  <span>{zoomed ? "Click to Reset" : "Click to Zoom"}</span>
                </div>

                <img
                  src={currentImage}
                  alt={`SANWAY ${product.name} (${product.modelCode})`}
                  style={
                    zoomed
                      ? {
                          transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                          transform: "scale(1.85)",
                        }
                      : undefined
                  }
                  className="h-full w-full object-contain transition-transform duration-200 ease-out"
                />
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="mt-4 flex items-center gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => {
                        setActiveImageIdx(idx);
                        setZoomed(false);
                      }}
                      className={`h-20 w-20 overflow-hidden rounded-2xl border bg-white p-2.5 transition-all cursor-pointer ${
                        idx === activeImageIdx
                          ? "border-[#F97316] ring-2 ring-[#FED7AA] shadow-xs"
                          : "border-[#D1FAE5] hover:border-[#047857]"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} view ${idx + 1}`}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </RevealLeft>
          </div>

          {/* RIGHT: Product Details & Purchase Controls */}
          <div className="lg:col-span-6">
            <RevealRight>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-lg border border-[#D1FAE5] bg-[#F2FBF7] px-3.5 py-1 text-xs font-bold tracking-wider text-[#047857]">
                  {product.modelCode}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] px-3 py-1 text-xs font-semibold text-[#EA580C]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#F97316]" />
                  {product.availability === "IN_STOCK"
                    ? "Available for Order"
                    : product.availability.replace(/_/g, " ")}
                </span>
                {avgRating && (
                  <a
                    href="#reviews"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111C18]"
                  >
                    <Star className="h-3.5 w-3.5 fill-[#F97316] text-[#F97316]" />
                    <span>
                      {avgRating} ({reviews.length}{" "}
                      {reviews.length === 1 ? "review" : "reviews"})
                    </span>
                  </a>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-semibold text-[#064E3B] sm:text-4xl lg:text-[2.95rem]">
                {product.name}
              </h1>

              {/* Pricing */}
              <div className="mt-5 rounded-2xl border border-[#D1FAE5] bg-gradient-to-r from-[#F2FBF7] to-[#FFF7ED]/50 p-5 shadow-2xs">
                {product.priceInr !== null ? (
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-[#047857]">
                      ₹
                      {(
                        product.discountPriceInr ?? product.priceInr
                      ).toLocaleString("en-IN")}
                    </span>
                    {product.discountPriceInr &&
                      product.discountPriceInr < product.priceInr && (
                        <span className="text-base text-[#5B6B64] line-through">
                          ₹{product.priceInr.toLocaleString("en-IN")}
                        </span>
                      )}
                    <span className="text-xs text-[#5B6B64]">
                      (Standard transit packaging included)
                    </span>
                  </div>
                ) : (
                  <div>
                    <p className="text-base font-bold text-[#047857]">
                      Direct & OEM Pricing Configured Upon Request
                    </p>
                    <p className="mt-1 text-xs text-[#5B6B64]">
                      Add to Cart to submit a verified Proforma / Retail Order Request, or request bulk OEM pricing directly from our Sonipat manufacturing team.
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#5B6B64]">
                {product.shortDescription}
              </p>

              {/* Key Specifications Summary */}
              <div className="mt-7 rounded-2xl border border-[#D1FAE5] bg-white p-6 shadow-2xs">
                <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#F97316]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  Key Specifications
                </h2>
                <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {Object.entries(product.specs)
                    .slice(0, 6)
                    .map(([key, val]) => (
                      <div
                        key={key}
                        className="border-b border-[#F2FBF7] pb-2.5"
                      >
                        <dt className="text-[11px] font-medium text-[#5B6B64]">
                          {key}
                        </dt>
                        <dd className="text-xs font-semibold text-[#111C18] sm:text-sm">
                          {val}
                        </dd>
                      </div>
                    ))}
                </dl>
              </div>

              {/* Quantity & CTA Buttons: Emerald + Tangerine */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <div className="flex items-center rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3 text-[#047857] hover:bg-[#D1FAE5]/60 rounded-l-xl cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-bold text-[#111C18]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-3 text-[#047857] hover:bg-[#D1FAE5]/60 rounded-r-xl cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product, qty)}
                  className="flex flex-1 min-w-[160px] items-center justify-center gap-2 rounded-xl bg-[#047857] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#064E3B] cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4 text-[#FED7AA]" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#EA580C] cursor-pointer"
                >
                  <span>Buy Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all cursor-pointer ${
                    wishlisted
                      ? "border-[#F97316] bg-[#F97316] text-white shadow-xs"
                      : "border-[#D1FAE5] bg-white text-[#111C18] hover:border-[#F97316] hover:text-[#F97316]"
                  }`}
                >
                  <Heart
                    className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`}
                  />
                </button>
              </div>

              {/* OEM & Certification Trust Strip */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#D1FAE5] pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl bg-[#F2FBF7] p-4 border border-[#D1FAE5]">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" />
                  <div className="text-xs">
                    <p className="font-bold text-[#064E3B]">
                      Certifications ({product.certifications.join(", ")})
                    </p>
                    <p className="mt-0.5 text-[#5B6B64]">
                      Applied strictly per official certification documentation & model scope.
                    </p>
                  </div>
                </div>

                <Link
                  href={`/distributor-enquiry?model=${encodeURIComponent(
                    product.name
                  )}`}
                  className="flex items-start gap-3 rounded-2xl bg-[#FFF7ED] p-4 border border-[#FED7AA] transition-colors hover:border-[#F97316]"
                >
                  <Factory className="mt-0.5 h-5 w-5 shrink-0 text-[#F97316]" />
                  <div className="text-xs">
                    <p className="font-bold text-[#EA580C]">
                      Bulk / OEM Branding Available
                    </p>
                    <p className="mt-0.5 text-[#5B6B64]">
                      Request OEM customization or distributor pricing →
                    </p>
                  </div>
                </Link>
              </div>
            </RevealRight>
          </div>
        </div>
      </section>

      {/* BELOW PRODUCT INFO: Overview, Key Features, Specs, Gallery, Reviews, Related */}
      <section className="border-t border-[#D1FAE5] bg-[#F2FBF7]/50 py-18">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {/* Overview & Key Features */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <RevealLeft className="rounded-3xl border border-[#D1FAE5] bg-white p-7 sm:p-10 lg:col-span-7 shadow-2xs">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F97316]">
                Product Overview
              </span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                Designed for Everyday Kitchen Endurance
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5B6B64] sm:text-base">
                {product.overview}
              </p>
            </RevealLeft>

            <RevealRight className="rounded-3xl border border-[#D1FAE5] bg-white p-7 sm:p-10 lg:col-span-5 shadow-2xs">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F97316]">
                Key Features
              </span>
              <ul className="mt-5 space-y-3.5">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm text-[#111C18]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </RevealRight>
          </div>

          {/* Technical Specifications Table */}
          <RevealUp>
            <div className="rounded-3xl border border-[#D1FAE5] bg-white p-7 sm:p-10 shadow-2xs">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F97316]">
                Technical Specifications
              </span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                Model Specifications & Documentation
              </h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#D1FAE5]">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-[#D1FAE5]">
                    {Object.entries(product.specs).map(([key, value], i) => (
                      <tr
                        key={key}
                        className={i % 2 === 0 ? "bg-[#F2FBF7]/60" : "bg-white"}
                      >
                        <th className="w-2/5 px-5 py-3.5 font-semibold text-[#064E3B]">
                          {key}
                        </th>
                        <td className="px-5 py-3.5 text-[#111C18]">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </RevealUp>

          {/* Product Gallery */}
          {images.length > 0 && (
            <ClipReveal>
              <div className="rounded-3xl border border-[#D1FAE5] bg-white p-7 sm:p-10 shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F97316]">
                  Product Gallery
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                  Authentic Studio Views
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {images.map((img, i) => (
                    <div
                      key={`${img}-gal-${i}`}
                      className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-[#D1FAE5] bg-[#F2FBF7]/30 p-8 hover:bg-white transition-colors"
                    >
                      <img
                        src={img}
                        alt={`${product.name} gallery ${i + 1}`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </ClipReveal>
          )}

          {/* User Reviews */}
          <RevealUp>
            <div
              id="reviews"
              className="rounded-3xl border border-[#D1FAE5] bg-white p-7 sm:p-10 shadow-2xs"
            >
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F97316]">
                    User Reviews
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                    {reviews.length > 0
                      ? `${avgRating} out of 5 (${reviews.length} Reviews)`
                      : "Customer Reviews"}
                  </h2>
                  <p className="mt-2 text-sm text-[#5B6B64]">
                    {reviews.length === 0
                      ? "No verified customer reviews have been submitted for this model yet."
                      : "Verified feedback submitted by SANWAY customers."}
                  </p>

                  <form
                    onSubmit={handleReviewSubmit}
                    className="mt-7 space-y-4 rounded-2xl border border-[#D1FAE5] bg-[#F2FBF7] p-6"
                  >
                    <h3 className="text-sm font-bold text-[#064E3B]">
                      Write a Review for {product.name}
                    </h3>
                    {reviewMsg && (
                      <p className="text-xs font-semibold text-[#047857]">
                        {reviewMsg}
                      </p>
                    )}
                    {reviewErr && (
                      <p className="text-xs font-semibold text-red-700">
                        {reviewErr}
                      </p>
                    )}

                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-medium text-[#111C18] mr-2">
                        Rating:
                      </span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="cursor-pointer"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              star <= rating
                                ? "fill-[#F97316] text-[#F97316]"
                                : "text-[#D1FAE5]"
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      required
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={authorLocation}
                      onChange={(e) => setAuthorLocation(e.target.value)}
                      placeholder="City / State (optional)"
                      className="w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Review Headline *"
                      className="w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                    />
                    <textarea
                      required
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your honest experience *"
                      className="w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="w-full rounded-xl bg-[#F97316] py-3 text-sm font-bold text-white hover:bg-[#EA580C] disabled:opacity-60 cursor-pointer shadow-xs"
                    >
                      {submittingReview ? "Submitting..." : "Submit Review"}
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  {reviews.length === 0 ? (
                    <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-[#D1FAE5] bg-[#F2FBF7]/40 p-10 text-center text-sm text-[#5B6B64]">
                      Be the first to review the SANWAY {product.name}.
                    </div>
                  ) : (
                    reviews.map((rev) => (
                      <article
                        key={rev.id}
                        className="rounded-2xl border border-[#D1FAE5] bg-[#F2FBF7]/40 p-6"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`h-4 w-4 ${
                                  s <= rev.rating
                                    ? "fill-[#F97316] text-[#F97316]"
                                    : "text-[#D1FAE5]"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-[#5B6B64]">
                            {new Date(rev.createdAt).toLocaleDateString("en-IN")}
                          </span>
                        </div>
                        <h4 className="mt-2.5 font-semibold text-[#111C18]">
                          {rev.title}
                        </h4>
                        <p className="mt-2 text-sm text-[#5B6B64] leading-relaxed">
                          {rev.comment}
                        </p>
                        <p className="mt-4 text-xs font-semibold text-[#047857]">
                          {rev.authorName}
                          {rev.authorLocation ? ` · ${rev.authorLocation}` : ""}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              </div>
            </div>
          </RevealUp>

          {/* Related Products */}
          {related.length > 0 && (
            <RevealUp>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                  Related Appliances
                </h2>
                <Link
                  href="/shop"
                  className="text-sm font-bold text-[#F97316] hover:text-[#EA580C]"
                >
                  View All →
                </Link>
              </div>
              <StaggerContainer className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                {related.map((p) => (
                  <StaggerItem key={p.slug}>
                    <ProductCard product={p} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </RevealUp>
          )}
        </div>
      </section>

      {/* Mobile Sticky Add to Cart */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between gap-3 border-t border-[#D1FAE5] bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#064E3B]">
            {product.name}
          </p>
          <p className="text-xs font-semibold text-[#EA580C]">
            {product.priceInr !== null
              ? `₹${(
                  product.discountPriceInr ?? product.priceInr
                ).toLocaleString("en-IN")}`
              : product.modelCode}
          </p>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product, qty)}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-sm font-bold text-white shadow-sm"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
