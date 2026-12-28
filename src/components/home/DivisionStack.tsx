"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import SiteLink from "@/components/SiteLink";
import { FOCUS_RING, LINE_COLORS, useMotion } from "@/components/home/motion";
import { DIVISIONS } from "@/lib/divisions";
import { useSiteNav } from "@/lib/useSiteNav";

/** Where a line meets its card, in px below the card's top: level with the number and the arrow. */
const ARRIVAL = 36;
/** The line tips stay this far down the screen while the page scrolls. */
const TIP = 0.76;

/** Lines run down the right side, side by side; the first to turn off is the innermost. */
const lineX = (i: number, w: number) => (w < 640 ? w - 20 - (3 - i) * 9 : w - 34 - (3 - i) * 13);

function linePath(i: number, w: number, card: { right: number; top: number }) {
  const x = lineX(i, w);
  const y = card.top + ARRIVAL;
  const r = 12;
  return `M${x},0 V${y - r} Q${x},${y} ${x - r},${y} H${card.right - 2}`;
}

/**
 * The home page's divisions on phones and tablets. The cards are stacked, so
 * the four lines run down beside them and one turns off into each: a line
 * arrives, and its division opens out from that point. Must sit inside a
 * `relative` section: the lines start at that section's top.
 */
export default function DivisionStack() {
  const ref = useRef<HTMLDivElement>(null);
  const linesRef = useRef<SVGSVGElement>(null);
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
    const section = root.closest("section");
    if (!section || !linesRef.current) return;
    const media = gsap.matchMedia(root);
    media.add("(max-width: 1023px)", () => {
      // All four lines grow at the speed of the page, so their tips stay level.
      gsap.fromTo(
        linesRef.current,
        { "--run": "0px" },
        {
          "--run": () => `${section.clientHeight + 80}px`,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: `top ${TIP * 100}%`,
            end: () => `+=${section.clientHeight + 80}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
      root.querySelectorAll<HTMLElement>("[data-stop]").forEach((stop, i) => {
        const q = gsap.utils.selector(stop);
        gsap
          .timeline({
            scrollTrigger: {
              trigger: stop,
              // The moment this line's tip touches the card: its way down plus its way across.
              start: () => `top+=${ARRIVAL + lineX(i, section.clientWidth) - stop.offsetLeft - stop.offsetWidth} ${TIP * 100}%`,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            q("[data-card]"),
            { clipPath: `inset(${ARRIVAL - 2}px 0px calc(100% - ${ARRIVAL + 2}px) 100% round 2px)` },
            { clipPath: "inset(0px 0px 0% 0% round 16px)", duration: 0.9, ease: "expo.out" }
          )
          .fromTo(q("[data-square]"), { rotate: -104 }, { rotate: -14, duration: 1.2, ease: "power3.out" }, 0.05)
          .fromTo(q("[data-machine]"), { xPercent: 30, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 0.12)
          .fromTo(q("[data-arrow]"), { scale: 0 }, { scale: 1, duration: 0.6, ease: "back.out(1.6)" }, 0.1);
      });
    });
    return () => media.revert();
  });

  return (
    <div ref={ref} className="pb-4 lg:hidden">
      <svg
        ref={linesRef}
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
            style={{ strokeDasharray: "var(--run, 99999px) 99999px" }}
          />
        ))}
      </svg>

      <ul className="space-y-4 pl-5 pr-16 sm:space-y-6 sm:pl-8 sm:pr-24">
        {DIVISIONS.map((d, i) => {
          const color = d.light ? "#18220a" : "#ffffff";
          return (
            <li key={d.id} data-stop>
              <SiteLink
                data-card
                href={`/divisions/${d.id}`}
                onGo={() => pickDivision(d.id)}
                className={`group relative isolate flex min-h-[372px] flex-col overflow-hidden rounded-2xl px-5 pb-5 pt-7 sm:min-h-[312px] sm:px-8 sm:pb-8 ${FOCUS_RING}`}
                style={{ backgroundColor: d.color, color }}
              >
                <span className="font-secondary text-xs font-bold leading-4">{String(i + 1).padStart(2, "0")}</span>
                {/* The line lands here. */}
                <span
                  data-arrow
                  aria-hidden="true"
                  className="absolute right-3.5 top-3.5 flex h-11 w-11 items-center justify-center rounded-full sm:right-5"
                  style={{ backgroundColor: color, color: d.color }}
                >
                  <ArrowRight className="h-[18px] w-[18px]" />
                </span>
                <h3 className="mt-4 font-display text-[38px] uppercase leading-[0.98] sm:text-5xl">
                  {d.panelLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
                <p className="mt-3 max-w-[15rem] font-tertiary text-sm leading-snug opacity-90 sm:text-base">{d.tagline}</p>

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
                    className={`object-contain object-bottom-right drop-shadow-[0_16px_20px_rgba(0,0,0,0.28)] ${
                      // This cut-out has wide empty margins; bring it to the size of the others.
                      d.id === "rental" ? "origin-bottom-right translate-x-[27%] translate-y-[13%] scale-[1.3]" : ""
                    }`}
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
