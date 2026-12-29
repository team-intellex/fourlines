"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { DISPLAY, GUTTER, useMotion } from "@/components/home/motion";

const STANDARDS = [
  { value: "UL 142", label: "Fuel tanks" },
  { value: "DNV", label: "Offshore units" },
  { value: "ISO", label: "Tank containers" },
];

/**
 * The section holds still while you scroll: the fleet is first drawn as a
 * blueprint, then the real photo is built over the drawing. The line art is
 * traced from the photo itself (tipper-fleet-blueprint.webp).
 *
 * --draw and --built (0–100) say how much of each layer shows; both default to
 * 100, so without animation the finished photo is simply there.
 */
export default function BlueprintToBuilt() {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (root) => {
    const q = gsap.utils.selector(root);
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top 60%", end: "bottom bottom", scrub: 0.4 },
      })
      // Clockwise, like the hero's square.
      .fromTo(q("[data-shape]"), { rotate: -52 }, { rotate: -14, duration: 10 }, 0)
      .fromTo(q("[data-grid]"), { opacity: 0 }, { opacity: 1, duration: 1.5 }, 0)
      .fromTo(q("[data-stage]"), { "--draw": 0 }, { "--draw": 100, duration: 3.6 }, 0.6)
      .fromTo(q("[data-stage]"), { "--built": 0 }, { "--built": 100, duration: 3.8 }, 4.6)
      .fromTo(q("[data-scan]"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 4.6)
      .to(q("[data-scan]"), { opacity: 0, duration: 0.2 }, 8.3)
      .to(q("[data-grid]"), { opacity: 0, duration: 1.6 }, 6.8)
      .from(q("[data-standard]"), { opacity: 0, x: -40, duration: 0.9, stagger: 1.1 }, 5)
      .to({}, { duration: 0.8 });
  });

  return (
    <section ref={ref} aria-label="Standards" data-nav-dark="" className="relative h-[230vh] bg-brand text-white lg:h-[300vh] motion-reduce:h-auto lg:motion-reduce:h-auto">
      <div className="sticky top-0 h-svh min-h-[600px] overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <div data-shape className="absolute left-[36%] top-[4%] aspect-square w-[max(110cqw,110vh)] -rotate-[14deg] rounded-[15%] bg-black/15" />
        </div>

        {/* Drafting grid: four columns with a node at every crossing. */}
        <div data-grid className="absolute inset-0 motion-reduce:hidden" aria-hidden="true">
          {[0, 25, 50, 75, 100].map((x) => (
            <span key={`v${x}`} className="absolute inset-y-0 w-px bg-white/20" style={{ left: `calc(3.9% + ${x * 0.922}%)` }} />
          ))}
          {[22, 55, 88].map((y) => (
            <span key={`h${y}`} className="absolute inset-x-0 h-px bg-white/20" style={{ top: `${y}%` }}>
              {[0, 25, 50, 75, 100].map((x) => (
                <span key={x} className="absolute -top-[2px] h-[5px] w-[5px] -translate-x-[2px] rounded-full bg-white" style={{ left: `calc(3.9% + ${x * 0.922}%)` }} />
              ))}
            </span>
          ))}
        </div>

        <h2 className={`relative pt-28 lg:pt-[128px] ${GUTTER} ${DISPLAY}`}>
          <span className="block">
            Tested on <b>GCC terrain.</b>
          </span>
          <span className="block">
            Built to <b>global standards.</b>
          </span>
        </h2>

        <div
          data-stage
          className="absolute bottom-[34%] right-[-14%] aspect-[2247/1136] w-[122%] lg:bottom-[5%] lg:right-[1%] lg:w-[min(77cqw,122vh)]"
          style={{ ["--draw" as string]: 100, ["--built" as string]: 100 }}
        >
          <span
            aria-hidden="true"
            className="absolute bottom-[-1%] left-[10%] h-[9%] w-[86%] rounded-[50%] bg-[#041a63] blur-2xl"
            style={{ opacity: "calc(var(--built) * 0.006)" }}
          />
          <div className="absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--draw) * 1%) 0 calc(var(--built) * 1%))" }} aria-hidden="true">
            <Image src="/images/products/tipper-fleet-blueprint.webp" alt="" fill sizes="(max-width: 1023px) 122vw, 77vw" className="object-contain" />
          </div>
          <div className="absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--built) * 1%) 0 0)" }}>
            <Image src="/images/products/tipper-trucks-built-cutout.webp" alt="Fleet of Four Lines tipper trucks" fill sizes="(max-width: 1023px) 122vw, 77vw" className="object-contain" />
          </div>
          <span
            data-scan
            aria-hidden="true"
            className="absolute -inset-y-[6%] w-[2px] bg-white opacity-0"
            style={{ left: "calc(var(--built) * 1%)" }}
          />
        </div>

        <dl className={`absolute inset-x-0 bottom-8 grid grid-cols-3 gap-4 lg:bottom-[9%] lg:block lg:w-[calc(17cqw+3.9cqw)] lg:pr-0 ${GUTTER}`}>
          {STANDARDS.map((s) => (
            <div key={s.value} data-standard className="border-t border-white/35 py-4 lg:py-5">
              <dt className="text-2xl font-medium tracking-[-0.04em] lg:text-[34px] lg:leading-tight">{s.value}</dt>
              <dd className="mt-1 text-sm text-white/85 lg:text-[17px]">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
