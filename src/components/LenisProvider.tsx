"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Height of the fixed navbar, so anchored sections don't land underneath it. */
const NAV_OFFSET = -72;

let instance: Lenis | null = null;

/** Smooth-scroll to a pixel offset, element or selector (falls back to native scrolling). */
export function scrollToTarget(target: number | string | HTMLElement) {
  if (instance) {
    const lenis = instance;
    // The navbar hides on the way down and shows on the way up: only leave room for it then.
    const el = typeof target === "string" ? document.querySelector(target) : typeof target === "number" ? null : target;
    const offset = el && el.getBoundingClientRect().top < 0 ? NAV_OFFSET : 0;
    lenis.scrollTo(target, {
      offset,
      // The layout may have changed on the way (the side menu closing): finish on the target.
      onComplete: () => {
        if (typeof target !== "number") lenis.scrollTo(target, { offset, duration: 0.3 });
      },
    });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: "smooth" });
  }
}

/**
 * Keep the reader's place while the page changes width (the side menu opening
 * or closing): the same point of the same section stays mid-screen. Gives way
 * as soon as anything else scrolls. Returns a cancel function.
 */
export function holdPlace(ms: number) {
  const lenis = instance;
  const page = document.querySelector("main");
  if (!lenis || !page || window.scrollY < 24 || lenis.isScrolling === "smooth") return () => {};
  const mid = window.innerHeight / 2;
  const section = Array.from(page.querySelectorAll<HTMLElement>("section, footer")).find((el) => {
    const r = el.getBoundingClientRect();
    return r.top <= mid && r.bottom > mid;
  });
  if (!section) return () => {};
  const start = section.getBoundingClientRect();
  const part = (mid - start.top) / start.height;
  const until = performance.now() + ms;
  let frame = 0;
  const cancel = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
  };
  const hold = () => {
    if (lenis.isScrolling === "smooth") return cancel();
    const r = section.getBoundingClientRect();
    const drift = r.top + part * r.height - mid;
    if (Math.abs(drift) > 0.5) window.scrollBy({ top: drift, behavior: "instant" });
    if (performance.now() < until) frame = requestAnimationFrame(hold);
    else cancel();
  };
  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });
  hold();
  return cancel;
}

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // A page opened while the last one was still gliding must not inherit the
  // glide: it would be carried down to the old position, often its footer.
  // Moving between products or divisions stays on the same page.
  const [, section, item] = usePathname().split("/");
  const page = item ? section : `${section}/`;
  const shownPage = useRef(page);
  useLayoutEffect(() => {
    if (shownPage.current === page) return;
    shownPage.current = page;
    instance?.stop();
    instance?.start();
  }, [page]);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
      // In-page "#section" links glide instead of jumping.
      anchors: { offset: NAV_OFFSET },
    });
    instance = lenis;

    // One clock for scrolling and scroll-driven animation, so scrubbed
    // timelines never trail the page by a frame.
    gsap.registerPlugin(ScrollTrigger);
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Accordions and the side menu change the page's height, which moves the
    // start and end points of the scroll animations further down.
    let height = document.body.offsetHeight;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return;
      height = document.body.offsetHeight;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(document.body);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
      gsap.ticker.remove(raf);
      if (instance === lenis) instance = null;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
