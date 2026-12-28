import { clienteleData } from "@/data/clienteleData";
import { ClienteleAnimation } from "./ClienteleAnimation";
import { ClienteleCTA } from "./ClienteleCTA";
import { ClienteleHeader } from "./ClienteleHeader";
import styles from "./ClienteleSection.module.css";

export function ClienteleSection() {
  const { entries, illustrative } = clienteleData;

  return (
    <section className={styles.section} aria-labelledby="clientele-heading">
      <div className={styles.container}>
        <div className={styles.split}>
          <div className={styles.intro}>
            <ClienteleHeader />
            <h3>Building Partnerships. Delivering Excellence.</h3>
            <p>SANWAY serves households, appliance brands looking for OEM and private-label manufacturing, and distributors bringing SANWAY products to local markets.</p>
            <ClienteleCTA />
          </div>
          {entries.length > 0 && <ClienteleAnimation entries={entries} illustrative={illustrative} />}
        </div>
      </div>
    </section>
  );
}
