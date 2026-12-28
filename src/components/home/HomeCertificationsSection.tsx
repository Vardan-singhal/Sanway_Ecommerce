import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { SANWAY_BRAND } from "@/data/brand";
import styles from "./HomeCertificationsSection.module.css";

function Laurel() {
  return (
    <span className={styles.laurel}>
      <span /><span /><span /><span /><span /><span />
    </span>
  );
}

export function HomeCertificationsSection() {
  return (
    <section className={styles.section} aria-labelledby="home-certifications-heading" data-home-snap>
      <div className={styles.content}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>Compliance &amp; Standards</p>
          <h2 id="home-certifications-heading">Product Certifications &amp; <span>Quality Systems</span></h2>
          <p className={styles.summary}>
            Displayed certifications apply strictly in accordance with SANWAY’s official certification documentation
            and applicable product scope.
          </p>
        </header>

        <ul className={styles.cards}>
          {SANWAY_BRAND.certifications.map(cert => (
            <li key={cert.code}>
              <article className={styles.card} data-certificate={cert.code}>
                {cert.code === "RoHS" && <span className={styles.ribbon}><CircleCheck aria-hidden="true" /></span>}
                <div className={styles.mark} aria-hidden="true">
                  <Laurel />
                  <div className={styles.logo}>
                    <Image src={cert.image} alt="" fill unoptimized sizes="(max-width: 640px) 17vw, 9vw" />
                  </div>
                  <Laurel />
                </div>
                <h3>{cert.title}</h3>
                <p>{cert.scope}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
