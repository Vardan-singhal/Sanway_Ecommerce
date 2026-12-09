import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ScrollProgressBar, BackToTopButton } from "@/components/MotionPrimitives";
import { SANWAY_BRAND } from "@/data/brand";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.sanwaymrp.com"),
  title: {
    default: "SANWAY | Home Appliances & OEM Mixer Grinder Manufacturer",
    template: "%s | SANWAY Home Appliances",
  },
  description:
    "Discover SANWAY home and kitchen appliances engineered by MRP Home Appliances Pvt. Ltd. Mixer Grinders, Juice Mixers, Hand Blenders, Electric Kettles, and Immersion Rods.",
  keywords: [
    "SANWAY",
    "SANWAY mixer grinder",
    "MRP Home Appliances",
    "OEM mixer grinder manufacturer India",
    "juice mixer grinder",
    "hand blender",
    "electric kettle",
    "immersion rod",
    "Sonipat home appliances manufacturer",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SANWAY Home Appliances",
    title: "SANWAY | Powering Every Kitchen. Elevating Every Moment.",
    description:
      "Thoughtfully engineered home appliances and vertically integrated OEM manufacturing from Sonipat, Haryana.",
    images: ["/images/sanway/products/mixer-grinder.jpeg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SANWAY - MRP Home Appliances Private Limited",
    url: "https://www.sanwaymrp.com",
    logo: "/images/sanway/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8860-950905",
      email: SANWAY_BRAND.contact.email,
      contactType: "customer service",
      areaServed: "IN",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "24/4/3, Nathupur Industrial Area",
      addressLocality: "Sonipat",
      addressRegion: "Haryana",
      postalCode: "131029",
      addressCountry: "IN",
    },
    sameAs: [SANWAY_BRAND.contact.facebook, SANWAY_BRAND.contact.instagram],
  };

  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#E0F5EA] text-[#111C18] antialiased selection:bg-[#FFF7ED] selection:text-[#EA580C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ScrollProgressBar />
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <BackToTopButton />
        </StoreProvider>
      </body>
    </html>
  );
}
