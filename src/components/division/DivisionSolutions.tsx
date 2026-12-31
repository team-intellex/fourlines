"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { DivisionId } from "@/lib/divisions";
import { DIVISION_CONTENT } from "@/lib/divisionContent";
import { CATALOGUE } from "@/lib/catalogue";
import ProductLink from "@/components/product/ProductLink";
import ProductPicture from "@/components/product/ProductPicture";

/**
 * How many cards each desktop row holds, so that every row is full whatever the
 * number of products: four to a row, with wider cards in the last ones.
 */
function rows(count: number): number[] {
  if (count <= 4) return [count];
  if (count === 5) return [3, 2];
  if (count === 6 || count === 9) return Array(count / 3).fill(3);
  const last = count % 4;
  const full = Math.floor(count / 4);
  // One card alone would be a whole row wide: share the last five as three and two.
  if (last === 1) return [...Array(full - 1).fill(4), 3, 2];
  return [...Array(full).fill(4), ...(last ? [last] : [])];
}
const SPAN: Record<number, string> = { 1: "lg:col-span-12", 2: "lg:col-span-6", 3: "lg:col-span-4", 4: "lg:col-span-3" };

/** "Our wide range of solutions": every product of the division, from the same list as All Products. */
export default function DivisionSolutions({ division }: { division: DivisionId }) {
  const { theme, solutions } = DIVISION_CONTENT[division];
  const items = CATALOGUE[division];
  const spans = rows(items.length).flatMap((n) => Array<string>(n).fill(SPAN[n]));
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
            className="font-tertiary text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]"
            style={{ color: theme.text }}
          >
            {solutions.eyebrow}
          </p>
          <h2
            id={titleId}
            className="mt-4 font-display font-normal uppercase text-[26px] sm:text-[32px] xl:text-[38px] leading-[1.1] tracking-[-0.01em] text-[#15233f] break-words"
          >
            Our wide
            <br />
            range of solutions
          </h2>
        </div>

        {/* Only full rows on desktop; on phones an odd first card takes the whole width. */}
        <ul className="mt-7 grid grid-cols-2 gap-1.5 lg:grid-cols-12">
          {items.map((p, i) => (
            <li key={p.name} className={`min-w-0 division-in ${items.length % 2 && i === 0 ? "col-span-2" : ""} ${spans[i]}`}>
              <ProductLink
                division={division}
                card={p}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-active={i === active || undefined}
                className="group relative flex aspect-[4/3] lg:aspect-auto lg:h-[clamp(200px,18cqw,380px)] flex-col justify-end overflow-hidden rounded-[4px] bg-[#f2f2f3] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{ ["--tw-ring-color" as string]: `${theme.text}80`, ["--accent" as string]: theme.text }}
              >
                {/* accent face, faded in so the gradient can transition */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-data-active:opacity-100"
                  style={{ background: theme.cardFace }}
                />
                <ProductPicture
                  photo={p.photo}
                  sizes="(max-width: 1023px) 48vw, 32vw"
                  cutout="inset-x-[11%] top-[13%] bottom-[27%]"
                  full="inset-x-0 top-0 bottom-[44px] sm:bottom-[60px]"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="relative flex items-center justify-between gap-3 px-3 sm:px-5 pb-3 sm:pb-5">
                  <span
                    className="min-w-0 truncate font-tertiary text-xs sm:text-sm text-slate-800 transition-colors duration-300 group-data-active:text-(--card-text)"
                    style={{ ["--card-text" as string]: theme.cardText }}
                  >
                    {p.name}
                  </span>
                  <span
                    className="hidden sm:max-lg:flex min-[1360px]:flex items-center gap-1.5 shrink-0 font-tertiary text-sm opacity-0 -translate-x-1 transition-all duration-300 group-data-active:opacity-100 group-data-active:translate-x-0"
                    style={{ color: theme.cardText }}
                  >
                    {p.path ? "Learn more" : "Ask for a quote"} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </span>
              </ProductLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
