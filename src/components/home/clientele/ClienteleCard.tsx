import Image from "next/image";
import { Factory, Package, PenTool } from "lucide-react";
import type { ClienteleEntry } from "@/data/clienteleData";
import styles from "./ClienteleSection.module.css";

const icons = { manufacturing: Factory, distribution: Package, development: PenTool };

export function ClienteleCard({ entry, illustrative }: { entry: ClienteleEntry; illustrative: boolean }) {
  const Icon = icons[entry.kind];

  return (
    <article className={styles.card}>
      <header className={styles.identity}>
        <div className={styles.logo}>
          <Image src={entry.logo} alt={`${entry.name} brand mark`} width={36} height={36} unoptimized />
        </div>
        <div>
          <h4>{entry.name}</h4>
          <p>{entry.category}</p>
        </div>
      </header>
      <p className={styles.partnership}><Icon aria-hidden="true" size={16} />{entry.partnership}</p>
      <p className={styles.description}>{entry.description}</p>
      {(entry.location || illustrative) && (
        <div className={styles.cardFooter}>
          {entry.location && <span>{entry.location}</span>}
          {illustrative && <span className={styles.demo}>Demo</span>}
        </div>
      )}
    </article>
  );
}
