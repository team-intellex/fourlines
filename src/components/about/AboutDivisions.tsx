"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ABOUT_MACHINES } from "@/lib/about";
import { DIVISIONS } from "@/lib/divisions";
import { DISPLAY, FOCUS_RING, GUTTER } from "@/components/home/motion";

/** The four divisions as four large names. On wide screens the one pointed at brings its machine and turns the square. */
export default function AboutDivisions() {
  const [active, setActive] = useState(0);

  return (
    <section className={`overflow-x-clip bg-white py-24 lg:py-[clamp(110px,10cqw,180px)] ${GUTTER}`}>
      <h2 className={DISPLAY}>
        One company, <b>four divisions</b>
      </h2>
      <div className="mt-10 grid lg:mt-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,40cqw)] lg:items-center lg:gap-[5cqw]">
        <ul className="min-w-0">
          {DIVISIONS.map((d, i) => (
            <li key={d.id}>
              <Link
                href={`/divisions/${d.id}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group flex min-w-0 items-center gap-5 py-3 font-display text-[clamp(19px,2.6cqw,44px)] font-normal uppercase leading-[1.15] tracking-[-0.01em] transition-colors duration-500 lg:py-[0.7cqw] ${FOCUS_RING} ${
                  i === active ? "lg:text-[#0a1230]" : "lg:text-slate-400"
                }`}
              >
                <span className="min-w-0">{d.name}</span>
                <ArrowRight
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className={`hidden h-[0.8em] w-[0.8em] shrink-0 transition-[opacity,translate] duration-500 ease-out lg:block ${
                    i === active ? "opacity-100" : "-translate-x-4 opacity-0"
                  }`}
                />
                <span aria-hidden="true" className="relative ml-auto flex h-[76px] w-[104px] shrink-0 items-center justify-center lg:hidden">
                  <span className="absolute h-[58px] w-[58px] rotate-[14deg] rounded-[14%]" style={{ backgroundColor: d.color }} />
                  <Image src={ABOUT_MACHINES[d.id].src} alt="" fill sizes="104px" className="object-contain" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="relative hidden aspect-square min-w-0 lg:block">
          <div
            aria-hidden="true"
            className="absolute inset-[15%] rounded-[14%] transition-[rotate,background-color] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
            style={{ rotate: `${active * 90 - 14}deg`, backgroundColor: DIVISIONS[active].color }}
          />
          {DIVISIONS.map((d, i) => (
            <div
              key={d.id}
              aria-hidden={i !== active}
              className={`absolute inset-x-0 inset-y-[14%] transition-[opacity,translate] ease-out motion-reduce:transition-none ${
                i === active
                  ? "translate-x-0 opacity-100 delay-200 duration-700"
                  : `opacity-0 duration-300 ${i < active ? "translate-x-[14%]" : "-translate-x-[14%]"}`
              }`}
            >
              <Image
                src={ABOUT_MACHINES[d.id].src}
                alt={ABOUT_MACHINES[d.id].alt}
                fill
                sizes="(max-width: 1023px) 1px, 40vw"
                className="object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.22)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
