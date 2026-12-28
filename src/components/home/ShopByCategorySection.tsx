"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Blender,
  Coffee,
  CupSoda,
  Headset,
  LayoutGrid,
  Leaf,
  Package,
  Pipette,
  Thermometer,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import type { CategoryRecord } from "@/db/schema";
import { ScrollReveal } from "./ScrollReveal";
import styles from "./ShopByCategorySection.module.css";

const CATEGORY_ICONS: Partial<Record<string, LucideIcon>> = {
  "mixer-grinder": Blender,
  "juice-mixer": CupSoda,
  "hand-blender": Pipette,
  "electric-kettle": Coffee,
  "immersion-rod": Thermometer,
};

const VALUES = [
  { Icon: Award, lines: ["Trusted", "Quality"] },
  { Icon: Leaf, lines: ["Energy", "Efficient"] },
  { Icon: UsersRound, lines: ["For", "Every Home"] },
];

const STATS = [
  { Icon: UsersRound, value: "10+", label: "Years of Excellence" },
  { Icon: Package, value: "100+", label: "Products" },
  { Icon: BadgeCheck, value: "1L+", label: "Happy Customers" },
  { Icon: Headset, value: "24×7", label: "Customer Support" },
];

const SLIDE_SPEED = 42;

function CategoryCarousel({
  categories,
}: {
  categories: Pick<CategoryRecord, "slug" | "name" | "imageUrl">[];
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(3);
  const count = categories.length;

  useEffect(() => {
    const rail = railRef.current;
    const track = rail?.firstElementChild;
    const first = track?.firstElementChild;
    if (!rail || !(track instanceof HTMLElement) || !(first instanceof HTMLElement) || count < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let pointerDown = false;
    let hovered = false;
    let loopWidth = 0;
    let offset = rail.scrollLeft;
    let position = offset;
    let lastFrame = 0;
    let resumeAt = 0;
    let wrapAfter = 0;

    const positionCards = (scrollOffset: number) => {
      const halfWidth = rail.clientWidth / 2;
      if (!halfWidth) return;

      const center = scrollOffset + halfWidth;
      const halfCard = first.offsetWidth / 2;
      const cards = Array.from(track.children, (slide) => {
        const slot = slide as HTMLLIElement;
        const relativeCenter = (slot.offsetLeft + halfCard - center) / halfWidth;
        return { slot, side: Math.max(-1, Math.min(1, relativeCenter)) };
      });

      for (const { slot, side } of cards) {
        const arcPosition = side.toFixed(4);
        if (slot.style.getPropertyValue("--arc-position") === arcPosition) continue;
        // The front half of an ellipse has its greatest depth at the sides.
        const depth = 2 * (1 - Math.sqrt(1 - 0.75 * side ** 2));
        slot.style.setProperty("--arc-position", arcPosition);
        slot.style.setProperty("--arc-depth", depth.toFixed(4));
      }
    };

    const advance = (now: number) => {
      const currentOffset = rail.scrollLeft;
      if (currentOffset !== offset) resumeAt = now + 650;
      const inspecting = hovered || rail.matches(":has(:focus-visible)");
      if (inspecting) wrapAfter = now + 400;

      if (
        !loopWidth || rail.scrollWidth - rail.clientWidth < loopWidth ||
        !lastFrame || now < resumeAt || pointerDown || inspecting
      ) {
        position = currentOffset;
      } else {
        const distance = SLIDE_SPEED * Math.min(now - lastFrame, 100) / 1000;
        position += distance;
        // Let an expanded slot finish closing before swapping identical copies.
        if (now >= wrapAfter) position %= loopWidth;
        rail.scrollLeft = position;
      }

      offset = rail.scrollLeft;
      positionCards(offset);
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
      const gap = parseFloat(getComputedStyle(track).columnGap);
      // Every copy has the same resting pitch. The expanded card adds a margin
      // to its own slot, so the width used to wrap stays constant on hover.
      loopWidth = count * (parseFloat(getComputedStyle(first).width) + gap);
      if (loopWidth > 0) setCopies(2 + Math.ceil((rail.clientWidth + gap) / loopWidth));
      if (!reducedMotion.matches) positionCards(rail.scrollLeft);
    };

    const size = new ResizeObserver(measure);
    const startDrag = () => { pointerDown = true; };
    const endDrag = () => { pointerDown = false; };
    const startHover = (event: globalThis.PointerEvent) => { hovered = event.pointerType !== "touch"; };
    const endHover = () => { hovered = false; };

    measure();
    visibility.observe(rail);
    size.observe(rail);
    size.observe(first);
    rail.addEventListener("pointerdown", startDrag);
    rail.addEventListener("pointerenter", startHover);
    rail.addEventListener("pointerleave", endHover);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("blur", endDrag);
    reducedMotion.addEventListener("change", updatePlayback);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      rail.removeEventListener("pointerdown", startDrag);
      rail.removeEventListener("pointerenter", startHover);
      rail.removeEventListener("pointerleave", endHover);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      window.removeEventListener("blur", endDrag);
      reducedMotion.removeEventListener("change", updatePlayback);
    };
  }, [count]);

  function openCard(event: PointerEvent<HTMLLIElement>) {
    if (event.pointerType === "touch" || !railRef.current) return;

    const rail = railRef.current;
    const slide = event.currentTarget;
    const available = rail.clientWidth + rail.scrollLeft - slide.offsetLeft;
    slide.style.setProperty("--available-width", `${Math.max(0, available)}px`);
    slide.dataset.hovered = "";
  }

  function closeCard(event: PointerEvent<HTMLLIElement>) {
    delete event.currentTarget.dataset.hovered;
  }

  return (
    <div className={styles.carousel}>
      <div aria-hidden="true" className={styles.stage} />
      <div className={styles.rail} ref={railRef}>
        <ul id="home-category-cards" className={styles.track} aria-label="Appliance categories">
          {Array.from({ length: count > 1 ? copies : 1 }, (_, copy) => categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.slug] ?? LayoutGrid;
            const repeated = copy > 0;

            return (
              <li
                className={styles.slide}
                key={`${copy}-${category.slug}`}
                aria-hidden={repeated || undefined}
                data-repeat={repeated || undefined}
                data-category={category.slug}
                onPointerEnter={openCard}
                onPointerLeave={closeCard}
                onPointerCancel={closeCard}
              >
                <Link
                  className={styles.card}
                  href={`/category/${category.slug}`}
                  aria-label={`Explore Category Products for ${category.name}`}
                  tabIndex={repeated ? -1 : undefined}
                >
                  <div className={styles.art}>
                    <div className={styles.product}>
                      <Image
                        src={category.imageUrl}
                        alt=""
                        fill
                        loading="eager"
                        sizes="(min-width: 900px) 15vw, (min-width: 560px) 25vw, 45vw"
                      />
                    </div>
                    <div className={styles.expandedArt} />
                    <div className={styles.panel} />
                    <div className={styles.closedCaption}>
                      <Icon aria-hidden="true" strokeWidth={1.45} />
                      <h3>{category.name}</h3>
                    </div>
                    <div className={styles.openCaption} aria-hidden="true">
                      <span><Icon strokeWidth={1.45} /></span>
                      <span>{category.name}</span>
                    </div>
                    <span className={styles.explore} aria-hidden="true">
                      <span>Explore Category Products</span>
                      <ArrowRight />
                    </span>
                  </div>
                </Link>
              </li>
            );
          }))}
        </ul>
      </div>
    </div>
  );
}

