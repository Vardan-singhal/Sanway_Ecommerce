import React from "react";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-10 w-64 rounded-xl skeleton-shimmer" />
      <div className="mt-4 h-5 w-96 max-w-full rounded-xl skeleton-shimmer" />
      <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div
            key={i}
            className="h-80 rounded-2xl border border-sanway-border skeleton-shimmer"
          />
        ))}
      </div>
    </div>
  );
}
