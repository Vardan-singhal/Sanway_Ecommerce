import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ExternalLink, ArrowUpRight } from "lucide-react";
import { SANWAY_BRAND } from "@/data/brand";
import { RevealUp } from "@/components/MotionPrimitives";

export function Footer() {
  return (
    <footer className="border-t border-sanway-emerald-light/25 bg-sanway-deep text-sanway-pearl">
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
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-sanway-pearl">
                {SANWAY_BRAND.shortAbout}
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sanway-pearl">
                <span className="h-2 w-2 rounded-full bg-sanway-tangerine" />
                {SANWAY_BRAND.legalName}
              </p>

              {/* Socials */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={SANWAY_BRAND.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SANWAY on Facebook"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sanway-emerald-light/25 bg-sanway-dark px-4 py-2 text-xs font-semibold text-sanway-pearl shadow-2xs transition-all hover:border-sanway-tangerine hover:bg-sanway-emerald hover:text-white"
                >
                  <span>Facebook</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={SANWAY_BRAND.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SANWAY on Instagram"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sanway-emerald-light/25 bg-sanway-dark px-4 py-2 text-xs font-semibold text-sanway-pearl shadow-2xs transition-all hover:border-sanway-tangerine hover:bg-sanway-emerald hover:text-white"
                >
                  <span>Instagram</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Shop Categories */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-sanway-pearl">
                <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
                Shop Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-sanway-pearl">
                <li>
                  <Link href="/shop" className="hover:text-sanway-pearl transition-colors">
                    Shop All Appliances
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/mixer-grinder"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Mixer Grinders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/juice-mixer"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Juice Mixers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/hand-blender"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Hand Blenders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/electric-kettle"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Electric Kettles
                  </Link>
                </li>
                <li>
                  <Link
                    href="/category/immersion-rod"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Immersion Rods
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Links & OEM */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-sanway-pearl">
                <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
                Company & OEM
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-sanway-pearl">
                <li>
                  <Link href="/about" className="hover:text-sanway-pearl transition-colors">
                    About SANWAY
                  </Link>
                </li>
                <li>
                  <Link
                    href="/manufacturing"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Manufacturing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/distributor-enquiry"
                    className="inline-flex items-center gap-1 font-semibold text-sanway-tangerine-soft hover:text-sanway-pearl transition-colors"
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
                    className="inline-flex items-center gap-1 hover:text-sanway-pearl transition-colors"
                  >
                    <span>E-Catalogue PDF</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-sanway-pearl transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-sanway-pearl transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Support & Policies */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-sanway-pearl">
                <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
                Customer Care
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-sanway-pearl">
                <li>
                  <Link href="/account" className="hover:text-sanway-pearl transition-colors">
                    My Account
                  </Link>
                </li>
                <li>
                  <Link
                    href="/track-order"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shipping-delivery"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Shipping Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/returns-refunds"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Return & Refund Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="hover:text-sanway-pearl transition-colors"
                  >
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-sanway-pearl">
                <span className="h-1.5 w-1.5 rounded-full bg-sanway-tangerine" />
                Manufacturing Unit
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm text-sanway-pearl">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sanway-tangerine-soft" />
                  <span>{SANWAY_BRAND.contact.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-sanway-tangerine-soft" />
                  <a
                    href={SANWAY_BRAND.contact.phoneHref}
                    className="font-semibold text-sanway-pearl hover:text-sanway-pearl"
                  >
                    {SANWAY_BRAND.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sanway-tangerine-soft" />
                  <a
                    href={`mailto:${SANWAY_BRAND.contact.email}`}
                    className="break-all hover:text-sanway-pearl"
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
      <div className="bg-sanway-dark text-sanway-pearl">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4.5 text-xs sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} SANWAY ({SANWAY_BRAND.legalName}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-sanway-tangerine-border transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-sanway-tangerine-border transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/shipping-delivery" className="hover:text-sanway-tangerine-border transition-colors">
              Shipping & Delivery
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
