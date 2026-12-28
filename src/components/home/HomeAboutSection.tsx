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
