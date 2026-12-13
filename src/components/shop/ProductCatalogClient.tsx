"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Filter,
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
} from "lucide-react";
import type { CategoryRecord } from "@/db/schema";
import type { ProductWithRating } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { RevealUp, RevealLeft } from "@/components/MotionPrimitives";

interface ProductCatalogClientProps {
  products: ProductWithRating[];
  categories: CategoryRecord[];
  initialCategory?: string;
  initialQuery?: string;
  resetHref?: string;
  pageTitle: string;
  pageDescription: string;
  lockCategory?: boolean;
}

const ITEMS_PER_PAGE = 8;

export function ProductCatalogClient({
  products,
  categories,
  initialCategory = "all",
  initialQuery = "",
  resetHref = "/shop",
  pageTitle,
  pageDescription,
  lockCategory = false,
}: ProductCatalogClientProps) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("ALL");
  const [priceFilter, setPriceFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<string>("popular");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = products.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) {
        return false;
      }
      if (availabilityFilter !== "ALL" && p.availability !== availabilityFilter) {
        return false;
      }
      if (priceFilter === "PRICED_ONLY" && p.priceInr === null) {
        return false;
      }
      if (priceFilter === "UNDER_3000") {
        const eff = p.discountPriceInr ?? p.priceInr;
        if (eff === null || eff >= 3000) return false;
      }
      if (priceFilter === "3000_PLUS") {
        const eff = p.discountPriceInr ?? p.priceInr;
        if (eff === null || eff < 3000) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.modelCode} ${p.shortDescription} ${p.categorySlug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === "popular") {
        return (
          Number(b.isBestseller) - Number(a.isBestseller) ||
          Number(b.isFeatured) - Number(a.isFeatured)
        );
      }
      if (sortBy === "newest") {
        return b.id - a.id;
      }
      if (sortBy === "price-asc") {
        const pa = a.discountPriceInr ?? a.priceInr ?? Number.MAX_SAFE_INTEGER;
        const pb = b.discountPriceInr ?? b.priceInr ?? Number.MAX_SAFE_INTEGER;
        return pa - pb;
      }
      if (sortBy === "price-desc") {
        const pa = a.discountPriceInr ?? a.priceInr ?? -1;
        const pb = b.discountPriceInr ?? b.priceInr ?? -1;
        return pb - pa;
      }
      return 0;
    });

    return list;
  }, [
    products,
    selectedCategory,
    searchQuery,
    availabilityFilter,
    priceFilter,
    sortBy,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const resetFilters = () => {
    if (!lockCategory) setSelectedCategory("all");
    setSearchQuery("");
    setAvailabilityFilter("ALL");
    setPriceFilter("ALL");
    setSortBy("popular");
    setCurrentPage(1);
    if (!lockCategory && initialQuery) {
      router.push(resetHref);
    }
  };

  const FilterPanel = (
    <div className="space-y-6">
      {/* Search inside products */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-[0.12em] text-sanway-dark">
          Search Models
        </label>
        <div className="relative mt-2.5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sanway-muted" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Model name or code..."
            className="w-full rounded-xl border border-sanway-border bg-white py-2.5 pl-9 pr-3 text-sm text-sanway-ink focus:border-sanway-emerald focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter */}
      {!lockCategory && (
        <div className="border-t border-sanway-border pt-5">
          <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-sanway-dark">
            Categories
          </h3>
          <ul className="mt-3 space-y-1.5">
            <li>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setCurrentPage(1);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-all cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-sanway-emerald text-white shadow-xs"
                    : "text-sanway-ink hover:bg-sanway-pearl"
                }`}
              >
                <span>All Appliances</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    selectedCategory === "all"
                      ? "bg-sanway-tangerine text-white"
                      : "bg-sanway-pearl text-sanway-emerald"
                  }`}
                >
                  {products.length}
                </span>
              </button>
            </li>
            {categories.map((cat) => {
              const count = products.filter(
                (p) => p.categorySlug === cat.slug
              ).length;
              const active = selectedCategory === cat.slug;
              return (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                      setCurrentPage(1);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-sanway-emerald text-white shadow-xs"
                        : "text-sanway-ink hover:bg-sanway-pearl"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        active
                          ? "bg-sanway-tangerine text-white"
                          : "bg-sanway-pearl text-sanway-emerald"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Availability Filter */}
      <div className="border-t border-sanway-border pt-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-sanway-dark">
          Availability
        </h3>
        <div className="mt-3 space-y-2">
          {[
            { value: "ALL", label: "All Statuses" },
            { value: "IN_STOCK", label: "Available / In Stock" },
            { value: "MADE_TO_ORDER", label: "Made to Order (OEM)" },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 text-sm text-sanway-ink cursor-pointer"
            >
              <input
                type="radio"
                name="availability"
                checked={availabilityFilter === opt.value}
                onChange={() => {
                  setAvailabilityFilter(opt.value);
                  setCurrentPage(1);
                }}
                className="accent-sanway-tangerine"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="border-t border-sanway-border pt-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-sanway-dark">
          Pricing Filter
        </h3>
        <div className="mt-3 space-y-2">
          {[
            { value: "ALL", label: "All Models (Incl. Quote)" },
            { value: "PRICED_ONLY", label: "Configured Retail Price" },
            { value: "UNDER_3000", label: "Under ₹3,000" },
            { value: "3000_PLUS", label: "₹3,000 & Above" },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 text-sm text-sanway-ink cursor-pointer"
            >
              <input
                type="radio"
                name="priceFilter"
                checked={priceFilter === opt.value}
                onChange={() => {
                  setPriceFilter(opt.value);
                  setCurrentPage(1);
                }}
                className="accent-sanway-tangerine"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-sanway-tangerine-border bg-sanway-tangerine-soft px-4 py-2.5 text-xs font-bold text-sanway-tangerine-hover transition-colors hover:bg-sanway-tangerine hover:text-white cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>Reset Filters</span>
      </button>
    </div>
  );

  return (
    <div className="bg-sanway-pearl">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-sanway-border bg-gradient-to-br from-sanway-deep via-sanway-dark to-sanway-emerald py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-sanway-emerald-light/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
              SANWAY Product Collection
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-sanway-pearl sm:text-4xl lg:text-5xl">
              {pageTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sanway-pearl sm:text-base">
              {pageDescription}
            </p>
          </RevealUp>
        </div>
      </section>

      {/* Main Catalog Grid + Sidebar */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <RevealLeft className="sticky top-32 rounded-3xl border border-sanway-border bg-sanway-pearl/60 p-6 shadow-2xs">
              <div className="mb-4 flex items-center gap-2 border-b border-sanway-border pb-3">
                <SlidersHorizontal className="h-4 w-4 text-sanway-tangerine" />
                <h2 className="font-sans text-sm font-bold text-sanway-dark">
                  Filter Appliances
                </h2>
              </div>
              {FilterPanel}
            </RevealLeft>
          </aside>

          {/* Product Area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <RevealUp>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sanway-border bg-sanway-pearl/70 px-5 py-3.5 shadow-2xs">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-sanway-border bg-white px-3.5 py-2 text-xs font-semibold text-sanway-emerald lg:hidden cursor-pointer"
                  >
                    <Filter className="h-3.5 w-3.5 text-sanway-tangerine" />
                    <span>Filters</span>
                  </button>
                  <p className="text-xs font-medium text-sanway-muted sm:text-sm">
                    Showing{" "}
                    <span className="font-bold text-sanway-emerald">
                      {filteredProducts.length}
                    </span>{" "}
                    {filteredProducts.length === 1 ? "appliance" : "appliances"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <label
                    htmlFor="sort-select"
                    className="text-xs font-medium text-sanway-muted hidden sm:inline"
                  >
                    Sort by:
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-xl border border-sanway-border bg-white px-3.5 py-2 text-xs font-semibold text-sanway-ink focus:border-sanway-emerald focus:outline-none sm:text-sm shadow-2xs"
                  >
                    <option value="popular">Popularity</option>
                    <option value="newest">Newest Models</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </RevealUp>

            {/* Product Grid (2 cols mobile, 3 cols desktop beside sidebar) */}
            {paginatedProducts.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-sanway-border bg-sanway-pearl/40 p-12 text-center">
                <h3 className="font-display text-2xl font-semibold text-sanway-dark">
                  No Matching Appliances Found
                </h3>
                <p className="mt-2 text-sm text-sanway-muted">
                  Try adjusting your search keywords or clearing active filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sanway-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-sanway-tangerine-hover cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Clear All Filters</span>
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {paginatedProducts.map((product, i) => (
                    <motion.div
                      key={product.slug}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.45,
                        delay: (i % 6) * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="rounded-xl border border-sanway-border bg-white px-4 py-2 text-xs font-semibold text-sanway-emerald disabled:opacity-40 hover:bg-sanway-pearl cursor-pointer"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`h-10 w-10 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        page === safePage
                          ? "bg-sanway-tangerine text-white shadow-xs"
                          : "border border-sanway-border bg-white text-sanway-ink hover:bg-sanway-pearl"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="rounded-xl border border-sanway-border bg-white px-4 py-2 text-xs font-semibold text-sanway-emerald disabled:opacity-40 hover:bg-sanway-pearl cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Drawer Filters */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-[85] flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-sanway-dark/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-xs flex-col bg-white p-6 shadow-2xl overflow-y-auto"
            >
              <div className="mb-5 flex items-center justify-between border-b border-sanway-border pb-3">
                <h2 className="font-sans text-base font-bold text-sanway-dark">
                  Filter Products
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="rounded-lg border border-sanway-border p-1.5 text-sanway-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {FilterPanel}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
