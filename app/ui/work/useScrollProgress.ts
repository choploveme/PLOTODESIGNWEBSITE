"use client";
/**
 * [INPUT]: react
 * [OUTPUT]: useScrollProgress(ref, span) -> { progress, goTo }
 * [POS]: ui/work engine; turns scrolling through the tall Work section into a 0..span index
 * [PROTOCOL]: update this header when the shape changes, then check ui/work siblings
 */
import { RefObject, useCallback, useEffect, useState } from "react";

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

// How many pixels the sticky stage can travel inside its section.
function travelOf(el: HTMLElement) {
  return Math.max(el.offsetHeight - window.innerHeight, 1);
}

export function useScrollProgress(ref: RefObject<HTMLElement | null>, span: number) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (el) setProgress(clamp01(-el.getBoundingClientRect().top / travelOf(el)) * span);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref, span]);

  // Scroll the page so that work `index` sits in the centre.
  const goTo = useCallback((index: number) => {
    const el = ref.current;
    if (!el) return;
    const ratio = span > 0 ? index / span : 0;
    window.scrollTo({ top: el.offsetTop + ratio * travelOf(el), behavior: "smooth" });
  }, [ref, span]);

  return { progress, goTo };
}
