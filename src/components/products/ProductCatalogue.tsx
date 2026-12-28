"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { DIVISIONS, type DivisionId } from "@/lib/divisions";
import { DIVISION_CONTENT } from "@/lib/divisionContent";
import { PRODUCTS, productPath, productsIn } from "@/lib/products";
import { FOCUS_RING, GUTTER } from "@/components/home/motion";

/** Every product, by division, with a division filter and a name search. */
export default function ProductCatalogue() {
  const [division, setDivision] = useState<DivisionId | null>(null);
  const [text, setText] = useState("");
  const words = text.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const groups = DIVISIONS.filter((d) => !division || d.id === division)
    .map((d) => ({
      d,
      items: productsIn(d.id).filter((p) => words.every((w) => `${p.name} ${d.name}`.toLowerCase().includes(w))),
    }))
    .filter((g) => g.items.length > 0);
  const found = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <section className={`bg-white pb-24 pt-28 lg:pb-[120px] lg:pt-[clamp(120px,10.5cqw,180px)] ${GUTTER}`}>
      <h1 className="font-tertiary text-[clamp(44px,6cqw,104px)] font-normal leading-[1.02] tracking-[-0.05em]">
        <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <span className="line-rise block">
            All <b className="font-semibold">products</b>
          </span>
        </span>
      </h1>

      <div className="mt-10 flex flex-col gap-6 lg:mt-12 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by division" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {[null, ...DIVISIONS].map((d) => {
            const on = division === (d?.id ?? null);
            return (
              <button
                key={d?.id ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => setDivision(d?.id ?? null)}
                className={`flex h-11 shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border px-5 text-sm font-medium transition-colors ${FOCUS_RING} ${
                  on ? "border-brand bg-brand text-white" : "border-slate-200 hover:border-slate-400"
                }`}
              >
                {d && <span aria-hidden="true" className="h-1 w-4 rounded-full" style={{ backgroundColor: on ? "#ffffff" : d.color }} />}
                {d?.name ?? "All"}
                <span className={on ? "text-white/80" : "text-slate-500"}>{(d ? productsIn(d.id) : PRODUCTS).length}</span>
              </button>
            );
          })}
        </div>
        <label className="flex h-11 items-center gap-3 border-b border-slate-300 focus-within:border-brand lg:w-[260px] lg:shrink-0">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search products"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-slate-500"
          />
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
        </label>
      </div>
      <p role="status" className="sr-only">
        {found} products shown
      </p>

      {groups.map(({ d, items }) => (
        <section key={d.id} aria-labelledby={`${d.id}-products`} className="division-in mt-14 grid gap-5 lg:mt-20 lg:grid-cols-[minmax(0,21%)_minmax(0,1fr)]">
          <div className="border-t-[5px] pt-5" style={{ borderColor: d.color }}>
            <h2 id={`${d.id}-products`} className="font-display text-4xl uppercase leading-[0.98] lg:text-[clamp(30px,2.7cqw,46px)]">
              {d.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">{d.tagline}</p>
            <Link
              href={`/divisions/${d.id}`}
              className={`group mt-5 inline-flex items-center gap-2.5 text-sm font-semibold ${FOCUS_RING}`}
              style={{ color: DIVISION_CONTENT[d.id].theme.text }}
            >
              Visit {d.name}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-1.5 lg:grid-cols-4 lg:border-t-[5px] lg:pt-1.5" style={{ borderColor: d.color }}>
            {items.map((p) => (
              <li key={p.slug} className="min-w-0">
                <Link
                  href={productPath(p)}
                  className={`group relative flex aspect-[4/3.6] flex-col justify-end overflow-hidden rounded-[4px] bg-[#f2f2f3] ${FOCUS_RING}`}
                >
                  {/* The site's tilted square, a quarter turn on hover. */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[26%] top-[14%] aspect-square w-[48%] -rotate-[14deg] rounded-[16%] opacity-0 transition-[rotate,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:rotate-[76deg] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    style={{ backgroundColor: d.color }}
                  />
                  <span className="absolute inset-x-[11%] bottom-[28%] top-[12%]">
                    <Image
                      src={p.src}
                      alt={p.name}
                      fill
                      sizes="(max-width: 1023px) 40vw, 16vw"
                      className="object-contain drop-shadow-[0_10px_8px_rgba(15,23,42,0.22)] transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </span>
                  <span className="relative truncate px-3 pb-3 text-xs font-medium sm:px-4 sm:pb-4 sm:text-sm">{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {found === 0 && (
        <p className="mt-20 text-lg text-slate-500">
          Nothing matches “{text.trim()}”.{" "}
          <Link href="/contact" className="font-semibold text-brand underline underline-offset-4">
            Ask us about it
          </Link>
        </p>
      )}
    </section>
  );
}
