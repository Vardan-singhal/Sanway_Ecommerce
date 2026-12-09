import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-sanway-pearl/60 px-4 py-16">
      <div className="max-w-md text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sanway-tangerine-border bg-sanway-tangerine-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine-hover">
          404 · Page Not Found
        </span>
        <h1 className="mt-4 font-display text-4xl font-semibold text-sanway-dark">
          This page could not be found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-sanway-muted">
          The appliance or page you’re looking for may have moved. Explore our complete SANWAY product catalog below.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl border border-sanway-emerald bg-white px-5 py-2.5 text-sm font-semibold text-sanway-emerald hover:bg-sanway-pearl"
          >
            Back Home
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-xl bg-sanway-tangerine px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-sanway-tangerine-hover"
          >
            <span>Shop All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
