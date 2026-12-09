"use client";

import React from "react";
import { motion } from "framer-motion";
import type { ProductWithRating } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export function FeaturedShowcaseClient({
  products,
}: {
  products: ProductWithRating[];
}) {
  const displayed = products.filter((product) => product.isFeatured).slice(0, 8);

  return (
    <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {displayed.map((product, index) => (
        <motion.div
          key={product.slug}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.45,
            delay: index * 0.04,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  );
}
