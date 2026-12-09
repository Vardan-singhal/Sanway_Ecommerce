import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Kitchen inspiration, appliance care and updates from SANWAY.",
};

export default function BlogPage() {
  return (
    <div className="bg-[#E0F5EA]">
      <section className="bg-gradient-to-br from-[#022C22] via-[#064E3B] to-[#047857] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">The SANWAY Journal</p>
          <h1 className="mt-3 font-display text-4xl text-[#ECFDF5] sm:text-6xl">Stories for Everyday Living</h1>
          <p className="mt-4 max-w-xl text-[#A7F3D0]">Kitchen inspiration, appliance care and a closer look at how we make the essentials you rely on.</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#047857]">Coming soon</p>
        <h2 className="mt-3 font-display text-4xl text-[#064E3B]">Fresh ideas are on their way.</h2>
        <p className="mt-4 text-[#5B6B64]">Our first stories will be here soon. In the meantime, discover the SANWAY appliance collection.</p>
        <Link href="/shop" className="mt-7 inline-flex rounded-xl bg-[#047857] px-6 py-3 text-sm font-semibold text-white hover:bg-[#064E3B]">Explore Products</Link>
      </section>
    </div>
  );
}
