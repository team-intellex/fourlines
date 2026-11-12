"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Height of the fixed navbar, so anchored sections don't land underneath it. */
const NAV_OFFSET = -72;

let instance: Lenis | null = null;

/** Smooth-scroll to a pixel offset, element or selector (falls back to native scrolling). */
export function scrollToTarget(target: number | string | HTMLElement) {
  if (instance) {
    instance.scrollTo(target, { offset: typeof target === "number" ? 0 : NAV_OFFSET });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: "smooth" });
  }
}

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
      // In-page "#section" links glide instead of jumping.
      anchors: { offset: NAV_OFFSET },
    });
    instance = lenis;

    let frame = 0;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      if (instance === lenis) instance = null;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
