"use client";

import { Fragment, useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DISPLAY } from "@/components/home/styles";

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** How far a hero's large square turns and grows while the hero scrolls away (home and division pages). */
export const HERO_TURN = { rotate: 26, scale: 1.25 };

export { GUTTER, TITLE, DISPLAY, FOCUS_RING } from "@/components/home/styles";

/** Set up GSAP work for a section; skipped for visitors who prefer less motion. */
export function useMotion(scope: RefObject<HTMLElement | null>, setup: (root: HTMLElement) => void | (() => void)) {
  const setupRef = useRef(setup);
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add(MOTION_OK, () => setupRef.current(root));
    return () => mm.revert();
  }, [scope]);
}

/** Phones and tablets: touch scrolling there runs ahead of the page's scripts. */
export const TOUCH = "(max-width: 1023px), (pointer: coarse)";

/**
 * Ties animations to a hero scrolling away, for the browser to run by itself.
 * On phones the page scrolls on its own, faster than scripts can follow, so
 * anything a script moves along with it stutters; these never do (iOS 26.4 and
 * later, Chrome). Returns false where that doesn't exist: use GSAP then.
 */
export function rideScroll(root: HTMLElement, moves: [Element | null, Keyframe[] | PropertyIndexedKeyframes][]) {
  type Timeline = new (options: { subject: Element }) => AnimationTimeline;
  const ViewTimeline = (window as unknown as { ViewTimeline?: Timeline }).ViewTimeline;
  if (!ViewTimeline || !window.matchMedia(TOUCH).matches) return false;
  const timeline = new ViewTimeline({ subject: root });
  const running = moves.map(([el, frames]) =>
    el?.animate(frames, {
      timeline,
      // From the hero's top at the top of the screen to its foot there.
      rangeStart: "exit-crossing 0%",
      rangeEnd: "exit-crossing 100%",
      fill: "both",
      easing: "linear",
    } as KeyframeAnimationOptions)
  );
  return () => running.forEach((a) => a?.cancel());
}

/** The one quiet entrance: every `[data-reveal]` in the section rises a little into place, once, as it is reached. */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useMotion(scope, (root) => {
    root.querySelectorAll("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });
  });
}

/** Live pixel size of an element (null until mounted). */
export function useSize(ref: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return size;
}

/** Heading whose words fill in from pale to full as it scrolls up. */
export function WordFill({ lines, className = "" }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useMotion(ref, (root) => {
    gsap.fromTo(
      root.querySelectorAll("[data-word]"),
      { opacity: 0.14 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.5,
        scrollTrigger: { trigger: root, start: "top 88%", end: "top 45%", scrub: 0.4 },
      }
    );
  });
  return (
    <h2 ref={ref} className={`${DISPLAY} ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="lg:block lg:whitespace-nowrap">
          {line.split("*").map((part, j) =>
            part
              .split(" ")
              .filter(Boolean)
              .map((word, k) => (
                <Fragment key={`${j}-${k}`}>
                  <span data-word >
                    {word}
                  </span>{" "}
                </Fragment>
              ))
          )}
        </span>
      ))}
    </h2>
  );
}

/** Where the four division lines run down the page, as fractions of its width. */
export const LINE_X = [0.831, 0.849, 0.867, 0.885];
export const LINE_COLORS = ["#250c78", "#cbe635", "#0b7328", "#ec642a"];
