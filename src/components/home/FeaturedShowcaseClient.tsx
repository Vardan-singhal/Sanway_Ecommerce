"use client";

import React, { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductWithRating } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

const FILTER_TABS = [
  { id: "all", label: "All Featured" },
  { id: "mixer-grinder", label: "Mixer Grinders" },
  { id: "juice-mixer", label: "Juice Mixers" },
  { id: "essentials", label: "Kettles, Blenders & Rods" },
];

export function FeaturedShowcaseClient({
  products,
}: {
  products: ProductWithRating[];
}) {
  const [activeTab, setActiveTab] = useState("all");

  const displayed = useMemo(() => {
    if (activeTab === "all") {
      return products.filter((p) => p.isFeatured).slice(0, 8);
    }
    if (activeTab === "essentials") {
      return products
        .filter((p) =>
          ["electric-kettle", "hand-blender", "immersion-rod"].includes(
            p.categorySlug
          )
        )
        .slice(0, 8);
    }
    return products
      .filter((p) => p.categorySlug === activeTab)
      .slice(0, 8);
  }, [products, activeTab]);

  return (
    <div>
      {/* Animated Category Pills */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-colors sm:text-sm cursor-pointer ${
                isActive
                  ? "text-white"
                  : "border border-[#D1FAE5] bg-white text-[#111C18] hover:border-[#F97316]/60 hover:text-[#047857]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="sanwayFeaturedTabPill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#047857] to-[#064E3B] shadow-sm"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                )}
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Product Grid */}
      <motion.div
        layout
        className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {displayed.map((product, i) => (
            <motion.div
              key={product.slug}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{
                duration: 0.45,
                delay: i * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
