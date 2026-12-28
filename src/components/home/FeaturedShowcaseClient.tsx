"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Eye, Flame, Heart, Leaf, ShieldCheck, ShoppingCart, Zap } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { ProductWithRating } from "@/lib/catalog";
import styles from "./NewArrivalsSection.module.css";

const highlights = [
  { Icon: Zap, first: "Latest", second: "Technology" },
  { Icon: ShieldCheck, first: "Trusted", second: "Quality" },
  { Icon: Leaf, first: "Everyday", second: "Convenience" },
];

function ArrivalCard({ product, category }: { product: ProductWithRating; category: string }) {
  const { addToCart, hydrated, isInWishlist, openQuickView, toggleWishlist } = useStore();
  const wishlisted = hydrated && isInWishlist(product.slug);
  const href = `/product/${product.slug}`;

  return (
    <article className={styles.card}>
      <div className={styles.stage} data-category={product.categorySlug}>
        <div className={styles.badges}>
          <span>{product.modelCode}</span>
          {product.isBestseller && <span className={styles.popular}><Flame aria-hidden="true" />Popular</span>}
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            aria-label={`${wishlisted ? "Remove" : "Add"} ${product.name} ${wishlisted ? "from" : "to"} wishlist`}
            aria-pressed={wishlisted}
            onClick={() => toggleWishlist(product)}
          >
            <Heart aria-hidden="true" fill={wishlisted ? "currentColor" : "none"} />
          </button>
          <button type="button" aria-label={`Quick view ${product.name}`} onClick={() => openQuickView(product)}>
            <Eye aria-hidden="true" />
          </button>
        </div>
        <div aria-hidden="true" className={styles.pedestal} />
        <Image
          className={styles.photo}
          src={product.imageUrl}
          alt=""
          fill
          sizes="(min-width: 901px) 20vw, (min-width: 561px) 38vw, 75vw"
        />
      </div>

      <div className={styles.details}>
        <p className={styles.category}>{category}</p>
        <h3 title={product.name}>{product.name}</h3>
        <p className={styles.description}>{product.shortDescription}</p>
        <div className={styles.links}>
          <Link href={href} aria-label={`Details for ${product.name}`}>Details <ArrowUpRight aria-hidden="true" /></Link>
          <button
            type="button"
            aria-label={product.availability === "IN_STOCK" ? `Add ${product.name} to cart` : `${product.name} is unavailable`}
            disabled={product.availability !== "IN_STOCK"}
            onClick={() => addToCart(product)}
          >
            <ShoppingCart aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

function pageOffsets(rail: HTMLUListElement) {
  const perPage = Number(getComputedStyle(rail).getPropertyValue("--cards-per-page")) || 1;
  const limit = rail.scrollWidth - rail.clientWidth;
  const railLeft = rail.getBoundingClientRect().left;
  const inset = parseFloat(getComputedStyle(rail).paddingLeft);

  return Array.from(rail.children).filter((_, index) => index % perPage === 0).map(card => (
    Math.min(limit, Math.max(0, card.getBoundingClientRect().left - railLeft + rail.scrollLeft - inset))
  ));
}

export function FeaturedShowcaseClient({ products, categoryNames }: {
  products: ProductWithRating[];
  categoryNames: Record<string, string>;
}) {
  const railRef = useRef<HTMLUListElement>(null);
  const [{ active, count }, setPagination] = useState({ active: 0, count: Math.ceil(products.length / 4) });

  function updatePagination(rail: HTMLUListElement) {
    const offsets = pageOffsets(rail);
    const active = offsets.reduce((closest, offset, index) => (
      Math.abs(offset - rail.scrollLeft) < Math.abs(offsets[closest] - rail.scrollLeft) ? index : closest
    ), 0);
    setPagination(current => current.active === active && current.count === offsets.length
      ? current
      : { active, count: offsets.length });
  }

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(() => updatePagination(rail));
    observer.observe(rail);
    return () => observer.disconnect();
  }, [products.length]);

  function goToPage(page: number) {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollTo({
      left: pageOffsets(rail)[page],
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section className={styles.section} data-home-snap aria-labelledby="new-arrivals-heading">
      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Just Launched</p>
            <h2 id="new-arrivals-heading">New <em>Arrivals</em></h2>
            <p className={styles.summary}>Discover the latest additions to our range — innovative, reliable, and designed for modern kitchens.</p>
          </div>
          <ul className={styles.highlights}>
            {highlights.map(({ Icon, first, second }) => (
              <li key={first}>
                <span className={styles.highlightIcon}><Icon aria-hidden="true" /></span>
                <span>{first}<br />{second}</span>
              </li>
            ))}
          </ul>
          <Link href="/shop" className={styles.shop}>See all products <ArrowRight aria-hidden="true" /></Link>
        </header>

        {products.length > 0 ? (
          <>
            <ul
              ref={railRef}
              id="new-arrivals-products"
              className={styles.rail}
              aria-label="Newest SANWAY appliances"
              onScroll={event => updatePagination(event.currentTarget)}
            >
              {products.map(product => (
                <li key={product.slug}>
                  <ArrivalCard product={product} category={categoryNames[product.categorySlug] ?? product.categorySlug.replaceAll("-", " ")} />
                </li>
              ))}
            </ul>
            {count > 1 && (
              <div className={styles.pagination} role="group" aria-label="New Arrivals pages">
                {Array.from({ length: count }, (_, page) => (
                  <button
                    key={page}
                    type="button"
                    aria-label={`New Arrivals page ${page + 1} of ${count}`}
                    aria-controls="new-arrivals-products"
                    aria-current={active === page ? "true" : undefined}
                    onClick={() => goToPage(page)}
                  />
                ))}
              </div>
            )}
          </>
        ) : <p className={styles.empty}>Check back for new appliances.</p>}
      </div>
    </section>
  );
}
