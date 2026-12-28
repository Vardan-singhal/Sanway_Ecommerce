import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  Factory,
  Headset,
  Mail,
  MapPin,
  Phone,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { SANWAY_BRAND } from "@/data/brand";
import styles from "./Footer.module.css";

type FooterLink = {
  label: string;
  href: string;
  icon?: LucideIcon;
  external?: boolean;
};

const links: { title: string; icon: LucideIcon; items: FooterLink[] }[] = [
  {
    title: "Shop Categories",
    icon: ShoppingCart,
    items: [
      { label: "Shop All Appliances", href: "/shop" },
      { label: "Mixer Grinders", href: "/category/mixer-grinder" },
      { label: "Juice Mixers", href: "/category/juice-mixer" },
      { label: "Hand Blenders", href: "/category/hand-blender" },
      { label: "Electric Kettles", href: "/category/electric-kettle" },
      { label: "Immersion Rods", href: "/category/immersion-rod" },
    ],
  },
  {
    title: "Company & OEM",
    icon: Factory,
    items: [
      { label: "About SANWAY", href: "/about" },
      { label: "Manufacturing", href: "/manufacturing" },
      { label: "Distributor & OEM", href: "/distributor-enquiry", icon: ArrowUpRight },
      { label: "E-Catalogue PDF", href: SANWAY_BRAND.contact.catalogueUrl, icon: ExternalLink, external: true },
      { label: "FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Customer Care",
    icon: Headset,
    items: [
      { label: "My Account", href: "/account" },
      { label: "Track Order", href: "/track-order" },
      { label: "Shipping Policy", href: "/shipping-delivery" },
      { label: "Return & Refund Policy", href: "/returns-refunds" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
];

function ColumnHeading({ title, icon: Icon }: { title: string; icon: LucideIcon }) {
  return (
    <>
      <div className={styles.badge}><Icon aria-hidden="true" /></div>
      <h2 className={styles.heading}><span>{title}</span></h2>
    </>
  );
}

export function Footer() {
  const { contact } = SANWAY_BRAND;
  const [emailName, emailDomain] = contact.email.split("@");

  return (
    <footer className={styles.footer}>
      <svg className={styles.topWave} viewBox="0 0 2172 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="sanway-footer-top">
            <stop stopColor="#00523e" />
            <stop offset=".45" stopColor="#199672" />
            <stop offset="1" stopColor="#005440" />
          </linearGradient>
          <linearGradient id="sanway-footer-join-light">
            <stop offset=".42" stopColor="#b4f2d7" stopOpacity="0" />
            <stop offset=".58" stopColor="#c9f6e2" stopOpacity=".72" />
            <stop offset=".88" stopColor="#c9f6e2" stopOpacity=".78" />
            <stop offset="1" stopColor="#b4f2d7" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path fill="url(#sanway-footer-top)" d="M0 56C238-33 430 86 813 63c204-12 355-68 579-63-230 11-404 91-651 90C442 89 204 48 0 119Z" />
        <path fill="#033b2e" d="M0 116C178-21 504 102 828 72c271-25 461-82 750-68 235 11 430 34 594 55v61H0Z" />
        <path className={styles.joinHighlight} d="M0 116C178-21 504 102 828 72c271-25 461-82 750-68 235 11 430 34 594 55" fill="none" stroke="url(#sanway-footer-join-light)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className={styles.body}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <Image src="/images/sanway/logo.png" alt="SANWAY Home Appliances" width={785} height={175} sizes="(min-width: 1500px) 270px, 200px" />
            </Link>
            <p className={styles.about}><span>{SANWAY_BRAND.shortAbout}</span></p>
            <div className={styles.socials}>
              <a href={contact.facebook} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 24V13h3.7l.6-4.3H14V6c0-1.2.4-2.1 2.2-2.1h2.3V.2A29 29 0 0 0 15.1 0c-3.4 0-5.7 2-5.7 5.8v2.9H5.6V13h3.8v11z" />
                </svg>
                <span>Facebook</span>
                <ExternalLink aria-hidden="true" />
              </a>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.6" cy="6.4" r="1.15" fill="currentColor" stroke="none" />
                </svg>
                <span>Instagram</span>
                <ExternalLink aria-hidden="true" />
              </a>
            </div>
          </div>

          {links.map(({ title, icon, items }) => (
            <div className={styles.column} key={title}>
              <ColumnHeading title={title} icon={icon} />
              <ul className={styles.linkList}>
                {items.map(({ label, href, icon: Icon = ChevronRight, external }) => (
                  <li key={href}>
                    <Link href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                      <span>{label}</span>
                      <Icon aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className={styles.column}>
            <ColumnHeading title="Manufacturing Unit" icon={MapPin} />
            <ul className={styles.contact}>
              <li><MapPin aria-hidden="true" /><span>{contact.address}</span></li>
              <li><Phone aria-hidden="true" /><a href={contact.phoneHref}>{contact.phoneDisplay}</a></li>
              <li>
                <Mail aria-hidden="true" />
                <a href={`mailto:${contact.email}`}>{emailName}@<wbr />{emailDomain}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.legal}>
        <svg className={styles.bottomWave} viewBox="0 0 2172 94" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="sanway-footer-bottom" x2="0" y2="1">
              <stop stopColor="#087656" />
              <stop offset="1" stopColor="#043628" />
            </linearGradient>
          </defs>
          <path fill="url(#sanway-footer-bottom)" d="M0 35C310 146 609 25 954 55c322 28 482 36 702 12C1856 46 2016 0 2172 0v94H0Z" />
        </svg>
        <div className={styles.legalInner}>
          <p><span>© 2027 Sanway. All rights reserved.</span></p>
          <nav aria-label="Footer policies" className={styles.policies}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms and Conditions</Link>
            <Link href="/shipping-delivery">Shipping and Delivery</Link>
          </nav>
          <p className={styles.credit}>
            <span>Designed and Developed by</span>{" "}
            <a href="https://eklakshyasolutions.vercel.app/" target="_blank" rel="noopener noreferrer">Eklakshya Solutions</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
