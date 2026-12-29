"use client";

import { useRef } from "react";
import { ABOUT } from "@/lib/about";
import { DISPLAY, GUTTER, useReveal } from "@/components/home/motion";

/** One sentence and three facts, with room around them. */
export default function AboutStory() {
  const ref = useRef<HTMLElement>(null);

  useReveal(ref);

  return (
    <section ref={ref} className={`bg-white py-28 lg:py-[clamp(140px,14cqw,240px)] ${GUTTER}`}>
      <h2 data-reveal className={DISPLAY}>
        {ABOUT.statement.map((line) => (
          <span key={line} className="lg:block lg:whitespace-nowrap">
            {line.split("*").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}{" "}
          </span>
        ))}
      </h2>
      <dl data-reveal className="mt-20 grid grid-cols-3 gap-4 text-center lg:mt-[9cqw] lg:gap-12">
        {ABOUT.facts.map((f) => (
          <div key={f.label} className="flex min-w-0 flex-col-reverse justify-end">
            <dt className="mt-2 text-sm text-slate-500 lg:text-lg">{f.label}</dt>
            <dd className="font-display text-[clamp(34px,6.6cqw,116px)] leading-[1.05] tracking-[-0.02em]">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
