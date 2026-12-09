import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllCategories } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Appliance Categories",
  description: "Explore SANWAY mixer grinders, juice mixers, hand blenders, electric kettles and immersion rods.",
};

export default async function CategoriesPage() {
  const categories = await getAllCategories();
  return (
    <div className="bg-sanway-pearl">
      <section className="bg-gradient-to-br from-sanway-deep via-sanway-dark to-sanway-emerald py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sanway-tangerine-soft">Find your everyday essential</p>
          <h1 className="mt-3 font-display text-4xl text-sanway-pearl sm:text-6xl">Explore Our Categories</h1>
          <p className="mt-4 max-w-xl text-sanway-pearl">Thoughtfully engineered appliances for every corner of your home.</p>
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {categories.map((category) => (
          <Link key={category.slug} href={`/category/${category.slug}`} className="group overflow-hidden rounded-3xl border border-sanway-border bg-white p-5 transition-shadow hover:shadow-xl">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white">
              <img src={category.imageUrl} alt={category.name} className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <h2 className="font-display text-3xl text-sanway-dark">{category.name}</h2>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-sanway-emerald" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-sanway-muted">{category.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