export function ShopByCategorySection({
  categories,
}: {
  categories: Pick<CategoryRecord, "slug" | "name" | "imageUrl">[];
}) {
  const immersion = categories.find(({ slug }) => slug === "immersion-rod");
  const ordered = immersion ? [immersion, ...categories.filter((category) => category !== immersion)] : categories;

  return (
    <section className={styles.section} aria-labelledby="who-we-are-heading" data-home-snap>
      <div className={styles.layout}>
        <ScrollReveal className={styles.intro}>
          <span className={styles.eyebrow}><Leaf aria-hidden="true" />About Us</span>
          <h2 id="who-we-are-heading">Who We Are</h2>
          <p>
            SANWAY is a trusted kitchen appliance brand, delivering innovative, durable, and efficient
            solutions that make everyday cooking simpler, faster, and more enjoyable.
          </p>

          <ul className={styles.values}>
            {VALUES.map(({ Icon, lines }) => (
              <li key={lines[0]}>
                <span className={styles.valueIcon}><Icon aria-hidden="true" /></span>
                <span>{lines[0]}<br />{lines[1]}</span>
              </li>
            ))}
          </ul>

          <Link className={styles.aboutLink} href="/about">
            Learn More About Us <ArrowRight aria-hidden="true" />
          </Link>
        </ScrollReveal>

        {ordered.length > 0 && <CategoryCarousel categories={ordered} />}
      </div>

      <ScrollReveal className={styles.stats}>
        <ul aria-label="SANWAY at a glance">
          {STATS.map(({ Icon, value, label }) => (
            <li key={label}>
              <Icon aria-hidden="true" />
              <span><strong>{value}</strong>{label}</span>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}
