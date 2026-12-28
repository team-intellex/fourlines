"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import DivisionsPanel from "@/components/division/DivisionsPanel";
import DivisionStack from "@/components/home/DivisionStack";
import { GUTTER, LINE_COLORS, LINE_X, MOTION_OK, WordFill, useMotion, useSize } from "@/components/home/motion";

/** Phones and tablets have their own lines and cards (DivisionStack). By screen, not section, width: the side menu narrows the section on desktop. */
const isSmall = () => window.innerWidth < 1024;

/** One line's path: straight down from the hero, across, and down onto its panel (left edge at `left` px). */
function linePath(i: number, size: { w: number; h: number }, left: number) {
  const from = LINE_X[i] * size.w;
  const to = left + size.w * 0.028;
  const r = 18;
  const y = size.h - size.w * (0.109 - i * 0.018);
  return `M${from},0 V${y - r} Q${from},${y} ${from - r},${y} H${to + r} Q${to},${y} ${to},${y + r} V${size.h}`;
}

/**
 * The four lines start under the hero, draw themselves down the page as you
 * scroll and land on the divisions panel, which then opens its first division
 * (the same accordion as on the division pages). The lines stay attached to
 * their panels while those widen and narrow. On phones and tablets each line
 * lands on its own stacked card instead.
 */
export default function DivisionLines() {
  const ref = useRef<HTMLElement>(null);
  const runRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const size = useSize(runRef);
  const [ready, setReady] = useState(false);

  // Follow the panels' live left edges (they are hidden, so 0 wide, on phones).
  useLayoutEffect(() => {
    const panels = Array.from(panelsRef.current?.querySelectorAll<HTMLElement>("[data-panel]") ?? []);
    if (!size || isSmall() || !panels.length) return;
    const follow = () =>
      panels.forEach((panel, i) => {
        if (panel.offsetWidth) pathRefs.current[i]?.setAttribute("d", linePath(i, size, panel.offsetLeft));
      });
    const observer = new ResizeObserver(follow);
    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, [size]);

  // Open the first division once the panels have dropped in.
  useEffect(() => {
    const el = panelsRef.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => setReady(true), window.matchMedia(MOTION_OK).matches ? 1100 : 0);
      },
      { rootMargin: "0px 0px -30% 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  useMotion(ref, (root) => {
    const run = runRef.current;
    const grid = panelsRef.current;
    if (!run || !grid) return;

    // The paths are redrawn on resize, so animate a variable they all read.
    gsap.fromTo(
      run,
      { "--draw": 1 },
      {
        "--draw": 0,
        ease: "none",
        scrollTrigger: { trigger: run, start: "top 92%", endTrigger: grid, end: "top 68%", scrub: 0.3 },
      }
    );
    gsap.fromTo(
      root.querySelectorAll("[data-panel]"),
      { clipPath: "inset(0% 0% 100% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.inOut",
        scrollTrigger: { trigger: grid, start: "top 70%", toggleActions: "play none none none" },
      }
    );
  });

  return (
    <section ref={ref} id="overview" className="relative bg-white">
      <div ref={runRef} className="relative">
        {size && !isSmall() && (
          <svg className="pointer-events-none absolute inset-0" width={size.w} height={size.h} fill="none" aria-hidden="true">
            {LINE_COLORS.map((color, i) => (
              <path
                key={color}
                ref={(el) => {
                  pathRefs.current[i] = el;
                }}
                d={linePath(i, size, (i / 4) * size.w)}
                pathLength={1}
                stroke={color}
                strokeWidth={7}
                strokeDasharray={1}
                style={{ strokeDashoffset: "var(--draw, 0)" }}
              />
            ))}
          </svg>
        )}
        <div className={`relative ${GUTTER} pb-14 pt-20 sm:pb-20 lg:pb-[calc(10.9cqw+130px)] lg:pt-24`}>
          <div className="max-w-[80%] lg:max-w-[79%]">
            <WordFill lines={["Four divisions under one name. We *move*", "it, *store* it, *shelter* it and *keep it running.*"]} />
            <p className="mt-7 text-base text-slate-500 lg:text-lg">Follow a line to the division that fits your job.</p>
          </div>
        </div>
      </div>

      <div id="home-divisions" className="scroll-mt-6 lg:scroll-mt-0">
        <DivisionStack />
        <div ref={panelsRef} className="relative max-lg:hidden">
          <DivisionsPanel ready={ready} />
        </div>
      </div>
    </section>
  );
}
