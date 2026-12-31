"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SiteLink from "@/components/SiteLink";
import { FOCUS_RING, LINE_COLORS, useMotion } from "@/components/home/motion";
import { DIVISIONS } from "@/lib/divisions";
import { useSiteNav } from "@/lib/useSiteNav";

/** Where a line meets its card, in px below the card's top: level with the number and the arrow. */
const ARRIVAL = 36;
/** The line tips stay this far down the screen while the page scrolls. */
const TIP = 0.76;

/** Radius of the corner where a line turns off. */
const TURN = 12;
/** The gap between the cards and the screen's right edge (the list's pr-16 / sm:pr-24), where the lines run. */
const GAP = { phone: 64, tablet: 96 };

/** How far line `i` runs right of the cards; the first to turn off is the innermost. */
const lineOut = (i: number, gap: number) => (gap < 80 ? gap - 20 - (3 - i) * 9 : gap - 34 - (3 - i) * 13);
/** Length of the last straight piece, from the corner to just under the card's edge. */
const lastPiece = (i: number, gap: number) => `${lineOut(i, gap) - TURN + 2}px`;

/** A line from the section's top down to its card and round the corner. */
function linePath(i: number, w: number, card: { right: number; top: number }) {
  const x = card.right + lineOut(i, w - card.right);
  const y = card.top + ARRIVAL;
  return `M${x},0 V${y - TURN} Q${x},${y} ${x - TURN},${y}`;
}

/** Sets off gently, then settles for a long time: no jump on the first frames. */
const GLIDE = "cubic-bezier(0.4, 0, 0.2, 1)";

/**
 * A card's opening, waiting at its first frame. The colour grows out of the
 * point the line touches and brings the machine with it; the words follow. These
 * are the browser's own animations, of sizes, turns and fades only: the graphics
 * chip runs them by itself, so they stay smooth while the page is scrolling or busy. Do not move
 * them to GSAP, which has to set every frame from the page's scripts.
 */
function openCard(stop: HTMLElement) {
  const line = 120;
  const machine = stop.querySelector<HTMLElement>("[data-machine]");
  if (machine) machine.style.transformOrigin = `${stop.offsetWidth - machine.offsetLeft}px ${ARRIVAL - machine.offsetTop}px`;
  const parts: [string, Keyframe, number, number, string][] = [
    ["[data-last]", { transform: "scaleX(0)" }, 0, line, "linear"],
    ["[data-fill]", { transform: `scale(0, ${4 / stop.offsetHeight})` }, line - 20, 1100, GLIDE],
    // The machine grows from the same point, at the same pace: always inside the colour, and home with it.
    ["[data-machine]", { transform: "scale(0)" }, line - 20, 1100, GLIDE],
    ["[data-square]", { transform: "rotate(-90deg)" }, line - 20, 1100, GLIDE],
    ["[data-arrow]", { transform: "scale(0)" }, 400, 700, "cubic-bezier(0.3, 1.3, 0.5, 1)"],
    ["[data-copy]", { opacity: 0 }, 620, 550, "ease-out"],
  ];
  return parts.flatMap(([part, from, delay, duration, easing]) =>
    Array.from(stop.querySelectorAll<HTMLElement>(part), (el) => {
      const to = { ...("transform" in from && { transform: "none" }), ...("opacity" in from && { opacity: 1 }) };
      const animation = el.animate([from, to], { delay, duration, easing, fill: "backwards" });
      animation.pause();
      return animation;
    })
  );
}

/**
 * The home page's divisions on phones and tablets. The cards are stacked, so
 * the four lines run down beside them and one turns off into each: a line
 * arrives, and its division opens out from that point. Must sit inside a
 * `relative` white section: the lines start at that section's top.
 *
 * The lines never redraw. They are there in full, and a white `sticky` sheet
 * hides everything below the tips, so the browser itself holds the tips level
 * while the page moves. Do not drive them from scroll events: iOS scrolls ahead
 * of scripts, and the tips visibly stutter.
 */
