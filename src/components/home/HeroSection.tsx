import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section
      data-home-snap
      aria-labelledby="home-hero-heading"
      className={styles.section}
    >
      <h1 id="home-hero-heading" className="sr-only">
        Powering Every Kitchen. Elevating Every Moment.
      </h1>
      <video
        className={styles.video}
        src="/Video/final%20Sanway%20Video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="SANWAY home appliances hero video"
      />
    </section>
  );
}
