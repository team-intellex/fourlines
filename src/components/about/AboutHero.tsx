"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ABOUT } from "@/lib/about";
import { GUTTER, HERO_TURN, rideScroll, useMotion } from "@/components/home/motion";

/**
 * One line of type, and one machine that drives in along its ground line and
 * stops. Scrolling turns the square behind it, as in every hero of the site.
 */
export default function AboutHero() {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useMotion(ref, (root) => {
    const shape = root.querySelector("[data-shape]");
    const riding = rideScroll(root, [[shape, { transform: ["rotate(0deg)", `rotate(${HERO_TURN.rotate}deg)`] }]]);
    if (riding) return riding;
    gsap.to(shape, {
      rotate: HERO_TURN.rotate,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
    });
  });

  return (
    <section ref={ref} className="relative flex min-h-[min(100svh,760px)] flex-col overflow-clip bg-white pt-28 lg:min-h-[max(100svh,620px)] lg:pt-[clamp(116px,17svh,190px)]">
      <div className={`${GUTTER} grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26cqw)] lg:items-end lg:gap-12`}>
        <h1 className="font-display font-normal uppercase leading-[1.02] tracking-[-0.01em] text-[clamp(36px,min(5.6cqw,12svh),100px)]">
          {ABOUT.title.map((line, i) => (
            <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <span className={"line-rise block"} style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
                {line}{" "}
              </span>
            </span>
          ))}
        </h1>
        <p className="line-rise-soft max-w-[340px] text-pretty text-base leading-relaxed text-slate-500 lg:pb-[0.6cqw] lg:text-lg" style={{ animationDelay: "0.4s" }}>
          {ABOUT.intro}
        </p>
      </div>

      {/* Everything stands on the line: whatever falls below it is cut away. */}
      <div className="relative mt-10 min-h-[250px] flex-1 overflow-hidden lg:mt-6">
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 aspect-square h-[104%] max-h-[92cqw] -translate-x-1/2 translate-y-[24%] sm:bottom-auto sm:left-[56%] sm:top-[9cqw] sm:h-auto sm:max-h-none sm:w-[74cqw] sm:translate-y-0 lg:left-[60%] lg:top-[min(5.5cqw,18%)] lg:w-[48cqw]">
          <div className="h-full w-full -rotate-[14deg]">
            <div data-shape className="h-full w-full rounded-[14%] bg-brand" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 top-[8%] sm:top-[24%]">
          <div className="absolute bottom-0 left-1/2 h-full w-[88cqw] -translate-x-1/2 lg:left-[60%] lg:w-[56cqw]">
            <div data-ready={ready} className="drive-in relative h-full w-full">
              <Image
                src="/images/products/tipper-trucks-cutout.webp"
                alt="Fleet of Four Lines tipper trucks with bodies raised"
                fill
                priority
                sizes="(max-width: 1023px) 88vw, 56vw"
                onLoad={() => setReady(true)}
                onError={() => setReady(true)}
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="h-px bg-[#0a1230]" />
    </section>
  );
}