export default function DivisionStack() {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number; cards: { right: number; top: number }[] } | null>(null);
  const { pickDivision } = useSiteNav();

  // Measure where the cards sit in the section (all zero on desktop, where this is hidden).
  useEffect(() => {
    const root = ref.current;
    const section = root?.closest("section");
    if (!root || !section) return;
    const measure = () => {
      if (!root.offsetWidth) return setBox(null);
      const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-stop]"));
      setBox({
        w: section.clientWidth,
        h: section.clientHeight,
        cards: cards.map((c) => ({ right: c.offsetLeft + c.offsetWidth, top: c.offsetTop })),
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useMotion(ref, (root) => {
    const media = gsap.matchMedia(root);
    media.add("(max-width: 1023px)", () => {
      const openings: Animation[] = [];
      root.querySelectorAll<HTMLElement>("[data-stop]").forEach((stop) => {
        const opening = openCard(stop);
        ScrollTrigger.create({
          trigger: stop,
          // The moment this line's tip has rounded its corner.
          start: `top+=${ARRIVAL} ${TIP * 100}%`,
          once: true,
          onEnter: () => opening.forEach((a) => a.play()),
        });
        openings.push(...opening);
      });
      return () => openings.forEach((a) => a.cancel());
    });
    return () => media.revert();
  });

  const last = box?.cards.at(-1);

  return (
    <div ref={ref} className="isolate pb-4 lg:hidden">
      <svg
        className="pointer-events-none absolute left-0 top-0"
        width={box?.w ?? 0}
        height={box?.h ?? 0}
        fill="none"
        aria-hidden="true"
      >
        {box?.cards.map((card, i) => (
          <path
            key={LINE_COLORS[i]}
            d={linePath(i, box.w, card)}
            stroke={LINE_COLORS[i]}
            strokeWidth={4}
          />
        ))}
      </svg>
      {/* The sheet: its top edge is where the line tips are. It stops, with the page, once the last line has landed. */}
      {box && last && (
        <div
          className="pointer-events-none absolute right-0 top-0 z-[1] motion-reduce:hidden"
          style={{ left: last.right, height: box.h }}
          aria-hidden="true"
        >
          <div className="sticky bg-white" style={{ top: `${TIP * 100}svh`, height: box.h - last.top - ARRIVAL - 2 }} />
        </div>
      )}

      <ul className="space-y-4 pl-5 pr-16 sm:space-y-6 sm:pl-8 sm:pr-24">
        {DIVISIONS.map((d, i) => {
          const color = d.light ? "#18220a" : "#ffffff";
          return (
            <li key={d.id} data-stop className="relative">
              <span
                data-last
                aria-hidden="true"
                className="absolute left-[calc(100%-2px)] h-1 w-[var(--phone)] origin-right sm:w-[var(--tablet)]"
                style={
                  {
                    top: ARRIVAL - 2,
                    backgroundColor: LINE_COLORS[i],
                    "--phone": lastPiece(i, GAP.phone),
                    "--tablet": lastPiece(i, GAP.tablet),
                  } as CSSProperties
                }
              />
              <SiteLink
                data-card
                href={`/divisions/${d.id}`}
                onGo={() => pickDivision(d.id)}
                className={`group relative isolate flex min-h-[372px] flex-col overflow-hidden rounded-2xl px-5 pb-5 pt-7 sm:min-h-[312px] sm:px-8 sm:pb-8 ${FOCUS_RING}`}
                style={{ color }}
              >
                <span
                  data-fill
                  aria-hidden="true"
                  className="absolute inset-0 -z-20 rounded-2xl"
                  style={{ backgroundColor: d.color, transformOrigin: `100% ${ARRIVAL}px` }}
                />
                <span data-copy className="font-tertiary text-xs font-bold leading-4">{String(i + 1).padStart(2, "0")}</span>
                {/* The line lands here. */}
                <span
                  data-arrow
                  aria-hidden="true"
                  className="absolute right-3.5 top-3.5 flex h-11 w-11 items-center justify-center rounded-full sm:right-5"
                  style={{ backgroundColor: color, color: d.color }}
                >
                  <ArrowRight className="h-[18px] w-[18px]" />
                </span>
                <h3 data-copy className="mt-4 font-display text-[29px] uppercase leading-[1.05] sm:text-[36px]">
                  {d.panelLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
                <p data-copy className="mt-3 max-w-[15rem] font-tertiary text-sm leading-snug opacity-90 sm:text-base">{d.tagline}</p>

                {/* The machine on its tilted square, running off the corner. */}
                <span
                  data-square
                  aria-hidden="true"
                  className={`absolute -right-[16%] top-[47%] -z-10 aspect-square w-[82%] -rotate-[14deg] rounded-[16%] sm:-right-[8%] sm:top-[14%] sm:w-[56%] ${
                    d.light ? "bg-white/30" : "bg-white/15"
                  }`}
                />
                <span
                  data-machine
                  className="absolute bottom-4 right-3 -z-10 h-[49%] w-[88%] sm:bottom-6 sm:right-6 sm:h-[78%] sm:w-[52%]"
                >
                  <Image
                    src={d.image}
                    alt={d.imageAlt}
                    fill
                    sizes="(max-width: 639px) 80vw, (max-width: 1023px) 46vw, 1px"
                    className="object-contain object-bottom-right drop-shadow-[0_16px_20px_rgba(0,0,0,0.28)]"
                  />
                </span>
              </SiteLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
