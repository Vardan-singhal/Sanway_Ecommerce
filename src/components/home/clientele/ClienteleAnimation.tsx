"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { ClienteleEntry } from "@/data/clienteleData";
import { ClienteleCard } from "./ClienteleCard";
import styles from "./ClienteleSection.module.css";

function ClienteleTrack({ entries, illustrative, reverse = false }: { entries: ClienteleEntry[]; illustrative: boolean; reverse?: boolean }) {
  const companies = reverse ? [...entries].reverse() : entries;

  return (
    <div className={styles.track} data-reverse={reverse || undefined} aria-hidden={reverse || undefined}>
      <ul className={styles.sequence} aria-label={reverse ? undefined : "Clientele"}>
        {companies.map(entry => <li key={entry.id}><ClienteleCard entry={entry} illustrative={illustrative} /></li>)}
      </ul>
      <ul className={`${styles.sequence} ${styles.copy}`} aria-hidden="true">
        {companies.map(entry => <li key={entry.id}><ClienteleCard entry={entry} illustrative={illustrative} /></li>)}
      </ul>
    </div>
  );
}

export function ClienteleAnimation({ entries, illustrative }: { entries: ClienteleEntry[]; illustrative: boolean }) {
  const wall = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reading, setReading] = useState(false);
  const staticView = reading || entries.length < 3;

  useEffect(() => {
    const element = wall.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function toggleReading() {
    if (reading && viewport.current) viewport.current.scrollTop = 0;
    setReading(!reading);
  }

  return (
    <div className={styles.wall} ref={wall} data-visible={visible} data-static={staticView}>
      <div className={styles.wallHeader}>
        {illustrative && <p id="clientele-demo-notice" className="sr-only">Illustrative demo clientele · fictional companies</p>}
        {entries.length >= 3 && (
          <button className={styles.motionControl} type="button" aria-label={reading ? "Resume motion" : "Pause motion"} aria-controls="clientele-wall" onClick={toggleReading}>
            {reading ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          </button>
        )}
      </div>
      <div ref={viewport} id="clientele-wall" className={styles.viewport} tabIndex={0} role="region" aria-label="Clientele showcase" aria-describedby={illustrative ? "clientele-demo-notice" : undefined}>
        <ClienteleTrack entries={entries} illustrative={illustrative} />
        <ClienteleTrack entries={entries} illustrative={illustrative} reverse />
      </div>
    </div>
  );
}
