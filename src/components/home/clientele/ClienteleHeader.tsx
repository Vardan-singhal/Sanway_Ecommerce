import styles from "./ClienteleSection.module.css";

export function ClienteleHeader() {
  return (
    <header className={styles.header}>
      <p className={styles.eyebrow}>Our Business Network</p>
      <h2 id="clientele-heading">Our Valued Clientele</h2>
      <p>Manufacturing, product development, and distribution partnerships</p>
    </header>
  );
}
