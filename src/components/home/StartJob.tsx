"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { DIVISIONS } from "@/lib/divisions";
import { FOCUS_RING, GUTTER, WordFill, useMotion } from "@/components/home/motion";

export default function StartJob() {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (root) => {
    const bars = root.querySelectorAll("[data-bar]");
    gsap.fromTo(
      bars,
      { clipPath: "inset(0% 100% 0% 0% round 8px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 8px)",
        duration: 1,
        stagger: 0.12,
        ease: "expo.inOut",
        scrollTrigger: { trigger: bars[0], start: "top 90%" },
      }
    );
  });

  return (
    <section ref={ref} className={`bg-white py-24 lg:py-[120px] ${GUTTER}`}>
      <div className="grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-16">
        <WordFill lines={["What do you need to", "move, store, protect or hire?"]} />
        <p className="max-w-[520px] text-base leading-relaxed text-slate-500 lg:justify-self-end lg:text-lg">
          Pick a division and send us the job. The right team will come back to you with options and a quote.
        </p>
      </div>
      <div className="mt-12 flex flex-col gap-2.5 lg:flex-row">
        {DIVISIONS.map((d) => (
          <Link
            key={d.id}
            data-bar
            href={`/divisions/${d.id}`}
            className={`group flex h-[92px] min-w-0 items-center justify-between gap-4 rounded-lg px-6 font-display text-base uppercase transition-[flex-grow] duration-500 ease-out lg:flex-[1_1_0%] xl:text-lg lg:hover:grow-[1.5] ${FOCUS_RING}`}
            style={{ backgroundColor: d.color, color: d.light ? "#18220a" : "#ffffff" }}
          >
            <span className="min-w-0 leading-tight">{d.name}</span>
            <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-1.5" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
