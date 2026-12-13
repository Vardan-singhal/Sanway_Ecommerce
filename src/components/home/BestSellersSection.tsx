"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CookingPot,
  Eye,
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

function BestSellerCard({ product }: { product: ProductWithRating }) {
  const { addToCart, hydrated, isInWishlist, openQuickView, toggleWishlist } = useStore();
  const wishlisted = hydrated && isInWishlist(product.slug);
  const href = `/product/${product.slug}`;
  const { priceInr, discountPriceInr, averageRating, reviewCount } = product;
  const salePrice = priceInr !== null && priceInr > 0 && discountPriceInr !== null && discountPriceInr < priceInr
    ? discountPriceInr
    : null;
  const currentPrice = salePrice ?? priceInr;
  const discount = salePrice !== null && priceInr ? Math.round((1 - salePrice / priceInr) * 100) : 0;

  return (
    <article className={styles.card}>
      <div className={styles.stage}>
        <div className={styles.badges}>
          <span>{product.modelCode}</span>
          <span>Bestseller</span>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={wishlisted}
            onClick={() => toggleWishlist(product)}
          >
            <Heart aria-hidden="true" className={wishlisted ? "fill-current" : undefined} />
          </button>
          <button type="button" aria-label={`Quick view ${product.name}`} onClick={() => openQuickView(product)}>
            <Eye aria-hidden="true" />
          </button>
        </div>
        <Link href={href} className={styles.photo} aria-label={product.name}>
          <Image
            src={product.imageUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 19vw, (min-width: 640px) 40vw, 70vw"
          />
        </Link>
      </div>
      <div className={styles.details}>
        <h3><Link href={href}>{product.name}</Link></h3>
        <p className={styles.description}>{product.shortDescription}</p>
        {averageRating !== null && reviewCount > 0 && (
          <p className={styles.rating}>
            <Star aria-hidden="true" />
            <span>{averageRating.toFixed(1)} ({reviewCount.toLocaleString("en-IN")})</span>
          </p>
        )}
        <div className={styles.price}>
          {currentPrice === null ? (
            <p>Price on request</p>
          ) : (
            <>
              <strong>{formatPrice.format(currentPrice)}</strong>
              {salePrice !== null && priceInr !== null && (
                <>
                  <del>{formatPrice.format(priceInr)}</del>
                  {discount > 0 && <span>{discount}% Off</span>}
                </>
              )}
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

function getCarouselMetrics(rail: HTMLUListElement) {
  const [first, second] = Array.from(rail.children);
  const step = first && second ? Math.max(1, second.getBoundingClientRect().left - first.getBoundingClientRect().left) : 1;
  const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
  return { step, maxScroll, last: Math.max(0, Math.ceil((maxScroll - 1) / step)) };
}

export function BestSellersSection({ products }: { products: ProductWithRating[] }) {
  const railRef = useRef<HTMLUListElement>(null);
  const [carousel, setCarousel] = useState({ active: 0, last: 0 });

  function updatePosition(rail: HTMLUListElement) {
    const { step, maxScroll, last } = getCarouselMetrics(rail);
    const active = rail.scrollLeft >= maxScroll - 1 ? last : Math.max(0, Math.min(last, Math.round(rail.scrollLeft / step)));
    setCarousel((current) => current.active === active && current.last === last ? current : { active, last });
  }

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(() => updatePosition(rail));
    observer.observe(rail);
    if (rail.firstElementChild) observer.observe(rail.firstElementChild);
    return () => observer.disconnect();
  }, [products.length]);

  function showPosition(index: number) {
    const rail = railRef.current;
    if (!rail) return;
    const { step, maxScroll } = getCarouselMetrics(rail);
    rail.scrollTo({
      left: Math.min(maxScroll, Math.max(0, index) * step),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section className={styles.section} data-home-snap aria-labelledby="best-sellers-heading">
      <div className={styles.content}>
        <div className={styles.heading}>
          <CookingPot aria-hidden="true" className={styles.ornament} strokeWidth={1.5} />
          <p className={styles.eyebrow}>Customer Favorites</p>
          <h2 id="best-sellers-heading">Best <span>Sellers</span></h2>
          <p className={styles.intro}>Explore SANWAY&apos;s bestselling kitchen appliances.</p>
          <Link href="/shop?bestsellers=1" className={styles.browse}>
            View All Best Sellers <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        {products.length > 0 ? (
          <div className={styles.carousel}>
            <ul
              className={styles.rail}
              id="best-seller-cards"
              ref={railRef}
              aria-label="Bestselling products"
              onScroll={(event) => updatePosition(event.currentTarget)}
            >
              {products.map((product) => (
                <li key={product.slug} className={styles.slide}><BestSellerCard product={product} /></li>
              ))}
            </ul>

            {carousel.last > 0 && (
              <div className={styles.controls}>
                <button
                  type="button"
                  className={`${styles.arrow} ${styles.previous}`}
                  aria-label="Previous best sellers"
                  aria-controls="best-seller-cards"
                  disabled={carousel.active === 0}
                  onClick={() => showPosition(carousel.active - 1)}
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <div className={styles.dots} role="group" aria-label="Best seller carousel positions">
                  {Array.from({ length: carousel.last + 1 }, (_, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={`Show best sellers ${index + 1} of ${carousel.last + 1}`}
                      aria-current={index === carousel.active ? "true" : undefined}
                      aria-controls="best-seller-cards"
                      onClick={() => showPosition(index)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className={`${styles.arrow} ${styles.next}`}
                  aria-label="Next best sellers"
                  aria-controls="best-seller-cards"
                  disabled={carousel.active === carousel.last}
                  onClick={() => showPosition(carousel.active + 1)}
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <p className={styles.empty}>Check back for our best sellers.</p>
        )}
      </div>
    </section>
  );
}
