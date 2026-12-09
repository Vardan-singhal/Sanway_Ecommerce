import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#F2FBF7]/60 px-4 py-16">
      <div className="max-w-md text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#EA580C]">
          404 · Page Not Found
        </span>
        <h1 className="mt-4 font-display text-4xl font-semibold text-[#064E3B]">
          This page could not be found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5B6B64]">
          The appliance or page you’re looking for may have moved. Explore our complete SANWAY product catalog below.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl border border-[#047857] bg-white px-5 py-2.5 text-sm font-semibold text-[#047857] hover:bg-[#F2FBF7]"
          >
            Back Home
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#EA580C]"
          >
            <span>Shop All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
