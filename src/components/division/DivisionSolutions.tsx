"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DivisionId } from "@/lib/divisions";
import { DIVISION_CONTENT } from "@/lib/divisionContent";
import { productPath, productsIn } from "@/lib/products";
import { RANGE } from "@/lib/range";
import CategoryItems from "@/components/products/CategoryList";
import ProductPicture from "@/components/product/ProductPicture";

const COLUMNS: Record<number, string> = { 1: "lg:grid-cols-2", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 5: "lg:grid-cols-3", 6: "lg:grid-cols-3", 9: "lg:grid-cols-3" };

const RANGE_TITLE: Record<DivisionId, string> = {
  mobility: "Everything we build for the road",
  storage: "Everything we build to store and process",
  enclosure: "Everything we build to house and power",
  rental: "Everything we rent and service",
};

/** "Our wide range of solutions": a division's products, then everything else it makes, by category. */
export default function DivisionSolutions({ division }: { division: DivisionId }) {
  const { theme, solutions } = DIVISION_CONTENT[division];
  const items = productsIn(division);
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

        {/* One full row on desktop, whatever the number; on phones an odd first card takes the whole width. */}
        <ul className={`mt-7 grid grid-cols-2 gap-1.5 ${COLUMNS[items.length] ?? "lg:grid-cols-4"}`}>
          {items.map((p, i) => (
            <li key={p.slug} className={`min-w-0 division-in ${items.length % 2 && i === 0 ? "col-span-2 lg:col-span-1" : ""}`}>
              <Link
                href={productPath(p)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-active={i === active || undefined}
                className={`group relative flex aspect-[4/3] ${items.length === 2 ? "lg:aspect-[2/1]" : ""} flex-col justify-end overflow-hidden rounded-[4px] bg-[#f2f2f3] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2`}
                style={{ ["--tw-ring-color" as string]: `${theme.text}80`, ["--accent" as string]: theme.text }}
              >
                {/* accent face, faded in so the gradient can transition */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-data-active:opacity-100"
                  style={{ background: theme.cardFace }}
                />
                <ProductPicture
                  photo={p.photos[0]}
                  sizes="(max-width: 1024px) 90vw, 46vw"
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
                    className="hidden sm:flex items-center gap-1.5 shrink-0 font-tertiary text-sm opacity-0 -translate-x-1 transition-all duration-300 group-data-active:opacity-100 group-data-active:translate-x-0"
                    style={{ color: theme.cardText }}
                  >
                    Learn more <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="grid gap-8 py-14 lg:grid-cols-[minmax(0,24%)_minmax(0,1fr)] lg:gap-10 lg:py-20">
          <h3 className="font-tertiary text-2xl font-light leading-tight tracking-[-0.03em] text-[#15233f] xl:text-[32px]">
            {RANGE_TITLE[division]}
          </h3>
          <dl>
            {RANGE[division].map(({ name, text, items }) => (
              <div key={name} className="grid gap-4 border-t border-slate-200 py-6 sm:grid-cols-[minmax(0,34%)_minmax(0,1fr)] sm:gap-8">
                <dt className="font-tertiary text-lg font-medium leading-snug text-[#15233f]">
                  {name}
                  <span className="mt-1 block text-sm font-normal leading-relaxed text-slate-500">{text}</span>
                </dt>
                <dd>
                  <CategoryItems division={division} items={items} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
