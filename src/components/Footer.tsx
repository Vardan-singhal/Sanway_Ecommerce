import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ExternalLink, ArrowUpRight } from "lucide-react";
import { SANWAY_BRAND } from "@/data/brand";
import { RevealUp } from "@/components/MotionPrimitives";

export function Footer() {
  return (
    <footer className="border-t border-[#34D399]/25 bg-[#022C22] text-[#ECFDF5]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <RevealUp>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <img
                  src="/images/sanway/logo.png"
                  alt="SANWAY Home Appliances"
                  className="h-12 w-auto rounded-lg bg-white px-3 py-2 object-contain"
                />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A7F3D0]">
                {SANWAY_BRAND.shortAbout}
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6EE7B7]">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                {SANWAY_BRAND.legalName}
              </p>

              {/* Socials */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={SANWAY_BRAND.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SANWAY on Facebook"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#34D399]/25 bg-[#065F46] px-4 py-2 text-xs font-semibold text-[#6EE7B7] shadow-2xs transition-all hover:border-[#F97316] hover:bg-[#047857] hover:text-white"
                >
                  <span>Facebook</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={SANWAY_BRAND.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SANWAY on Instagram"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#34D399]/25 bg-[#065F46] px-4 py-2 text-xs font-semibold text-[#6EE7B7] shadow-2xs transition-all hover:border-[#F97316] hover:bg-[#047857] hover:text-white"
                >
                  <span>Instagram</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Shop Categories */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#ECFDF5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Shop Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A7F3D0]">
                <li>
                  <Link href="/shop" className="hover:text-[#6EE7B7] transition-colors">
                    Shop All Appliances
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/mixer-grinder"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Mixer Grinders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/juice-mixer"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Juice Mixers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/hand-blender"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Hand Blenders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/electric-kettle"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Electric Kettles
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/immersion-rod"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Immersion Rods
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Links & OEM */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#ECFDF5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Company & OEM
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A7F3D0]">
                <li>
                  <Link href="/about" className="hover:text-[#6EE7B7] transition-colors">
                    About SANWAY
                  </Link>
                </li>
                <li>
                  <Link
                    href="/manufacturing"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Manufacturing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/distributor-enquiry"
                    className="inline-flex items-center gap-1 font-semibold text-[#FDBA74] hover:text-[#6EE7B7] transition-colors"
                  >
                    <span>Distributor & OEM</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
                <li>
                  <a
                    href={SANWAY_BRAND.contact.catalogueUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#6EE7B7] transition-colors"
                  >
                    <span>E-Catalogue PDF</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-[#6EE7B7] transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#6EE7B7] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Support & Policies */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#ECFDF5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Customer Care
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A7F3D0]">
                <li>
                  <Link href="/account" className="hover:text-[#6EE7B7] transition-colors">
                    My Account
                  </Link>
                </li>
                <li>
                  <Link
                    href="/track-order"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shipping-delivery"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Shipping Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/returns-refunds"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Return & Refund Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="hover:text-[#6EE7B7] transition-colors"
                  >
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#ECFDF5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                Manufacturing Unit
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm text-[#A7F3D0]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBA74]" />
                  <span>{SANWAY_BRAND.contact.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#FDBA74]" />
                  <a
                    href={SANWAY_BRAND.contact.phoneHref}
                    className="font-semibold text-[#ECFDF5] hover:text-[#6EE7B7]"
                  >
                    {SANWAY_BRAND.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBA74]" />
                  <a
                    href={`mailto:${SANWAY_BRAND.contact.email}`}
                    className="break-all hover:text-[#6EE7B7]"
                  >
                    {SANWAY_BRAND.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </RevealUp>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#064E3B] text-[#D1FAE5]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4.5 text-xs sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} SANWAY ({SANWAY_BRAND.legalName}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#FED7AA] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#FED7AA] transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/shipping-delivery" className="hover:text-[#FED7AA] transition-colors">
              Shipping & Delivery
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
