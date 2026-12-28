import Image from "next/image";
import { Award, Factory, Layers, Settings, Shield, SplinePointer, Star, Zap, type LucideIcon } from "lucide-react";
import { SANWAY_BRAND } from "@/data/brand";
import styles from "./WhyChooseSection.module.css";

const featureIcons: Partial<Record<string, LucideIcon>> = {
  "quality-manufacturing": Factory,
  "copper-motor": Settings,
  "stainless-steel-jars": Layers,
  "overload-protection": Shield,
  "innovative-designs": SplinePointer,
  "reliable-performance": Award,
};

export function WhyChooseSection() {
  return (
    <section className={styles.section} aria-labelledby="why-sanway-heading" data-home-snap>
      <header className={styles.hero}>
        <div className={styles.art} aria-hidden="true">
          <div className={styles.product}>
            <Image
              src="/images/sanway/products/why-sanway-mixer.webp"
              alt=""
              fill
              sizes="(max-width: 767px) 40vw, 32vw"
            />
          </div>
        </div>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Engineering Standards</p>
          <h2 id="why-sanway-heading">Why Choose <span>SANWAY</span></h2>
          <p className={styles.summary}>
            Thoughtful design, in-house expertise and dependable performance for everyday Indian kitchens.
          </p>
        </div>
      </header>

      <ul className={styles.features} tabIndex={0} aria-label="SANWAY engineering features">
        {SANWAY_BRAND.whyChoose.map((item, index) => {
          const Icon = featureIcons[item.id] ?? Factory;
          return (
            <li key={item.id} className={styles.card}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className={styles.cardMain}>
                <span className={styles.icon}>
                  <Icon aria-hidden="true" />
                  {item.id === "overload-protection" && <Zap aria-hidden="true" className={styles.bolt} />}
                  {item.id === "reliable-performance" && <Star aria-hidden="true" className={styles.medalStar} />}
                </span>
                <h3>{item.title}</h3>
                <p className={styles.description}>{item.description}</p>
              </div>
              <p className={styles.scope}>{item.scopeNote}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
