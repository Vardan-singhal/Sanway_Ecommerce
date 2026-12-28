"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageSquarePlus, Star, CheckCircle2, Pause, Play, X } from "lucide-react";
import type { ReviewRecord } from "@/db/schema";
import styles from "./HomeReviewsSection.module.css";

const DEMO_REVIEWS = [
  {
    id: "demo-mixer", title: "A reliable mixer for everyday cooking", rating: 5,
    comment: "The three jars make it easy to switch between grinding spices and making chutney. The controls are simple, and the jars are easy to clean afterwards.",
    authorName: "Sample reviewer", authorLocation: null, productSlug: "mixer-grinder",
  },
  {
    id: "demo-kettle", title: "Convenient for the morning tea routine", rating: 4,
    comment: "The kettle comes in handy for tea and quick breakfasts. I like the wide opening for filling and the comfortable handle for pouring.",
    authorName: "Sample reviewer", authorLocation: null, productSlug: "hot-mix-kettle",
  },
  {
    id: "demo-blender", title: "Handy for soups and quick blending", rating: 5,
    comment: "I can blend soup directly in the pot, which saves time and keeps cleanup simple. The grip feels steady when working with smaller batches.",
    authorName: "Sample reviewer", authorLocation: null, productSlug: "hand-blender",
  },
];

interface ProductOption {
  slug: string;
  name: string;
}

function ReviewCards({ entries, productNames, demo }: {
  entries: (ReviewRecord | (typeof DEMO_REVIEWS)[number])[];
  productNames: Map<string, string>;
  demo: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const looping = entries.length > 1;

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function renderCards(duplicate: boolean) {
    return (
      <ul className={styles.sequence} aria-hidden={duplicate || undefined} data-duplicate={duplicate || undefined}>
        {entries.map(review => {
          const productName = productNames.get(review.productSlug);
          return (
            <li key={review.id} className={styles.review}>
              <div className={styles.reviewMeta}>
                <span className={styles.stars} role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star key={star} aria-hidden="true" fill={star <= review.rating ? "currentColor" : "none"} />
                  ))}
                </span>
                {demo && <span className={styles.demo}>Demo review</span>}
              </div>
              <h3>{review.title}</h3>
              <blockquote>&ldquo;{review.comment}&rdquo;</blockquote>
              <p className={styles.byline}>
                {review.authorName}
                {review.authorLocation && <> &middot; {review.authorLocation}</>}
                {review.productSlug && <> &middot; {productName ? (
                  <Link tabIndex={duplicate ? -1 : undefined} href={`/product/${review.productSlug}`}>
                    {productName}
                  </Link>
                ) : review.productSlug}</>}
              </p>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className={styles.carousel} data-static={paused || !looping} data-visible={visible}>
      {looping && (
        <button
          type="button"
          className={styles.motionControl}
          aria-controls="customer-review-cards"
          onClick={() => {
            if (paused && viewport.current) viewport.current.scrollLeft = 0;
            setPaused(!paused);
          }}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          {paused ? "Resume reviews" : "Pause reviews"}
        </button>
      )}
      <div className={styles.viewport} ref={viewport} id="customer-review-cards" role="region" aria-label="Customer review cards" tabIndex={0}>
        <div className={styles.track} style={{ animationDuration: `${entries.length * 12}s` }}>
          {renderCards(false)}
          {looping && renderCards(true)}
        </div>
      </div>
    </div>
  );
}

export function HomeReviewsSection({
  initialReviews,
  productOptions,
}: {
  initialReviews: ReviewRecord[];
  productOptions: ProductOption[];
}) {
  const [reviews, setReviews] = useState<ReviewRecord[]>(initialReviews);
  const reviewDialog = useRef<HTMLDialogElement>(null);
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
        reviewDialog.current?.close();
      }
    } catch {
      setErrorMessage("Network error while submitting review.");
    } finally {
      setSubmitting(false);
    }
  };

  const usingDemo = reviews.length === 0;

  return (
    <section aria-labelledby="testimonials-heading" className={styles.section} data-home-snap>
      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Customer &amp; Partner Feedback</p>
            <h2 id="testimonials-heading">Customer <span>Reviews</span></h2>
            <p className={styles.summary}>Experiences shared by SANWAY appliance owners and business partners.</p>
          </div>
          <button type="button" className={styles.share} aria-haspopup="dialog" onClick={() => reviewDialog.current?.showModal()}>
            <MessageSquarePlus aria-hidden="true" />
            Share Your Experience
            <ArrowRight aria-hidden="true" />
          </button>
        </header>

        {statusMessage && (
          <div role="status" className="flex items-center gap-2 rounded-xl border border-sanway-emerald bg-sanway-pearl px-4 py-3 text-sm font-medium text-sanway-dark">
            <CheckCircle2 className="h-4 w-4 text-sanway-emerald" />
            <span>{statusMessage}</span>
          </div>
        )}

        <dialog ref={reviewDialog} className={styles.dialog} aria-labelledby="review-form-heading">
          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-8"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 id="review-form-heading" className="font-display text-xl font-bold text-sanway-dark sm:text-2xl">
                Submit a SANWAY Product Review
              </h3>
              <button type="button" className={styles.close} aria-label="Close review form" onClick={() => reviewDialog.current?.close()}>
                <X aria-hidden="true" />
              </button>
            </div>
            {errorMessage && (
              <p role="alert" className="mt-2 text-sm font-medium text-red-700">{errorMessage}</p>
            )}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="review-product" className="block text-xs font-semibold text-sanway-ink">
                  Appliance Model *
                </label>
                <select
                  id="review-product"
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
                <label htmlFor="review-name" className="block text-xs font-semibold text-sanway-ink">
                  Your Name *
                </label>
                <input
                  id="review-name"
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1.5 w-full rounded-xl border border-sanway-border bg-white px-3.5 py-2.5 text-sm text-sanway-ink focus:border-sanway-emerald focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="review-location" className="block text-xs font-semibold text-sanway-ink">
                  City / State
                </label>
                <input
                  id="review-location"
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
                      aria-pressed={star === rating}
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
                <label htmlFor="review-title" className="block text-xs font-semibold text-sanway-ink">
                  Review Headline *
                </label>
                <input
                  id="review-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Summarize your experience"
                  className="mt-1.5 w-full rounded-xl border border-sanway-border bg-white px-3.5 py-2.5 text-sm text-sanway-ink focus:border-sanway-emerald focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="review-comment" className="block text-xs font-semibold text-sanway-ink">
                  Detailed Feedback *
                </label>
                <textarea
                  id="review-comment"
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
        </dialog>

        <div className={styles.panel}>
          <div className={styles.art} aria-hidden="true">
            <Image src="/images/sanway/customer-reviews.webp" alt="" fill sizes="(max-width: 600px) 70vw, 23vw" />
          </div>
          <ReviewCards entries={usingDemo ? DEMO_REVIEWS : reviews} productNames={productNameMap} demo={usingDemo} />
        </div>
      </div>
    </section>
  );
}
