"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Crown,
  Eye,
  Flame,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { ProductWithRating } from "@/lib/catalog";
import styles from "./BestSellersSection.module.css";

const formatPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function BestSellerCard({ product, lead }: { product: ProductWithRating; lead: boolean }) {
  const { addToCart, hydrated, isInWishlist, openQuickView, toggleWishlist } = useStore();
  const wishlisted = hydrated && isInWishlist(product.slug);
  const href = `/product/${product.slug}`;
  const { priceInr, discountPriceInr, averageRating, reviewCount } = product;
  const salePrice = priceInr !== null && priceInr > 0 && discountPriceInr !== null &&
    discountPriceInr >= 0 && discountPriceInr < priceInr ? discountPriceInr : null;
  const currentPrice = salePrice ?? priceInr;
  const savings = salePrice !== null && priceInr !== null
    ? Math.round((1 - salePrice / priceInr) * 100)
    : 0;
  const rating = reviewCount > 0 && averageRating !== null ? Number(averageRating.toFixed(1)) : null;
  const featured = !product.isBestseller && product.isFeatured;

  return (
    <article className={styles.card}>
      <div className={styles.stage}>
        {(product.isBestseller || featured) && (
          <span className={styles.badge} data-accent={lead || featured || undefined}>
            {lead && product.isBestseller && <Crown aria-hidden="true" />}
            {featured && <Flame aria-hidden="true" />}
            {featured ? "Featured" : "Bestseller"}
          </span>
        )}
        <button
          type="button"
          className={styles.wishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(product)}
        >
          <Heart aria-hidden="true" fill={wishlisted ? "currentColor" : "none"} />
        </button>
        <Link href={href} className={styles.photo} aria-label={product.name} tabIndex={-1}>
          <Image
            src={product.imageUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 17vw, (min-width: 768px) 27vw, (min-width: 560px) 42vw, 74vw"
          />
        </Link>
        <button
          type="button"
          className={styles.quickView}
          aria-label={`Quick view ${product.name}`}
          onClick={() => openQuickView(product)}
        >
          <Eye aria-hidden="true" />
        </button>
      </div>

      <div className={styles.details}>
        <h3><Link href={href} title={product.name}>{product.name}</Link></h3>
        <p className={styles.rating}>
          <span className={styles.stars} aria-hidden="true">
            {[0, 1, 2, 3, 4].map((index) => {
              const filled = Math.min(1, Math.max(0, (rating ?? 0) - index));
              return (
                <span key={index}>
                  <Star />
                  <Star className={styles.filledStar} style={{ clipPath: `inset(0 ${(1 - filled) * 100}% 0 0)` }} />
                </span>
              );
            })}
          </span>
          {rating === null ? "No reviews" : (
            <>
              <span aria-hidden="true">{rating.toFixed(1)} ({reviewCount.toLocaleString("en-IN")})</span>
              <span className="sr-only">{rating.toFixed(1)} out of 5 from {reviewCount.toLocaleString("en-IN")} reviews</span>
            </>
          )}
        </p>
        <div className={styles.price}>
          {currentPrice === null ? (
            <span>Price on request</span>
          ) : (
            <>
              <strong>{formatPrice.format(currentPrice)}</strong>
              {salePrice !== null && priceInr !== null && <del>{formatPrice.format(priceInr)}</del>}
              {savings > 0 && <span className={styles.discount}>{savings}% OFF</span>}
            </>
          )}
        </div>
        {product.availability === "IN_STOCK" ? (
          <button
            type="button"
            className={styles.cart}
            aria-label={`Add ${product.name} to cart`}
            onClick={() => addToCart(product)}
          >
            <ShoppingCart aria-hidden="true" />
            Add to Cart
          </button>
        ) : (
          <Link href={href} className={styles.cart}>View details <ArrowRight aria-hidden="true" /></Link>
        )}
      </div>
    </article>
  );
}

function pageOffsets(rail: HTMLUListElement) {
  const [first, second] = rail.children;
  if (!first || !second) return [0];

  const columns = Number(getComputedStyle(rail).getPropertyValue("--cards-per-page")) || 1;
  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  const limit = Math.max(0, rail.scrollWidth - rail.clientWidth);

  return Array.from({ length: Math.ceil(rail.children.length / columns) }, (_, index) => (
    Math.min(index * columns * step, limit)
  ));
}

function SellerRail({ products }: { products: ProductWithRating[] }) {
  const railRef = useRef<HTMLUListElement>(null);
  const [navigation, setNavigation] = useState({ page: 0, count: Math.ceil(products.length / 5) });

  function updateNavigation(rail: HTMLUListElement) {
    const offsets = pageOffsets(rail);
    const page = offsets.reduce((closest, offset, index) => (
      Math.abs(offset - rail.scrollLeft) < Math.abs(offsets[closest] - rail.scrollLeft) ? index : closest
    ), 0);
    setNavigation((current) => current.page === page && current.count === offsets.length
      ? current
      : { page, count: offsets.length });
  }

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(() => updateNavigation(rail));
    observer.observe(rail);
    return () => observer.disconnect();
  }, [products.length]);

  function move(page: number) {
    const rail = railRef.current;
    if (!rail) return;
    const offset = pageOffsets(rail)[page];
    if (offset === undefined) return;
    rail.scrollTo({
      left: offset,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <>
      <div className={styles.carousel}>
        <ul
          className={styles.rail}
          id="best-seller-cards"
          ref={railRef}
          aria-label="Featured SANWAY appliances"
          onScroll={(event) => updateNavigation(event.currentTarget)}
        >
          {products.map((product, index) => (
            <li key={product.slug} className={styles.slide}>
              <BestSellerCard product={product} lead={index === 0} />
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={`${styles.arrow} ${styles.previous}`}
          aria-label="Previous best sellers"
          aria-controls="best-seller-cards"
          disabled={navigation.page === 0}
          onClick={() => move(navigation.page - 1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          aria-label="Next best sellers"
          aria-controls="best-seller-cards"
          disabled={navigation.page >= navigation.count - 1}
          onClick={() => move(navigation.page + 1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      {navigation.count > 1 && (
        <div className={styles.pagination} role="group" aria-label="Best seller pages">
          {Array.from({ length: navigation.count }, (_, page) => (
            <button
              key={page}
              type="button"
              aria-label={`Best sellers page ${page + 1} of ${navigation.count}`}
              aria-controls="best-seller-cards"
              aria-current={navigation.page === page ? "true" : undefined}
              onClick={() => move(page)}
            />
          ))}
        </div>
      )}
    </>
  );
}

export function BestSellersSection({ products }: { products: ProductWithRating[] }) {
  return (
    <section className={styles.section} data-home-snap aria-labelledby="best-sellers-heading">
      <span className={styles.corner} aria-hidden="true" />
      <span className={styles.corner} aria-hidden="true" />
      <div className={styles.content}>
        <h2 className={styles.heading} id="best-sellers-heading">
          <Link href="/shop?bestsellers=1">
            <Crown aria-hidden="true" />
            <span>Best <em>Sellers</em></span>
          </Link>
        </h2>
        {products.length > 0
          ? <SellerRail products={products.slice(0, 16)} />
          : <p className={styles.empty}>Check back for our best sellers.</p>}
      </div>
    </section>
  );
}
