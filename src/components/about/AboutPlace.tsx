"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ABOUT } from "@/lib/about";
import { DISPLAY, GUTTER, useMotion, useReveal } from "@/components/home/motion";

const FRAMES = [
  { box: "col-span-7 lg:col-span-8", ratio: "h-[54cqw] lg:h-[44cqw]", sizes: "(max-width: 1023px) 90vw, 62vw", at: "object-[86%_75%] lg:object-[70%_75%]" },
  { box: "col-span-5 lg:col-span-4", ratio: "h-[39cqw] lg:h-[32cqw]", sizes: "(max-width: 1023px) 70vw, 45vw", at: "object-[100%_50%]" },
];

/** What Four Lines stands for, told beside its own road and yard photos. */
export default function AboutPlace() {
  const ref = useRef<HTMLElement>(null);

  useReveal(ref);
  useMotion(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-frame]").forEach((frame) => {
      // Each photo opens from its foot up, then drifts inside its frame.
      gsap.from(frame, {
        clipPath: "inset(100% 0% 0% 0% round 10px)",
        duration: 1.3,
        ease: "expo.inOut",
        scrollTrigger: { trigger: frame, start: "top 85%", once: true },
      });
      gsap.fromTo(
        frame.firstElementChild,
        { yPercent: -5 },
        { yPercent: 5, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } }
      );
    });
  });

  return (
    <section ref={ref} className={`bg-white pb-24 lg:pb-[clamp(110px,10cqw,180px)] ${GUTTER}`}>
      <div data-reveal className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,34cqw)] lg:gap-16">
        <h2 className={DISPLAY}>
          What we really build <b className="lg:block">is trust</b>
        </h2>
        <div className="space-y-5 text-base leading-relaxed lg:pt-2 lg:text-lg">
          <p>{ABOUT.story[0]}</p>
          <p className="text-slate-500">{ABOUT.story[1]}</p>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-12 items-end gap-3 sm:gap-5 lg:mt-[7cqw] lg:gap-6">
        {ABOUT.photos.map((p, i) => (
          <figure key={p.src} className={`min-w-0 ${FRAMES[i].box}`}>
            <div data-frame className={`relative overflow-hidden rounded-[10px] ${FRAMES[i].ratio}`}>
              <div className="absolute inset-x-0 -inset-y-[6%]">
                <Image src={p.src} alt={p.alt} fill sizes={FRAMES[i].sizes} className={`object-cover ${FRAMES[i].at}`} />
              </div>
            </div>
            <figcaption className="mt-2.5 text-xs leading-snug text-slate-500 sm:text-sm lg:mt-3">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
