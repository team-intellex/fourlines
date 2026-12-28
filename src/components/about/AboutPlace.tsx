"use client";

import { useRef } from "react";
import Image from "next/image";
import { ABOUT } from "@/lib/about";
import { DISPLAY, GUTTER, useReveal } from "@/components/home/motion";

const FRAMES = [
  { box: "lg:col-span-8", ratio: "aspect-[1.4] lg:aspect-auto lg:h-[44cqw]", sizes: "(max-width: 1023px) 100vw, 62vw", at: "object-[70%_75%]" },
  { box: "lg:col-span-4", ratio: "aspect-[1.4] lg:aspect-auto lg:h-[32cqw]", sizes: "(max-width: 1023px) 100vw, 45vw", at: "object-[100%_50%]" },
];

/** What Four Lines stands for, told beside its own road and yard photos. */
export default function AboutPlace() {
  const ref = useRef<HTMLElement>(null);

  useReveal(ref);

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

      <div className="mt-16 grid gap-8 lg:mt-[7cqw] lg:grid-cols-12 lg:items-end lg:gap-6">
        {ABOUT.photos.map((p, i) => (
          <figure key={p.src} data-reveal className={`min-w-0 ${FRAMES[i].box}`}>
            <div className={`relative overflow-hidden rounded-[10px] ${FRAMES[i].ratio}`}>
              <Image src={p.src} alt={p.alt} fill sizes={FRAMES[i].sizes} className={`object-cover ${FRAMES[i].at}`} />
            </div>
            <figcaption className="mt-3 text-sm text-slate-500">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
