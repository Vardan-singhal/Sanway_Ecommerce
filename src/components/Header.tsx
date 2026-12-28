"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Factory,
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  User,
  X,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SANWAY_BRAND } from "@/data/brand";
import type { ProductWithRating } from "@/lib/catalog";

const NAV_LINKS: readonly { label: string; href: string; dropdown?: "products" | "categories" }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/shop", dropdown: "products" },
  { label: "Categories", href: "/categories", dropdown: "categories" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
  { label: "OEM", href: "/manufacturing" },
];

const MEGA_CATEGORIES = [
  {
    name: "Mixer Grinders",
    href: "/category/mixer-grinder",
    image: "/images/sanway/categories/mixer-grinder.jpg",
    subtitle: "Classic, Magic, Crush Pro, Royal & more",
    badge: "9 Models",
  },
  {
    name: "Juice Mixers",
    href: "/category/juice-mixer",
    image: "/images/sanway/categories/juice-mixer.jpg",
    subtitle: "Coco, Dio & Turbo Jet extraction series",
    badge: "5 Models",
  },
  {
    name: "Hand Blenders",
    href: "/category/hand-blender",
    image: "/images/sanway/categories/hand-blender.jpg",
    subtitle: "Ergonomic stick blending for everyday prep",
    badge: "Stick Series",
  },
  {
    name: "Electric Kettles",
    href: "/category/electric-kettle",
    image: "/images/sanway/categories/electric-kettle.jpg",
    subtitle: "Brushed stainless steel rapid heating",
    badge: "Rapid Boil",
  },
  {
    name: "Immersion Rods",
    href: "/category/immersion-rod",
    image: "/images/sanway/categories/immersion-rod.jpg",
    subtitle: "ISI-marked reliable water heating coils",
    badge: "ISI Marked",
  },
];

type HeaderPanel = "all-categories" | "products" | "categories" | "search" | "mobile";

const NAV_POPOVER = "absolute left-0 top-full z-10 mt-2 min-w-56 rounded-xl border border-sanway-border bg-white p-2 text-sanway-ink shadow-xl";

