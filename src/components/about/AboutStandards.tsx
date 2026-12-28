"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ABOUT } from "@/lib/about";
import { DISPLAY, GUTTER, useMotion } from "@/components/home/motion";

/** What Four Lines works by, who it works for, and the standards it builds to. */
export default function AboutStandards() {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, (root) => {
    // Each list draws its lines from the left, then lifts its text into place.
    root.querySelectorAll<HTMLElement>("[data-list]").forEach((list) => {
      const q = gsap.utils.selector(list);
      gsap
        .timeline({ scrollTrigger: { trigger: list, start: "top 84%" } })
        .from(q("[data-line]"), { scaleX: 0, duration: 1.1, ease: "expo.inOut", stagger: 0.06 }, 0)
        .from(q("[data-item]"), { y: 22, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.06 }, 0.35);
    });
  });

  return (
    <div ref={ref}>
      <section className={`bg-[#f1f2f4] py-24 lg:py-[clamp(110px,10cqw,180px)] ${GUTTER}`}>
        <h2 className={DISPLAY}>
          What we <b>work by</b>
        </h2>
        <ul data-list className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-[5cqw] lg:grid-cols-4">
          {ABOUT.values.map((v) => (
            <li key={v.name} className="min-w-0">
              <span data-line aria-hidden="true" className="block h-px origin-left bg-[#0a1230]" />
              <div data-item className="pt-5">
                <h3 className="text-xl font-semibold tracking-[-0.02em] lg:text-2xl">{v.name}</h3>
                <p className="mt-2 max-w-[300px] text-pretty text-base leading-relaxed text-slate-600">{v.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={`grid gap-12 bg-white py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,46cqw)] lg:gap-16 lg:py-[clamp(110px,10cqw,180px)] ${GUTTER}`}>
        <div className="min-w-0">
          <h2 className={DISPLAY}>
            Trusted <b>across borders</b>
          </h2>
          <p className="mt-6 max-w-[380px] text-pretty text-base leading-relaxed text-slate-500 lg:text-lg">
            We deliver across the {ABOUT.regions.slice(0, -1).join(", ")} and {ABOUT.regions.at(-1)}.
          </p>
        </div>
        <ul data-list aria-label="Industries we serve">
          {ABOUT.industries.map((name) => (
            <li key={name}>
              <span data-line aria-hidden="true" className="block h-px origin-left bg-slate-300" />
              <span data-item className="block py-4 text-[clamp(22px,2.3cqw,38px)] leading-tight tracking-[-0.03em] lg:py-[1.25cqw]">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`bg-brand py-24 text-white lg:py-[clamp(110px,10cqw,180px)] ${GUTTER}`}>
        <h2 className={DISPLAY}>
          Built to <b>recognised standards</b>
        </h2>
        <ul data-list className="mt-12 grid grid-cols-2 gap-x-6 gap-y-9 lg:mt-[5cqw] lg:grid-cols-4 lg:gap-y-14">
          {ABOUT.certifications.map((c) => (
            <li key={c.code} className="min-w-0">
              <span data-line aria-hidden="true" className="block h-px origin-left bg-white/50" />
              <div data-item className="pt-4 lg:pt-5">
                <h3 className="text-lg font-semibold tracking-[-0.02em] lg:text-2xl">{c.code}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/85 lg:text-base">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
