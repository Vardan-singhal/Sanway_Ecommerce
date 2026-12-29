"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Award, Boxes, Factory, Leaf, Settings, Sparkles, UsersRound } from "lucide-react";
import type { CompanyMilestone } from "@/data/companyTimeline";
import styles from "./AboutPage.module.css";

const icons = {
  foundation: Leaf, manufacturing: Factory, expansion: Settings,
  innovation: Boxes, achievement: Award, leadership: UsersRound, present: Sparkles,
};

export function CompanyTimeline({ milestones, preview }: { milestones: CompanyMilestone[]; preview: boolean }) {
  const rail = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = rail.current;
    if (!list) return;
    const rows = Array.from(list.querySelectorAll<HTMLElement>(":scope > li"));
    if (!rows.length) return;
    const portraits = rows.map(row => row.querySelector<HTMLElement>("[data-portrait]"));
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const showcase = document.createElement("img");
    showcase.className = styles.portraitShowcase;
    showcase.alt = "";
    showcase.setAttribute("aria-hidden", "true");
    showcase.draggable = false;
    document.body.append(showcase);
    let frame = 0;
    let current = -1;

    function update() {
      frame = 0;
      if (!list) return;
      const center = window.innerHeight * 0.5;
      const centerX = document.documentElement.clientWidth * 0.5;
      const bounds = rows.map(row => row.getBoundingClientRect());
      const positions = bounds.map(rect => rect.top + rect.height / 2);
      const first = positions[0];
      const last = positions[positions.length - 1];
      const offset = list.getBoundingClientRect().top;
      const travel = Math.max(0, last - first);
      const progress = Math.max(0, Math.min(1, (center - first) / (travel || 1)));
      list.style.setProperty("--track-start", `${first - offset}px`);
      list.style.setProperty("--track-length", `${travel}px`);
      list.style.setProperty("--track-progress", String(progress));
      let nearest = 0;
      for (let index = 1; index < positions.length; index++) {
        if (Math.abs(positions[index] - center) < Math.abs(positions[nearest] - center)) nearest = index;
      }
      const withinRange = center >= first - window.innerHeight * 0.35 &&
        center <= last + window.innerHeight * 0.35;
      const next = !preference.matches && withinRange ? nearest : -1;
      if (current !== next) {
        if (current >= 0) {
          delete rows[current].dataset.active;
          rows[current].style.removeProperty("--leadership-focus");
          portraits[current]?.style.removeProperty("--portrait-opacity");
        }
        if (next >= 0) rows[next].dataset.active = "true";
        current = next;
      }

      const portrait = next >= 0 ? portraits[next] : null;
      if (portrait) {
        const distance = center - positions[next];
        const neighbor = positions[next + Math.sign(distance)];
        // End the highlight by the midpoint to the next or previous milestone.
        const radius = Math.min(window.innerHeight * 0.35,
          neighbor === undefined || distance === 0 ? Infinity : Math.abs(neighbor - positions[next]) / 2);
        const ratio = Math.min(1, Math.abs(distance) / (radius || 1));
        const focus = (1 + Math.cos(Math.PI * ratio)) / 2;
        rows[next].style.setProperty("--leadership-focus", String(focus));

        const source = portrait.dataset.portrait;
        if (source && showcase.getAttribute("src") !== source) showcase.src = source;
        const loaded = showcase.complete && showcase.naturalWidth > 0;
        const origin = portrait.getBoundingClientRect();
        const size = showcase.offsetWidth || 1;
        const entering = distance <= 0;
        const flight = entering ? focus : 1;
        const x = (origin.left + origin.width / 2 - centerX) * (1 - flight);
        const y = (origin.top + origin.height / 2 - center) * (1 - flight);
        const scale = entering ? (origin.width / size) * (1 - flight) + flight : 0.88 + 0.12 * focus;
        const opacity = loaded ? (entering ? Math.min(1, focus * 7) : focus) : 0;
        showcase.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        showcase.style.opacity = String(opacity);
        portrait.style.setProperty("--portrait-opacity", String(1 - opacity));
      } else {
        showcase.style.opacity = "0";
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const sizing = new ResizeObserver(schedule);
    showcase.addEventListener("load", schedule);
    sizing.observe(list);
    rows.forEach(row => sizing.observe(row));
    const reveal = new IntersectionObserver(entries => {
      if (preference.matches) return;
      for (const entry of entries) {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.entered = "true";
          reveal.unobserve(entry.target);
        }
      }
    }, { threshold: 0.24 });
    rows.forEach(row => reveal.observe(row));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      sizing.disconnect();
      reveal.disconnect();
      showcase.removeEventListener("load", schedule);
      showcase.remove();
      rows.forEach(row => {
        delete row.dataset.active;
        row.style.removeProperty("--leadership-focus");
      });
      portraits.forEach(portrait => portrait?.style.removeProperty("--portrait-opacity"));
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", schedule);
    };
  }, [milestones]);

  return (
    <ol className={styles.timeline} ref={rail} aria-label={preview ? "Illustrative company milestones" : "Company milestones"}>
      {milestones.map(item => {
        const Icon = icons[item.type];
        const leadership = Boolean(item.person && (item.type === "foundation" || item.type === "leadership"));
        const image = leadership ? item.supportingImage : item.image;
        const year = leadership ? item.person?.joiningYear ?? item.year : item.year;
        return (
          <li key={item.id} className={styles.milestone} data-leadership={leadership ? "" : undefined}>
            <span className={styles.node} aria-hidden="true" />
            <article className={styles.milestoneCard}>
              {leadership && (
                <div className={styles.portraitSlot}>
                  <div className={styles.portrait} data-portrait={item.image.src}><Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 767px) 26vw, 145px" /></div>
                </div>
              )}
              <div className={styles.milestoneCopy}>
                <div className={styles.milestoneDate}>
                  <Icon aria-hidden="true" />
                  {year ? <time dateTime={String(year)}>{year}</time> : <span>{item.period}</span>}
                </div>
                <h3>{item.title}</h3>
                {item.person && <p className={styles.person}>{item.person.name} <span>· {item.person.designation}</span></p>}
                <p>{item.description}{item.person && ` ${item.person.contribution}`}</p>
              </div>
              {image && <div className={styles.milestoneMedia}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 600px) 75vw, 340px" /></div>}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
