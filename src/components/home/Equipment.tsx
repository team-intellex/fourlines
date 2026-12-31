"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { DIVISION_BY_ID } from "@/lib/divisions";
import type { ProductCard } from "@/lib/products";
import { FOCUS_RING, GUTTER, WordFill, useMotion } from "@/components/home/motion";

/** The products shown here, by division and the last part of their address. */
const FEATURED = ["mobility", "fuel-water-tankers"];
const CARDS = [
  ["storage", "mixing-acid-tanks"],
  ["enclosure", "generator-housings"],
  ["rental", "iso-frac-tank-leasing"],
  ["mobility", "tipper-truck-bodies"],
];

/** The chosen product or, if it is no longer on the site, another of its division that isn't shown yet. */
function choose(products: ProductCard[]) {
  const shown = new Set<string>();
  return [FEATURED, ...CARDS].flatMap(([division, slug]) => {
    const own = products.filter((p) => p.division === division && p.photo && !shown.has(p.id));
    const product = own.find((p) => p.path?.endsWith(`/${slug}`)) ?? own.find((p) => ![FEATURED, ...CARDS].some(([, s]) => p.path?.endsWith(`/${s}`)));
    if (product) shown.add(product.id);
    return product ?? [];
  });
}

export default function Equipment({ products }: { products: ProductCard[] }) {
  const [featured, ...cards] = choose(products);
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (root) => {
    const q = gsap.utils.selector(root);
    const feature = root.querySelector("[data-feature]");
    // The big trailer drives in as the section scrolls up; its square keeps its own turn (30 to -14), as requested.
    gsap
      .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: feature, start: "top 95%", end: "center 52%", scrub: 0.5 } })
      .fromTo(q("[data-feature-shape]"), { xPercent: 60, rotate: 30 }, { xPercent: 0, rotate: -14 }, 0)
      .fromTo(q("[data-feature-machine]"), { xPercent: 65 }, { xPercent: 0 }, 0);
    q("[data-card]").forEach((card, i) => {
      gsap
        .timeline({ delay: (i % 2) * 0.1, scrollTrigger: { trigger: card, start: "top 88%" } })
        .fromTo(card, { clipPath: "inset(100% 0% 0% 0% round 8px)" }, { clipPath: "inset(0% 0% 0% 0% round 8px)", duration: 1, ease: "expo.out" })
        .from(card.querySelector("[data-card-image]"), { scale: 0.6, yPercent: 30, duration: 1.1, ease: "power3.out" }, 0.1);
    });
  });

  if (!featured) return null;
  return (
    <section ref={ref} id="products" className={`bg-white py-24 lg:py-[130px] ${GUTTER}`}>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <WordFill lines={["Equipment built", "for *real sites*"]} />
        <Link
          href="/products"
          className={`group inline-flex h-14 items-center gap-4 rounded-full bg-[#0a1230] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-brand ${FOCUS_RING}`}
        >
          View all products
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-2 @min-[1000px]:grid-cols-4 @min-[1000px]:grid-rows-2">
        <Link
          href={featured.path!}
          data-feature
          className={`group relative col-span-2 aspect-square overflow-hidden sm:aspect-[4/3] rounded-lg bg-[#f0f1f3] @min-[1000px]:row-span-2 ${FOCUS_RING}`}
        >
          <span
            data-feature-shape
            aria-hidden="true"
            className="absolute left-[56%] top-[-4%] @min-[1000px]:left-[58%] @min-[1240px]:left-[51%] aspect-square w-[85%] -rotate-[14deg] rounded-[17%] bg-[#2e1292]"
          />
          <span data-feature-machine className="absolute inset-x-[3%] top-[4%] block h-[74%]">
            <Image
              src={featured.photo!.src}
              alt={featured.photo!.alt}
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-contain drop-shadow-[0_24px_24px_rgba(10,18,48,0.3)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </span>
          <span className="absolute bottom-6 left-6 @min-[1000px]:bottom-8 @min-[1000px]:left-8">
            <span className="block font-display text-lg uppercase tracking-[-0.01em] @min-[1000px]:text-[22px] @min-[1240px]:text-[26px]">{featured.name}</span>
            <span className="mt-1 block text-sm text-slate-500 @min-[1000px]:text-base">Mobility</span>
          </span>
          <span className="absolute bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:rotate-45 @min-[1000px]:bottom-7 @min-[1000px]:right-7 @min-[1000px]:h-14 @min-[1000px]:w-14">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>

        {cards.map((product) => {
          const d = DIVISION_BY_ID[product.division];
          return (
            <Link
              key={product.id}
              href={product.path!}
              data-card
              className={`group relative flex aspect-[4/3] min-w-0 flex-col overflow-hidden rounded-lg bg-[#f0f1f3] @min-[1000px]:aspect-auto ${FOCUS_RING}`}
              style={{ ["--ink" as string]: d.light ? "#18220a" : "#ffffff" }}
            >
              {/* The division colour floods the card on hover. */}
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-full aspect-square w-[160%] -translate-x-1/2 rounded-[30%] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-[80%] group-hover:rotate-[20deg] group-focus-visible:-translate-y-[80%]"
                style={{ backgroundColor: d.color }}
              />
              <span data-card-image className="absolute inset-x-[14%] bottom-[28%] top-[9%] block">
                <Image
                  src={product.photo!.src}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 45vw, 22vw"
                  className="object-contain drop-shadow-[0_12px_12px_rgba(10,18,48,0.25)] transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                />
              </span>
              <span className="relative mt-auto flex items-center justify-between gap-2 px-4 pb-4 text-sm transition-colors duration-300 group-hover:text-(--ink) @min-[1000px]:px-6 @min-[1000px]:pb-5">
                <span className="min-w-0 truncate font-medium @min-[1000px]:text-base">{product.name}</span>
                <span className="hidden shrink-0 items-center gap-2 opacity-70 sm:flex">
                  <span className="h-1 w-4 rounded-full" style={{ backgroundColor: d.color }} aria-hidden="true" />
                  {d.shortName.charAt(0) + d.shortName.slice(1).toLowerCase()}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
