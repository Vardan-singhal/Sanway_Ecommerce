"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Blender,
  Coffee,
  CookingPot,
  CupSoda,
  LayoutGrid,
  Pipette,
  Thermometer,
  type LucideIcon,
} from "lucide-react";
import type { CategoryRecord } from "@/db/schema";
import styles from "./ShopByCategorySection.module.css";

const CATEGORY_ICONS: Partial<Record<string, LucideIcon>> = {
  "mixer-grinder": Blender,
  "juice-mixer": CupSoda,
  "hand-blender": Pipette,
  "electric-kettle": Coffee,
  "immersion-rod": Thermometer,
};

const SLIDE_SPEED = 44;

export function ShopByCategorySection({
  categories,
}: {
  categories: Pick<CategoryRecord, "slug" | "name" | "imageUrl">[];
}) {
  const railRef = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(3);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || categories.length < 2) return;
    const first = rail.children[0];
    const repeated = rail.children[categories.length];
    if (!(first instanceof HTMLElement) || !(repeated instanceof HTMLElement)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hoverDevice = window.matchMedia("(any-hover: hover)");
    let frame = 0;
    let visible = false;
    let pointerDown = false;
    let loopWidth = 0;
    let offset = rail.scrollLeft;
    let position = offset;
    let lastFrame = 0;
    let resumeAt = 0;

    const advance = (now: number) => {
      const currentOffset = rail.scrollLeft;
      if (currentOffset !== offset) resumeAt = now + 650;

      if (
        !loopWidth || rail.scrollWidth - rail.clientWidth < loopWidth ||
        !lastFrame || now < resumeAt || pointerDown ||
        rail.matches(":focus-within") || (hoverDevice.matches && rail.matches(":hover"))
      ) {
        position = currentOffset;
      } else {
        const distance = SLIDE_SPEED * Math.min(now - lastFrame, 32) / 1000;
        position = (position + loopWidth - distance) % loopWidth;
        rail.scrollLeft = position;
      }

      offset = rail.scrollLeft;
      lastFrame = now;
      frame = requestAnimationFrame(advance);
    };

    function updatePlayback() {
      cancelAnimationFrame(frame);
      lastFrame = 0;
      if (visible && !reducedMotion.matches) frame = requestAnimationFrame(advance);
    }

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    const measure = () => {
      loopWidth = repeated.offsetLeft - first.offsetLeft;
      if (loopWidth <= 0) return;
      const gap = parseFloat(getComputedStyle(rail).columnGap);
      setCopies(1 + Math.ceil((rail.clientWidth + gap) / loopWidth));
    };
    const size = new ResizeObserver(measure);
    const startDrag = () => { pointerDown = true; };
    const endDrag = () => { pointerDown = false; };
    const handleMotionPreference = () => {
      measure();
      updatePlayback();
    };

    measure();
    visibility.observe(rail);
    size.observe(rail);
    size.observe(first);
    rail.addEventListener("pointerdown", startDrag);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("blur", endDrag);
    reducedMotion.addEventListener("change", handleMotionPreference);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      rail.removeEventListener("pointerdown", startDrag);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      window.removeEventListener("blur", endDrag);
      reducedMotion.removeEventListener("change", handleMotionPreference);
    };
  }, [categories]);

  return (
    <section className={styles.section} aria-labelledby="shop-by-category-heading" data-home-snap>
      <div className={styles.heading}>
        <div className={styles.ornament} aria-hidden="true">
          <span />
          <CookingPot strokeWidth={2.4} />
          <span />
        </div>
        <h2 id="shop-by-category-heading">Shop by <span>Category</span></h2>
        <p>Discover our range of kitchen appliances, crafted for a smarter everyday kitchen.</p>
      </div>

      {categories.length > 0 && (
        <div className={styles.carousel}>
          <ul
            id="home-category-cards"
            ref={railRef}
            className={styles.rail}
            aria-label="Appliance categories"
          >
            {Array.from({ length: categories.length > 1 ? copies : 1 }, (_, copy) => categories.map((category) => {
              const Icon = CATEGORY_ICONS[category.slug] ?? LayoutGrid;
              const repeated = copy > 0;

              return (
                <li
                  className={styles.slide}
                  key={`${copy}-${category.slug}`}
                  aria-hidden={repeated || undefined}
                  data-repeat={repeated || undefined}
                >
                  <Link
                    className={styles.card}
                    href={`/category/${category.slug}`}
                    data-category={category.slug}
                    tabIndex={repeated ? -1 : undefined}
                  >
                    <div className={styles.frame}>
                      <div className={styles.art}>
                        <div className={styles.product}>
                          <Image
                            src={category.imageUrl}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 18vw, (min-width: 640px) 290px, 72vw"
                          />
                        </div>
                        <div className={styles.panel} />
                        <div className={styles.caption}>
                          <h3>{category.name}</h3>
                          <span className={styles.icon}>
                            <Icon aria-hidden="true" strokeWidth={1.8} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            }))}
          </ul>
        </div>
      )}

      <Link className={styles.browse} href="/categories">
        Browse All Categories
        <ArrowRight aria-hidden="true" />
      </Link>
    </section>
  );
}
