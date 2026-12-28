"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ABOUT } from "@/lib/about";
import { GUTTER, WordFill, useMotion } from "@/components/home/motion";

/** One sentence and three facts, with room around them. */
export default function AboutStory() {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (root) => {
    const facts = root.querySelectorAll("[data-fact]");
    gsap.from(facts, {
      yPercent: 105,
      duration: 1.1,
      ease: "expo.out",
      stagger: 0.1,
      scrollTrigger: { trigger: root.querySelector("dl"), start: "top 88%" },
    });
  });

  return (
    <section ref={ref} className={`bg-white py-28 lg:py-[clamp(140px,14cqw,240px)] ${GUTTER}`}>
      <WordFill lines={ABOUT.statement} />
      <dl className="mt-20 grid grid-cols-3 gap-4 text-center lg:mt-[9cqw] lg:gap-12">
        {ABOUT.facts.map((f) => (
          <div key={f.label} className="flex min-w-0 flex-col-reverse justify-end">
            <dt className="mt-2 text-sm text-slate-500 lg:text-lg">{f.label}</dt>
            <dd className="overflow-hidden text-[clamp(44px,8cqw,140px)] font-light leading-[1.05] tracking-[-0.06em]">
              <span data-fact className="block">
                {f.value}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
