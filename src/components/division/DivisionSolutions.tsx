"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { DivisionId } from "@/lib/divisions";
import { DIVISION_CONTENT } from "@/lib/divisionContent";

/** "Our wide range of solutions" — a division's product grid of cut-out photos. */
export default function DivisionSolutions({ division }: { division: DivisionId }) {
  const { theme, solutions } = DIVISION_CONTENT[division];
  const titleId = `${division}-solutions-title`;
  // One card is always highlighted, as in the design: the last one hovered or
  // focused (the second card to begin with).
  const [active, setActive] = useState(1);

  return (
    <section id="products" aria-labelledby={titleId} className="bg-white text-slate-900">
      {/* Heading and grid share one left edge (~33px from the page edge at
          1440px, as the grid in the mock); almost no gap before the divisions panel. */}
      <div className="px-3 sm:px-5 lg:px-[33px] pt-12 lg:pt-[53px] pb-3 lg:pb-[15px]">
        <div>
          {/* Same eyebrow style as the division name in the intro above. */}
          <p
            className="font-secondary text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em]"
            style={{ color: theme.text }}
          >
            {solutions.eyebrow}
          </p>
          <h2
            id={titleId}
            className="mt-4 font-tertiary font-light text-4xl xl:text-[44px] leading-[1.05] tracking-[-0.03em] text-[#15233f] break-words"
          >
            Our wide
            <br />
            range of solutions
          </h2>
        </div>

        {/* 4 across, or 3 when that leaves no half-empty last row (6 products) */}
        <ul
          className={`mt-7 grid grid-cols-2 gap-1.5 ${
            solutions.items.length % 4 !== 0 && solutions.items.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"
          }`}
        >
          {solutions.items.map((s, i) => (
            <li key={s.name} className="min-w-0 division-in">
              <a
                href="#contact"
                aria-label={`${s.name} — enquire`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-active={i === active || undefined}
                className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[4px] bg-[#f2f2f3] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{ ["--tw-ring-color" as string]: `${theme.text}80` }}
              >
                {/* accent face, faded in so the gradient can transition */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-data-active:opacity-100"
                  style={{ background: theme.cardFace }}
                />
                <span className="absolute inset-x-[11%] top-[13%] bottom-[31%]">
                  <Image
                    src={`/images/${division}/cutouts/${s.image}.png`}
                    alt={s.name}
                    fill
                    sizes="(max-width: 1024px) 40vw, 22vw"
                    className="object-contain drop-shadow-[0_10px_8px_rgba(15,23,42,0.22)] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </span>
                <span className="relative flex items-center justify-between gap-3 px-3 sm:px-5 pb-3 sm:pb-5">
                  <span
                    className="min-w-0 truncate font-tertiary text-xs sm:text-sm text-slate-800 transition-colors duration-300 group-data-active:text-(--card-text)"
                    style={{ ["--card-text" as string]: theme.cardText }}
                  >
                    {s.name}
                  </span>
                  <span
                    className="hidden sm:flex items-center gap-1.5 shrink-0 font-tertiary text-sm opacity-0 -translate-x-1 transition-all duration-300 group-data-active:opacity-100 group-data-active:translate-x-0"
                    style={{ color: theme.cardText }}
                  >
                    Learn more <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
