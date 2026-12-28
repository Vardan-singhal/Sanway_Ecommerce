import Link from "next/link";
import {
  ArrowRight,
  Factory,
  Headset,
  Layers,
  Medal,
  Package,
  SearchCheck,
  Settings,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import styles from "./HomeAboutSection.module.css";

const benefits = [
  { Icon: ShieldCheck, title: "Built for Everyday Use", detail: "Durable, reliable and long-lasting performance." },
  { Icon: Sparkles, title: "Thoughtful Designs", detail: "Modern looks with practical features for every kitchen." },
  { Icon: Package, title: "Wide Product Range", detail: "A complete range of kitchen appliances for every need." },
  { Icon: Headset, title: "Dedicated Support", detail: "Here to assist you before, during and after your purchase." },
];

const manufacturing = [
  { Icon: Factory, title: ["Precision", "Manufacturing"] },
  { Icon: Settings, title: ["Reliable", "Components"] },
  { Icon: SearchCheck, title: ["Quality", "Assurance"] },
];

const stats = [
  { Icon: Medal, value: "40+", label: ["Years of", "Experience"] },
  { Icon: Layers, value: "16+", label: ["Product", "Categories"] },
  { Icon: UsersRound, value: "5L+", label: ["Happy", "Customers"] },
];

export function HomeBenefitsDivider() {
  return (
    <div className={styles.divider}>
      <div className={styles.benefitFrame}>
        <ul aria-label="The Sanway difference" className={styles.benefits}>
          {benefits.map(({ Icon, title, detail }) => (
            <li key={title} className={styles.benefit}>
              <span className={styles.benefitIcon}><Icon aria-hidden="true" /></span>
              <div>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HomeAboutTransition() {
  return (
    <div className={styles.transition} aria-hidden="true">
      <svg viewBox="0 0 1000 150" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="sanway-about-divider-edge">
            <stop stopColor="#f08a00" />
            <stop offset=".63" stopColor="#ffa000" />
            <stop offset=".78" stopColor="#8caa38" />
            <stop offset="1" stopColor="#a2ba5a" />
          </linearGradient>
          <linearGradient id="sanway-about-divider-fade" x2="0" y2="1">
            <stop offset=".64" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="sanway-about-divider-mask">
            <rect width="1000" height="150" fill="url(#sanway-about-divider-fade)" />
          </mask>
          <filter id="sanway-about-divider-foliage" colorInterpolationFilters="sRGB">
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -3 4 -1 0 .14" />
          </filter>
          <linearGradient id="sanway-about-divider-reflection" x2="0" y2="1">
            <stop stopColor="white" stopOpacity=".6" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="sanway-about-divider-reflection-mask" maskUnits="userSpaceOnUse" x="732" y="66" width="268" height="65">
            <rect x="732" y="66" width="268" height="65" fill="url(#sanway-about-divider-reflection)" />
          </mask>
        </defs>
        <g mask="url(#sanway-about-divider-mask)">
          <path fill="#0b5631" d="M0 78C89 59 188 64 279 61L291 150H0Z" />
          <path fill="#9ab769" stroke="#f7eacb" strokeWidth="1.65" d="M-2 118C68 81 168 68 279 61L298 150H-2Z" />
          <path
            fill="#fbe7d3"
            stroke="#fff0db"
            strokeWidth="6"
            d="M-8 151C76 91 186 61 304 61c91 0 169 22 263 22 79 0 136-18 197-18 82 0 152 1 244 1V155H-8Z"
          />
          <path
            fill="none"
            stroke="url(#sanway-about-divider-edge)"
            strokeWidth="2.6"
            d="M-8 151C76 91 186 61 304 61c91 0 169 22 263 22 79 0 136-18 197-18 82 0 152 1 244 1"
          />
        </g>
        <svg id="sanway-about-divider-leaves" x="732" y="1" width="268" height="65" viewBox="1405 0 517 158" preserveAspectRatio="none">
          <image
            href="/images/sanway/categories/about-background.webp"
            width="1922"
            height="818"
            transform="translate(0 158) scale(1 -1)"
            filter="url(#sanway-about-divider-foliage)"
          />
        </svg>
        <g mask="url(#sanway-about-divider-reflection-mask)">
          <use href="#sanway-about-divider-leaves" transform="translate(0 132) scale(1 -1)" />
        </g>
      </svg>
    </div>
  );
}

export function HomeAboutSection() {
  return (
    <section aria-labelledby="home-about-heading" className={styles.about} data-home-snap>
      <div className={styles.visual}>
        <ul aria-label="Manufacturing standards" className={styles.manufacturing}>
          {manufacturing.map(({ Icon, title }) => (
            <li key={title[0]}>
              <Icon aria-hidden="true" />
              <span>{title[0]}<br />{title[1]}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.copy}>
        <h2 id="home-about-heading" className={styles.eyebrow}>About Sanway</h2>
        <p className={styles.description}>
          A trusted name in kitchen appliances, Sanway combines innovation, durability and thoughtful design to bring convenience to every home.
        </p>

        <dl className={styles.stats}>
          {stats.map(({ Icon, value, label }) => (
            <div className={styles.stat} key={value}>
              <Icon aria-hidden="true" />
              <dt>{label[0]}<br />{label[1]}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <Link className={styles.cta} href="/about">
          Know More About Us
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