function HeaderCategoryLinks({ onNavigate, productLinks = false }: { onNavigate: () => void; productLinks?: boolean }) {
  return (
    <ul>
      <li>
        <Link href={productLinks ? "/shop" : "/categories"} onClick={onNavigate} className="block rounded-lg px-3 py-2 text-sm font-bold text-sanway-emerald hover:bg-sanway-soft">
          {productLinks ? "Shop all products" : "Browse all categories"}
        </Link>
      </li>
      {MEGA_CATEGORIES.map((category) => (
        <li key={category.href}>
          <Link href={productLinks ? "/shop?category=" + category.href.replace("/category/", "") : category.href} onClick={onNavigate} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-sanway-soft hover:text-sanway-emerald">
            {category.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function CategoryMegaMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  return (
    <div id="header-categories" hidden={!open} className="absolute inset-x-0 top-full rounded-b-[20px] border border-sanway-border bg-white text-sanway-ink shadow-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-6 px-8 py-7">
        <div className="col-span-9 grid grid-cols-5 gap-4">
          {MEGA_CATEGORIES.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              onClick={onNavigate}
              className="group rounded-2xl border border-sanway-border bg-sanway-pearl/60 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-sanway-tangerine/60 hover:bg-white hover:shadow-lg"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white p-2.5 border border-sanway-pearl">
                <span className="absolute right-2 top-2 z-10 rounded-full bg-sanway-tangerine-soft border border-sanway-tangerine-border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-sanway-tangerine-hover">
                  {cat.badge}
                </span>
                <Image
                  src={cat.image}
                  alt=""
                  width={180}
                  height={180}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-108"
                />
              </div>
              <h4 className="mt-3 text-sm font-semibold text-sanway-ink group-hover:text-sanway-emerald">
                {cat.name}
              </h4>
              <p className="mt-0.5 text-[11px] leading-snug text-sanway-muted">
                {cat.subtitle}
              </p>
            </Link>
          ))}
        </div>

        <div className="col-span-3 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-sanway-dark to-sanway-emerald p-6 text-white shadow-lg">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sanway-tangerine/20 border border-sanway-tangerine/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-sanway-tangerine-border">
              OEM & Direct Factory
            </span>
            <h4 className="mt-3 font-display text-2xl font-semibold text-white">
              Custom Appliance Manufacturing
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-sanway-pearl">
              Partner with MRP Home Appliances Pvt. Ltd. for custom branding, colourways, and bulk distribution.
            </p>
          </div>
          <div className="mt-5 flex flex-col gap-2.5">
            <Link
              href="/distributor-enquiry"
              onClick={onNavigate}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sanway-tangerine px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sanway-tangerine-hover"
            >
              <span>Distributor / OEM Enquiry</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/categories"
              onClick={onNavigate}
              className="text-center text-xs font-semibold text-sanway-pearl hover:text-white"
            >
              Browse All 16 Models →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, wishlistCount, openCart, hydrated } = useStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<{ query: string; products: ProductWithRating[] } | null>(null);
  const [panel, setPanel] = useState<HeaderPanel | null>(null);
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const trimmedQuery = searchQuery.trim();
  const suggestions = searchResult?.query === trimmedQuery ? searchResult.products : null;
  const mobileMenuOpen = panel === "mobile";

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setPanel(null);
  }

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const root = document.documentElement;
    const updateHeight = () => {
      root.style.setProperty("--site-header-height", `${header.getBoundingClientRect().height}px`);
    };
    const observer = new ResizeObserver(updateHeight);
    updateHeight();
    observer.observe(header);

    return () => {
      observer.disconnect();
      root.style.removeProperty("--site-header-height");
    };
  }, []);

  useEffect(() => {
    if (!panel || panel === "mobile") return;
    const closeOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest("[data-header-panel]")) {
        setPanel(null);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [panel]);

  useEffect(() => {
    if (mobileMenuOpen) mobileCloseRef.current?.focus();
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!trimmedQuery) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/products?q=" + encodeURIComponent(trimmedQuery), {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Product search failed");
        const data = await response.json();
        if (!controller.signal.aborted) {
          setSearchResult({ query: trimmedQuery, products: (data.products || []).slice(0, 5) });
        }
      } catch {
        if (!controller.signal.aborted) {
          setSearchResult({ query: trimmedQuery, products: [] });
        }
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [trimmedQuery]);

  const closePanel = () => setPanel(null);

  const togglePanel = (next: HeaderPanel) => {
    setPanel((current) => current === next ? null : next);
  };

  const handleEscape = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape" || !panel) return;
    event.preventDefault();
    headerRef.current?.querySelector<HTMLElement>('[data-header-trigger="' + panel + '"]')?.focus();
    closePanel();
  };

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    closePanel();
    router.push(trimmedQuery ? "/shop?q=" + encodeURIComponent(trimmedQuery) : "/shop");
  };

  return (
    <header ref={headerRef} onKeyDown={handleEscape} className="sticky top-0 z-50 w-full">
      {/* Seamless scrolling announcement bar */}
      <div className="announcement-bar overflow-hidden border-b border-sanway-emerald-light/20 bg-sanway-dark text-white" role="region" aria-label="SANWAY announcements">
        <div className="announcement-track flex w-max flex-nowrap" style={{ display: "flex", width: "max-content", flexWrap: "nowrap" }}>
          {[0, 1].map((copy) => (
            <div key={copy} className="announcement-group flex shrink-0 items-center whitespace-nowrap text-[11px] sm:text-xs" style={{ display: "flex", flexShrink: 0, alignItems: "center", gap: "3rem", padding: "0.125rem 1.5rem", minWidth: "100vw" }} aria-hidden={copy === 1 ? true : undefined}>
              <span className="inline-flex items-center gap-2 font-medium text-sanway-pearl">
                <span className="h-2 w-2 shrink-0 rounded-full bg-sanway-tangerine" />
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-sanway-pearl" />
                40+ Years of Manufacturing Heritage &middot; ISO 9002 Quality Systems
              </span>
              <span className="inline-flex items-center gap-2 text-sanway-pearl">
                <Factory className="h-3.5 w-3.5 shrink-0 text-sanway-tangerine" />
                In-House Copper Motor Winding & Precision Moulding
              </span>
              <a href={SANWAY_BRAND.contact.phoneHref} tabIndex={copy === 1 ? -1 : undefined} className="inline-flex items-center gap-2 font-medium text-sanway-pearl transition-colors hover:text-sanway-tangerine-border">
                <Phone className="h-3.5 w-3.5 shrink-0 text-sanway-tangerine" />
                <span>Support: {SANWAY_BRAND.contact.phoneDisplay}</span>
              </a>
              <Link href="/distributor-enquiry" tabIndex={copy === 1 ? -1 : undefined} className="inline-flex items-center gap-1.5 rounded-full border border-sanway-tangerine/40 bg-sanway-tangerine/15 px-3 py-0.5 font-semibold text-sanway-tangerine-border transition-colors hover:bg-sanway-tangerine hover:text-white">
                <Sparkles className="h-3 w-3 shrink-0" />
                <span>OEM & Distributor Enquiry</span>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full bg-linear-to-r from-white to-sanway-soft shadow-sm">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-3 py-1 sm:px-6 lg:min-h-13 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.9fr)_auto] lg:gap-x-[clamp(1rem,2.75vw,2.75rem)] lg:px-8 xl:pr-6">
          <Link href="/" onClick={closePanel} className="w-fit">
            <Image
              src="/images/sanway/logo.png"
              alt="SANWAY Home Appliances"
              width={785}
              height={175}
              className="h-auto w-[112px] sm:w-36 xl:w-44"
            />
          </Link>

          <div className="relative z-20 col-span-2 row-start-2 min-w-0 lg:col-span-1 lg:row-auto" data-header-panel>
            <form role="search" onSubmit={handleSearchSubmit} className="relative flex h-9 items-stretch rounded-full bg-[#fafafa] ring-1 ring-inset ring-[#064d37] focus-within:ring-2">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#064d37] lg:left-6 lg:h-[23px] lg:w-[23px]" />
              <input
                type="search"
                value={searchQuery}
                data-header-trigger="search"
                onFocus={() => setPanel("search")}
                onClick={() => setPanel("search")}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setPanel("search");
                }}
                placeholder="Search for products, categories and more..."
                aria-label="Search SANWAY appliances"
                className="min-w-0 flex-1 rounded-l-full bg-transparent pl-10 pr-2 text-sm text-sanway-ink outline-none placeholder:text-[#596865] lg:pl-[66px] lg:pr-4 lg:text-base"
              />
              <button type="submit" className="cursor-pointer rounded-r-full bg-[#f56900] px-4 text-sm font-bold text-white transition-colors hover:bg-[#d95400] lg:px-6 xl:min-w-[114px] xl:text-lg">
                Search
              </button>
            </form>

            {/* Live Search Suggestions */}
            <AnimatePresence>
              {panel === "search" && suggestions && trimmedQuery && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-sanway-border bg-white shadow-2xl z-50"
                >
                  {suggestions.length === 0 ? (
                    <div className="px-4 py-4 text-sm text-sanway-muted">
                      No exact model match for &ldquo;{searchQuery}&rdquo;.{" "}
                      <Link
                        href={`/shop?q=${encodeURIComponent(searchQuery)}`}
                        onClick={closePanel}
                        className="font-semibold text-sanway-tangerine underline"
                      >
                        Browse all appliances
                      </Link>
                    </div>
                  ) : (
                    <ul>
                      {suggestions.map((item) => (
                        <li
                          key={item.slug}
                          className="border-b border-sanway-pearl last:border-none"
                        >
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={closePanel}
                            className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-sanway-pearl"
                          >
                            <Image
                              src={item.imageUrl}
                              alt=""
                              width={44}
                              height={44}
                              className="h-11 w-11 rounded-lg border border-sanway-border bg-white object-contain p-1"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="truncate text-sm font-semibold text-sanway-ink">
                                {item.name}
                              </p>
                              <p className="text-xs text-sanway-muted">
                                <span className="font-semibold text-sanway-emerald">
                                  {item.modelCode}
                                </span>{" "}
                                · {item.categorySlug.replace("-", " ")}
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 text-sanway-tangerine" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="col-start-2 row-start-1 flex items-center gap-2 text-[#171b19] sm:gap-4 lg:col-start-3 lg:gap-3 lg:border-l lg:border-sanway-border lg:pl-4 xl:gap-[clamp(1rem,2.55vw,2.5rem)] xl:pl-[clamp(1.5rem,3.1vw,3.125rem)]">
            <Link href="/account" onClick={closePanel} aria-label="Account" className="inline-flex h-9 items-center gap-2 rounded-md px-1 text-sm font-bold transition-colors hover:text-sanway-emerald lg:px-0">
              <User aria-hidden="true" className="h-[22px] w-[22px] text-[#064d37] xl:h-7 xl:w-7" strokeWidth={1.8} />
              <span className="hidden xl:inline">Account</span>
            </Link>

            <Link href="/wishlist" onClick={closePanel} aria-label={hydrated && wishlistCount > 0 ? "Wishlist, " + wishlistCount + " items" : "Wishlist"} className="relative inline-flex h-9 items-center gap-2 rounded-md px-1 text-sm font-bold transition-colors hover:text-sanway-emerald lg:px-0">
              <Heart aria-hidden="true" className="h-[22px] w-[22px] xl:h-7 xl:w-7" strokeWidth={1.8} />
              <span className="hidden xl:inline">Wishlist</span>
              {hydrated && wishlistCount > 0 && (
                <span aria-hidden="true" className="absolute -right-1 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f56900] px-1 text-[10px] font-bold text-white xl:static">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => {
                closePanel();
                openCart();
              }}
              aria-label={"Shopping cart, " + (hydrated ? cartCount : 0) + " items"}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-[#005338] px-2.5 text-sm font-bold text-white transition-colors hover:bg-sanway-deep sm:px-3 xl:min-w-[130px] xl:justify-center"
            >
              <ShoppingCart aria-hidden="true" className="h-5 w-5 xl:h-6 xl:w-6" strokeWidth={1.8} />
              <span className="hidden sm:inline">Cart</span>
              <span aria-hidden="true" className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#f56900] px-1.5 text-xs xl:h-6 xl:min-w-6 xl:text-sm">
                {hydrated ? cartCount : 0}
              </span>
            </button>
          </div>
        </div>

        <nav aria-label="Primary navigation" className="relative flex min-h-9.5 items-center justify-between gap-2 bg-[#005338] px-3 text-white sm:px-6 lg:justify-start lg:gap-0 lg:px-8">
          <div className="relative shrink-0" data-header-panel>
            <button
              type="button"
              data-header-trigger="all-categories"
              aria-controls="header-all-categories"
              aria-expanded={panel === "all-categories"}
              onClick={() => togglePanel("all-categories")}
              className="inline-flex h-8 cursor-pointer items-center justify-center gap-2 rounded-full bg-white/15 px-4 text-sm font-bold text-white transition-colors hover:bg-white/25 lg:min-w-[180px] lg:gap-3 xl:min-w-[240px] xl:gap-4 xl:text-base"
            >
              <Menu aria-hidden="true" className="h-5 w-5 lg:h-6 lg:w-6" />
              All Categories
              <ChevronDown aria-hidden="true" className={panel === "all-categories" ? "h-4 w-4 rotate-180" : "h-4 w-4"} />
            </button>
            <div id="header-all-categories" hidden={panel !== "all-categories"} className={NAV_POPOVER}>
              <HeaderCategoryLinks onNavigate={closePanel} />
            </div>
          </div>
          <span aria-hidden="true" className="mx-5 hidden h-6 w-px shrink-0 bg-white/55 lg:block xl:ml-10 xl:mr-16" />

          <ul className="hidden items-center gap-x-[clamp(1.25rem,4.1vw,4.125rem)] lg:flex">
            {NAV_LINKS.map((link) => {
              const { dropdown } = link;
              const isCurrent = pathname === link.href;
              const active = isCurrent || (link.href !== "/" && pathname.startsWith(link.href + "/")) ||
                (dropdown === "categories" && pathname.startsWith("/category/")) ||
                (dropdown === "products" && pathname.startsWith("/product/"));

              const linkStyle = "relative inline-flex h-9.5 items-center gap-1.5 whitespace-nowrap text-sm font-bold transition-colors hover:text-[#ff8a36] xl:text-base " +
                (active ? "text-[#ff8a36] after:absolute after:inset-x-[-7px] after:bottom-1 after:h-[3px] after:rounded-full after:bg-[#ff750b]" : "text-white");

              return (
                <li key={link.href} className={dropdown === "products" ? "relative" : undefined} data-header-panel={dropdown ? true : undefined}>
                  {dropdown ? (
                    <button
                      type="button"
                      data-header-trigger={dropdown}
                      aria-expanded={panel === dropdown}
                      aria-controls={"header-" + dropdown}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => togglePanel(dropdown)}
                      className={linkStyle + " cursor-pointer"}
                    >
                      {link.label}
                      <ChevronDown aria-hidden="true" className={panel === dropdown ? "h-4 w-4 rotate-180" : "h-4 w-4"} strokeWidth={2.5} />
                    </button>
                  ) : (
                    <Link href={link.href} aria-current={isCurrent ? "page" : undefined} onClick={closePanel} className={linkStyle}>
                      {link.label}
                    </Link>
                  )}

                  {dropdown === "products" && (
                    <div id="header-products" hidden={panel !== "products"} className={NAV_POPOVER}>
                      <HeaderCategoryLinks onNavigate={closePanel} productLinks />
                    </div>
                  )}

                  {dropdown === "categories" && (
                    <CategoryMegaMenu open={panel === "categories"} onNavigate={closePanel} />
                  )}
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            data-header-trigger="mobile"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setPanel("mobile")}
            className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-bold text-white hover:bg-white/15 lg:hidden"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
            Menu
          </button>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[90] flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePanel}
              className="fixed inset-0 bg-sanway-dark/50 backdrop-blur-xs"
            />

            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-xs flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-sanway-border bg-sanway-pearl px-5 py-4">
                <Image
                  src="/images/sanway/logo.png"
                  alt="SANWAY"
                  width={785}
                  height={175}
                  className="h-7 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={closePanel}
                  ref={mobileCloseRef}
                  aria-label="Close navigation menu"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-sanway-border bg-white text-sanway-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-4">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={closePanel}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-sanway-ink hover:bg-sanway-pearl hover:text-sanway-emerald"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-sanway-tangerine" />
                      </Link>
                      {link.dropdown === "categories" && (
                        <ul className="mb-2 ml-3 border-l border-sanway-border pl-3">
                          {MEGA_CATEGORIES.map((category) => (
                            <li key={category.href}>
                              <Link href={category.href} onClick={closePanel} className="block rounded-lg px-3 py-2 text-xs text-sanway-dark hover:bg-sanway-pearl">
                                {category.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-sanway-border bg-sanway-pearl p-4 text-xs text-sanway-muted">
                <p className="font-semibold text-sanway-emerald">Customer & OEM Support</p>
                <p className="mt-1">{SANWAY_BRAND.contact.phoneDisplay}</p>
                <p>{SANWAY_BRAND.contact.email}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
