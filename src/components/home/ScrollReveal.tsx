"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, inView, type AnimationPlaybackControlsWithThen } from "framer-motion";
import styles from "./ScrollReveal.module.css";

const movement = {
  up: { y: [28, 0] },
  left: { x: [-32, 0] },
  right: { x: [32, 0] },
  scale: { y: [16, 0], scale: [0.96, 1] },
};

export function ScrollReveal({
  children,
  className,
  from = "up",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  from?: keyof typeof movement;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: AnimationPlaybackControlsWithThen | undefined;

    // Keep the server-rendered content visible until its first viewport entry.
    const stopObserving = inView(element, () => {
      if (reducedMotion.matches || element.matches(":focus-within")) return;

      animation = animate(element, { opacity: [0.12, 1], ...movement[from] }, {
        delay,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      });
    });

    return () => {
      stopObserving();
      animation?.stop();
    };
  }, [delay, from]);

  return (
    <div ref={ref} className={className ? `${styles.reveal} ${className}` : styles.reveal}>
      {children}
    </div>
  );
}
