"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference) and (any-pointer: fine)");
    let scroll: Lenis | undefined;

    function update() {
      if (preference.matches) {
        scroll ??= new Lenis({
          autoRaf: true,
          autoToggle: true,
          allowNestedScroll: true,
          anchors: true,
          stopInertiaOnNavigate: true,
        });
      } else {
        scroll?.destroy();
        scroll = undefined;
      }
    }

    update();
    preference.addEventListener("change", update);
    return () => {
      preference.removeEventListener("change", update);
      scroll?.destroy();
    };
  }, []);

  return null;
}
