"use client";

import React, { useState, useEffect, useRef } from "react";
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
  ShoppingBag,
  User,
  X,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SANWAY_BRAND } from "@/data/brand";
import type { ProductWithRating } from "@/lib/catalog";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/shop" },
  { label: "Categories", href: "/categories", hasMegaMenu: true },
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

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, wishlistCount, openCart, hydrated } = useStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<ProductWithRating[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
    setShowSuggestions(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(trimmed)}`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions((data.products || []).slice(0, 5));
        }
      } catch {
        // ignore search error
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-sanway-dark">
      {/* Seamless scrolling announcement bar */}
      <div className="announcement-bar overflow-hidden border-b border-sanway-emerald-light/20 bg-sanway-dark text-white" role="region" aria-label="SANWAY announcements">
        <div className="announcement-track flex w-max flex-nowrap" style={{ display: "flex", width: "max-content", flexWrap: "nowrap" }}>
          {[0, 1].map((copy) => (
            <div key={copy} className="announcement-group flex shrink-0 items-center whitespace-nowrap text-[11px] sm:text-xs" style={{ display: "flex", flexShrink: 0, alignItems: "center", gap: "3rem", padding: "0.25rem 1.5rem", minWidth: "100vw" }} aria-hidden={copy === 1 ? true : undefined}>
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

      {/* Main Header Bar */}
      <div
        className={`relative border-b border-sanway-border bg-white backdrop-blur-xl transition-all duration-300 ${
          scrolled ? "shadow-[0_10px_30px_-15px_rgba(6,78,59,0.12)]" : ""
        }`}
      >
        <div className="flex w-full items-center justify-between gap-2 px-4 py-3.5 sm:gap-4 sm:px-6 lg:px-8">
          {/* Mobile Menu Trigger + Logo */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-sanway-border text-sanway-deep xl:hidden hover:bg-sanway-tangerine-border cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <img
                src="/images/sanway/logo.png"
                alt="SANWAY Home Appliances"
                className="h-auto w-28 sm:w-36 2xl:w-44 object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>
          </div>

        {/* Desktop navigation and categories dropdown */}
        <div
          className="hidden min-w-0 flex-1 xl:block"
          onMouseLeave={() => setMegaOpen(false)}
        >
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-center"
          >
            <ul className="flex items-center gap-0 2xl:gap-1">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href) ||
                      (link.label === "Categories" && pathname.startsWith("/category/")) ||
                      (link.label === "Products" && pathname.startsWith("/product/"));

                return (
                  <li
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => {
                      if (link.hasMegaMenu) setMegaOpen(true);
                      else setMegaOpen(false);
                    }}
                  >
                    <Link
                      href={link.href}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap px-2 py-3 text-[13px] 2xl:px-3 font-semibold tracking-wide transition-colors ${
                        active
                          ? "text-sanway-deep"
                          : "text-sanway-deep hover:text-sanway-deep"
                      }`}
                    >
                      <span>{link.label}</span>
                      {link.hasMegaMenu && (
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            megaOpen ? "rotate-180 text-sanway-dark" : ""
                          }`}
                        />
                      )}
                      {active && (
                        <motion.span
                          layoutId="sanwayActiveNav"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-sanway-emerald to-sanway-dark"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

          </nav>

          {/* Mega Menu Dropdown */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 right-0 top-full z-40 border-b border-sanway-border bg-white/98 backdrop-blur-xl shadow-2xl"
              >
                <div className="mx-auto grid max-w-7xl grid-cols-12 gap-6 px-8 py-7">
                  <div className="col-span-9 grid grid-cols-5 gap-4">
                    {MEGA_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        onClick={() => setMegaOpen(false)}
                        className="group rounded-2xl border border-sanway-border bg-sanway-pearl/60 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-sanway-tangerine/60 hover:bg-white hover:shadow-lg"
                      >
                        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white p-2.5 border border-sanway-pearl">
                          <span className="absolute right-2 top-2 z-10 rounded-full bg-sanway-tangerine-soft border border-sanway-tangerine-border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-sanway-tangerine-hover">
                            {cat.badge}
                          </span>
                          <img
                            src={cat.image}
                            alt={cat.name}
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
                        onClick={() => setMegaOpen(false)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sanway-tangerine px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sanway-tangerine-hover"
                      >
                        <span>Distributor / OEM Enquiry</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/shop"
                        onClick={() => setMegaOpen(false)}
                        className="text-center text-xs font-semibold text-sanway-pearl hover:text-white"
                      >
                        Browse All 16 Models →
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

          {/* Center Search Bar (Desktop & Tablet) */}
          <div ref={searchRef} className="relative hidden min-w-0 flex-1 max-w-xl md:block xl:w-56 xl:flex-none 2xl:w-72">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sanway-muted" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder="Search mixer grinders, juicers, kettles, model codes..."
                aria-label="Search SANWAY appliances"
                className="w-full rounded-xl border border-sanway-border bg-sanway-pearl/80 py-2.5 pl-10 pr-24 text-sm text-sanway-ink placeholder:text-sanway-muted transition-all focus:border-sanway-emerald focus:bg-white focus:ring-2 focus:ring-sanway-emerald/15 focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-sanway-tangerine px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-sanway-tangerine-hover cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Live Search Suggestions */}
            <AnimatePresence>
              {showSuggestions && searchQuery.trim().length > 0 && (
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
                        onClick={() => setShowSuggestions(false)}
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
                            onClick={() => setShowSuggestions(false)}
                            className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-sanway-pearl"
                          >
                            <img
                              src={item.imageUrl}
                              alt={item.name}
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

          {/* Right Action Icons */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <Link
              href="/account"
              aria-label="My Account"
              className="flex h-10 items-center gap-1.5 rounded-xl border border-transparent px-2.5 text-sm font-medium text-sanway-deep transition-all hover:border-sanway-border hover:bg-sanway-pearl hover:text-sanway-emerald"
            >
              <User className="h-5 w-5" />
              <span className="hidden min-[1800px]:inline">Account</span>
            </Link>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-10 items-center gap-1.5 rounded-xl border border-transparent px-2.5 text-sm font-medium text-sanway-deep transition-all hover:border-sanway-tangerine-border hover:bg-sanway-tangerine-soft hover:text-sanway-tangerine-hover"
            >
              <Heart className="h-5 w-5" />
              <span className="hidden min-[1800px]:inline">Wishlist</span>
              {hydrated && wishlistCount > 0 && (
                <span className="absolute right-1 top-1 min-[1800px]:static flex h-4 min-w-[16px] items-center justify-center rounded-full bg-sanway-tangerine px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label="Shopping Cart"
              className="relative flex h-10 items-center gap-2 rounded-xl bg-sanway-emerald px-2.5 text-sm sm:px-4 font-semibold text-white shadow-xs transition-all hover:bg-sanway-dark hover:shadow-md cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-md bg-sanway-tangerine px-1.5 text-xs font-bold text-white">
                {hydrated ? cartCount : 0}
              </span>
            </button>
          </div>
        </div>


      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[90] flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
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
                <img
                  src="/images/sanway/logo.png"
                  alt="SANWAY"
                  className="h-7 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-sanway-border bg-white text-sanway-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="border-b border-sanway-pearl p-4">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sanway-muted" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search SANWAY products..."
                    className="w-full rounded-xl border border-sanway-border bg-sanway-pearl py-2.5 pl-9 pr-3 text-sm text-sanway-ink focus:border-sanway-emerald focus:bg-white focus:outline-none"
                  />
                </form>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-4">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-sanway-ink hover:bg-sanway-pearl hover:text-sanway-emerald"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-sanway-tangerine" />
                      </Link>
                      {link.hasMegaMenu && (
                        <ul className="mb-2 ml-3 border-l border-sanway-border pl-3">
                          {MEGA_CATEGORIES.map((category) => (
                            <li key={category.href}>
                              <Link href={category.href} onClick={() => setMobileMenuOpen(false)} className="block rounded-lg px-3 py-2 text-xs text-sanway-dark hover:bg-sanway-pearl">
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
