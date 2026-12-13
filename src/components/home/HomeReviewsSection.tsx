"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageSquarePlus, Star, CheckCircle2 } from "lucide-react";
import type { ReviewRecord } from "@/db/schema";
import { RevealUp, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

interface ProductOption {
  slug: string;
  name: string;
}

export function HomeReviewsSection({
  initialReviews,
  productOptions,
}: {
  initialReviews: ReviewRecord[];
  productOptions: ProductOption[];
}) {
  const [reviews, setReviews] = useState<ReviewRecord[]>(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [productSlug, setProductSlug] = useState(
    productOptions[0]?.slug || "mixer-grinder"
  );
  const [authorName, setAuthorName] = useState("");
  const [authorLocation, setAuthorLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const productNameMap = new Map(productOptions.map((p) => [p.slug, p.name]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSlug,
          authorName,
          authorLocation,
          rating,
          title,
          comment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Unable to submit review.");
      } else {
        setReviews((prev) => [data.review, ...prev].slice(0, 6));
        setStatusMessage("Thank you! Your product review has been published.");
        setAuthorName("");
        setAuthorLocation("");
        setTitle("");
        setComment("");
        setRating(5);
        setShowForm(false);
      }
    } catch {
      setErrorMessage("Network error while submitting review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="testimonials-heading" className="border-t border-sanway-border bg-sanway-pearl py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealUp>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine">
                <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
                Customer & Partner Feedback
              </span>
              <h2 id="testimonials-heading" className="mt-2 font-display text-3xl font-semibold text-sanway-dark sm:text-4xl lg:text-5xl">
                Customer Reviews
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-sanway-muted sm:text-base">
                Experiences shared by SANWAY appliance owners and business partners.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowForm((s) => !s)}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-sanway-emerald bg-sanway-pearl px-5 py-3 text-sm font-semibold text-sanway-emerald transition-all hover:bg-sanway-emerald hover:text-white cursor-pointer"
            >
              <MessageSquarePlus className="h-4 w-4" />
              <span>{showForm ? "Close Review Form" : "Share Your Experience"}</span>
            </button>
          </div>
        </RevealUp>

        {statusMessage && (
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-sanway-emerald bg-sanway-pearl px-4 py-3 text-sm font-medium text-sanway-dark">
            <CheckCircle2 className="h-4 w-4 text-sanway-emerald" />
            <span>{statusMessage}</span>
          </div>
        )}

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-3xl border border-sanway-border bg-sanway-pearl p-6 sm:p-8 shadow-sm"
          >
            <h3 className="font-display text-2xl font-semibold text-sanway-dark">
              Submit a SANWAY Product Review
            </h3>
            {errorMessage && (
              <p className="mt-2 text-sm font-medium text-red-700">{errorMessage}</p>
            )}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-sanway-ink">
                  Appliance Model *
                </label>
                <select
                  value={productSlug}
                  onChange={(e) => setProductSlug(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sanway-border bg-white px-3.5 py-2.5 text-sm text-sanway-ink focus:border-sanway-emerald focus:outline-none"
                >
                  {productOptions.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-sanway-ink">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1.5 w-full rounded-xl border border-sanway-border bg-white px-3.5 py-2.5 text-sm text-sanway-ink focus:border-sanway-emerald focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-sanway-ink">
                  City / State
                </label>
                <input
                  type="text"
                  value={authorLocation}
                  onChange={(e) => setAuthorLocation(e.target.value)}
                  placeholder="e.g., Sonipat, Haryana"
                  className="mt-1.5 w-full rounded-xl border border-sanway-border bg-white px-3.5 py-2.5 text-sm text-sanway-ink focus:border-sanway-emerald focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-sanway-ink">
                  Rating *
                </label>
                <div className="mt-1.5 flex items-center gap-1.5 rounded-xl border border-sanway-border bg-white px-3 py-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-0.5 cursor-pointer"
                    >
                      <Star
                        className={`h-5 w-5 transition-colors ${
                          star <= rating
                            ? "fill-sanway-tangerine text-sanway-tangerine"
                            : "text-sanway-pearl"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4">
              <div>
                <label className="block text-xs font-semibold text-sanway-ink">
                  Review Headline *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Summarize your experience"
                  className="mt-1.5 w-full rounded-xl border border-sanway-border bg-white px-3.5 py-2.5 text-sm text-sanway-ink focus:border-sanway-emerald focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-sanway-ink">
                  Detailed Feedback *
                </label>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share performance, build quality, or daily usage feedback..."
                  className="mt-1.5 w-full rounded-xl border border-sanway-border bg-white px-3.5 py-2.5 text-sm text-sanway-ink focus:border-sanway-emerald focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-sanway-tangerine px-6 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-sanway-tangerine-hover disabled:opacity-60 cursor-pointer"
              >
                {submitting ? "Publishing..." : "Publish Review"}
              </button>
            </div>
          </form>
        )}

        {reviews.length === 0 ? (
          <RevealUp delay={0.08}>
            <div className="mt-10 grid grid-cols-1 gap-6 rounded-3xl border border-dashed border-sanway-border bg-gradient-to-r from-sanway-pearl/80 via-white to-sanway-tangerine-soft/70 p-8 sm:p-10 md:grid-cols-3">
              <div className="md:col-span-2">
                <div className="flex items-center gap-1 text-sanway-tangerine">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-sanway-dark sm:text-3xl">
                  No Storefront Reviews Published Yet
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sanway-muted">
                  As SANWAY transitions to direct-to-consumer e-commerce alongside our long-standing OEM partnerships, verified customer reviews submitted here and on individual appliance pages will appear in this section.
                </p>
              </div>
              <div className="flex items-center md:justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="rounded-xl bg-sanway-tangerine px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sanway-tangerine-hover cursor-pointer"
                >
                  Write the First Review
                </button>
              </div>
            </div>
          </RevealUp>
        ) : (
          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((rev) => (
              <StaggerItem key={rev.id}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-sanway-border bg-sanway-pearl/50 p-6 transition-all hover:border-sanway-emerald hover:bg-white hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-4 w-4 ${
                              s <= rev.rating
                                ? "fill-sanway-tangerine text-sanway-tangerine"
                                : "text-sanway-pearl"
                            }`}
                          />
                        ))}
                      </div>
                      <Link
                        href={`/product/${rev.productSlug}`}
                        className="text-xs font-semibold text-sanway-emerald hover:text-sanway-tangerine"
                      >
                        {productNameMap.get(rev.productSlug) || rev.productSlug}
                      </Link>
                    </div>
                    <h3 className="mt-3 font-sans text-base font-semibold text-sanway-ink">
                      {rev.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-sanway-muted">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 border-t border-sanway-border pt-3 text-xs">
                    <p className="font-semibold text-sanway-dark">{rev.authorName}</p>
                    {rev.authorLocation && (
                      <p className="text-sanway-muted">{rev.authorLocation}</p>
                    )}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
}
