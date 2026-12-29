"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Boxes, Check, CircuitBoard, Layers, Lightbulb, PackageCheck, Puzzle, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { aboutPhotos, type AboutPhoto } from "@/data/companyTimeline";
import styles from "./AboutPage.module.css";

export function AboutCount({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const t = Math.max(0, Math.min((now - start) / 750, 1));
        if (element) element.textContent = String(Math.round(value * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.65 });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);

  return <><span className="sr-only">{value}+</span><span aria-hidden="true"><span ref={ref}>{value}</span>+</span></>;
}

const stages = [
  { title: "Research & Design", icon: Lightbulb, image: aboutPhotos.toolroom, description: "Prototyping and tool development support the design of appliance components." },
  { title: "Raw Material Selection", icon: Layers, image: aboutPhotos.motor, description: "Inspect materials and components against the requirements of the appliance." },
  { title: "Precision Moulding", icon: Puzzle, image: aboutPhotos.moulding, description: "Shape housings, jar couplers and handles with in-house injection moulding." },
  { title: "Motor Manufacturing", icon: CircuitBoard, image: aboutPhotos.motor, description: "In-house lamination, winding and balancing support consistent motor performance." },
  { title: "Product Assembly", icon: Boxes, image: aboutPhotos.portfolio, description: "Bring the motor, housing and appliance components together." },
  { title: "Quality Testing", icon: ShieldCheck, image: aboutPhotos.toolroom, description: "Inspect finished assemblies and verify performance through load and endurance checks." },
  { title: "Packaging & Dispatch", icon: PackageCheck, image: aboutPhotos.portfolio, description: "Prepare finished appliances for dispatch to customers and distribution partners." },
];

export function ManufacturingWorkflow({ photo }: { photo: AboutPhoto }) {
  const [active, setActive] = useState<number | null>(null);
  const selected = active === null ? null : stages[active];
  const image = active === 4 ? photo : selected?.image ?? photo;
  return (
    <>
      <section className={`${styles.wrap} ${styles.workflow}`} aria-labelledby="manufacturing-workflow">
        <ScrollReveal>
          <p className={styles.eyebrow}>From Concept to Creation</p>
          <h2 id="manufacturing-workflow">Our Manufacturing Workflow</h2>
          <p>A vertically integrated process focused on precision, quality and reliability.</p>
        </ScrollReveal>
        <ol className={styles.steps}>
          {stages.map(({ title, icon: Icon }, index) => (
            <li key={title}>
              <ScrollReveal delay={index * 0.08}>
                <button type="button" aria-pressed={active === index} aria-controls="manufacturing-stage" onClick={() => setActive(active === index ? null : index)}>
                  <Icon aria-hidden="true" />
                  <span>{title}</span>
                </button>
              </ScrollReveal>
              {index < stages.length - 1 && (
                <ScrollReveal className={styles.stepConnector} delay={index * 0.08 + 0.08} from="scale">
                  <ArrowRight className={styles.stepArrow} aria-hidden="true" />
                </ScrollReveal>
              )}
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.showcase} aria-labelledby="manufacturing-excellence">
        <div className={styles.showcaseImage}>
          <ScrollReveal className={styles.showcaseReveal} from="scale">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 100vw, 58vw" />
          </ScrollReveal>
        </div>
        <div className={styles.showcaseText}>
          <ScrollReveal>
            <h2 id="manufacturing-excellence">In-House Manufacturing Excellence</h2>
            <ul>
              {["Advanced Moulding & Tooling", "In-House Motor Winding", "Product Assembly", "Multi-Stage Quality Testing"].map(label => (
                <li key={label}><Check aria-hidden="true" />{label}</li>
              ))}
            </ul>
            <div id="manufacturing-stage" className={styles.stageNotice} aria-live="polite">
              {selected && <p><strong>{selected.title}</strong> {selected.description}</p>}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
