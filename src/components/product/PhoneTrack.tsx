"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";
import { productPath } from "@/lib/products";
import ProductMachine, { usePan } from "@/components/product/ProductMachine";
import type { StudioState } from "@/components/product/ProductStudio";
import { FOCUS, STAGE_SIZES } from "@/components/product/parts";

const centreOf = (track: HTMLElement, slide: HTMLElement) => slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;

/**
 * One division's machines, side by side. Colour, size and strength follow the
 * finger (--near runs from 0 at the edge to 1 in the middle), and the product
 * changes the moment its machine passes the halfway point.
 */
export default function PhoneTrack({
  product,
  siblings,
  index,
  view,
  detail,
  dir,
  turns,
  setView,
  focusDetail,
  show,
  label,
}: StudioState & { label: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const { boxRef, dragging, zoomed, handlers } = usePan(view, setView);

  /** Where the track is, or is on its way to. */
  const at = useRef(-1);
  /** True while we scroll the track ourselves, so it doesn't pick products on the way. */
  const gliding = useRef(false);
  const width = useRef(0);
  const idle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const frame = useRef(0);

  /** Style every machine near the screen by its distance from the middle; returns the nearest. */
  const paint = () => {
    const track = trackRef.current;
    if (!track) return 0;
    let nearest = 0;
    let best = Infinity;
    ([...track.children] as HTMLElement[]).forEach((slide, i) => {
      const off = (centreOf(track, slide) - track.scrollLeft) / slide.offsetWidth;
      if (Math.abs(off) < best) {
        best = Math.abs(off);
        nearest = i;
      }
      slide.style.setProperty("--near", Math.max(0, 1 - Math.abs(off)).toFixed(3));
      // Shrink towards the middle, so the neighbours peek in at the edges.
      (slide.firstElementChild as HTMLElement).style.transformOrigin = off > 0 ? "0% 50%" : "100% 50%";
    });
    return nearest;
  };

  useLayoutEffect(() => {
    const track = trackRef.current;
    const from = at.current;
    at.current = index;
    if (!track || !track.clientWidth || from === index) return;
    width.current = track.clientWidth;
    const slide = track.children[index] as HTMLElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const near = from >= 0 && Math.abs(from - index) === 1;
    gliding.current = true;
    track.scrollTo({ left: centreOf(track, slide), behavior: near && !still ? "smooth" : "instant" });
    clearTimeout(idle.current);
    idle.current = setTimeout(() => (gliding.current = false), 150);
    paint();
    // Picked from the list or another division: drive straight in, not past everything between.
    if (!near && turns > 0 && !still) {
      slide.firstElementChild?.animate([{ translate: `${dir * 70}% 0`, opacity: 0 }, { opacity: 1, offset: 0.5 }, { translate: "0 0" }], {
        duration: 900,
        easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
      });
    }
  }, [index, dir, turns]);

  // Turning the phone changes every slide's place.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => {
      if (track.clientWidth === width.current) return;
      width.current = track.clientWidth;
      const slide = track.children[at.current] as HTMLElement | undefined;
      if (slide) track.scrollTo({ left: centreOf(track, slide), behavior: "instant" });
      paint();
    });
    observer.observe(track);
    return () => {
      observer.disconnect();
      clearTimeout(idle.current);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const onScroll = () => {
    clearTimeout(idle.current);
    idle.current = setTimeout(() => (gliding.current = false), 150);
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (trackRef.current?.clientWidth !== width.current) return;
      const nearest = paint();
      if (gliding.current || nearest === at.current) return;
      at.current = nearest;
      show(siblings[nearest], true);
    });
  };

  return (
    <>
      <ul
        ref={trackRef}
        onScroll={onScroll}
        onTouchStart={() => (gliding.current = false)}
        aria-label={`${label} products`}
        className={`relative flex h-[clamp(270px,40svh,460px)] snap-x snap-mandatory px-[7cqw] [scrollbar-width:none] ${
          zoomed
            ? "touch-none overflow-x-hidden [mask-image:linear-gradient(transparent,#000_16%,#000_88%,transparent)]"
            : "overflow-x-auto"
        }`}
        {...handlers}
      >
        {siblings.map((p, i) => {
          const on = i === index;
          const close = Math.abs(i - index) <= 1;
          return (
            <li
              key={productPath(p)}
              aria-current={on ? "true" : undefined}
              aria-hidden={!on}
              className={`h-full w-[86cqw] shrink-0 snap-center ${on ? "z-10 [--near:1]" : "[--near:0]"}`}
            >
              {/* The slide itself never moves: the browser snaps to it. Its contents do. */}
              <div
                className="flex h-full items-end justify-center pb-9 pt-6 [container-type:size]"
                style={{
                opacity: zoomed && !on ? 0 : "calc(0.35 + 0.65 * min(1, 1.6 * var(--near)))",
                transform: "scale(calc(0.82 + 0.18 * var(--near)))",
                filter: "grayscale(calc(1 - min(1, 1.6 * var(--near))))",
              }}
            >
              <ProductMachine
                product={p}
                view={on ? view : undefined}
                detail={on ? detail : null}
                onDetail={on ? focusDetail : undefined}
                boxRef={on ? boxRef : undefined}
                dragging={on && dragging}
                eager={close}
                sizes={STAGE_SIZES}
              />
              </div>
            </li>
          );
        })}
      </ul>
      {zoomed && (
        <button
          type="button"
          onClick={() => focusDetail(null)}
          className={`absolute left-1/2 top-2 z-20 flex h-11 -translate-x-1/2 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#0b0f1a] pl-5 pr-4 text-sm text-white ${FOCUS}`}
        >
          {product.details.find((x) => x.label === detail)?.label ?? "Zoomed in"}
          <X className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">Show the whole machine</span>
        </button>
      )}
    </>
  );
}
