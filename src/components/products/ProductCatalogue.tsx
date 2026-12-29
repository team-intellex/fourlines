"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Search, SlidersHorizontal, X } from "lucide-react";
import { DIVISIONS, type DivisionId } from "@/lib/divisions";
import { DIVISION_CONTENT } from "@/lib/divisionContent";
import { productPath, productsIn } from "@/lib/products";
import { RANGE } from "@/lib/range";
import CategoryItems from "@/components/products/CategoryList";
import ProductPicture from "@/components/product/ProductPicture";
import { FOCUS_RING, GUTTER } from "@/components/home/motion";

const total = (id: DivisionId) => RANGE[id].reduce((n, c) => n + c.items.length, 0);

/** The client's whole range: Division > Category > Product, with filters and a search. */
export default function ProductCatalogue() {
  const [division, setDivision] = useState<DivisionId | null>(null);
  /** Chosen categories, as "division/category" because some names repeat. None means all. */
  const [picked, setPicked] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const words = text.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const match = (...parts: string[]) => {
    const all = parts.join(" ").toLowerCase();
    return words.every((w) => all.includes(w));
  };

  const chooseDivision = (id: DivisionId | null) => {
    setDivision(id);
    setPicked([]);
  };
  const toggle = (id: DivisionId, name: string) => {
    const key = `${id}/${name}`;
    // A category from another division widens the page to all divisions again.
    if (division && division !== id) setDivision(null);
    setPicked(picked.includes(key) ? picked.filter((k) => k !== key) : [...picked, key]);
  };

  const groups = DIVISIONS.filter((d) => !division || d.id === division)
    .map((d) => ({
      d,
      categories: RANGE[d.id]
        .filter((c) => picked.length === 0 || picked.includes(`${d.id}/${c.name}`))
        .map((c) => ({
          ...c,
          // Products with a page of their own, then every name in the category.
          pages: productsIn(d.id).filter(
            (p) => p.category === c.name && match(p.name, d.name, c.name, p.summary, p.options.join(" "), p.specs.map((s) => s.value).join(" ")),
          ),
          items: c.items.filter((i) => match(i.name, d.name, c.name)),
        }))
        .filter((c) => c.pages.length + c.items.length > 0),
    }))
    .filter((g) => g.categories.length > 0);
  const found = groups.reduce((n, g) => n + g.categories.reduce((m, c) => m + c.items.length, 0), 0);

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
                onClick={() => chooseDivision(d?.id ?? null)}
                className={`flex h-11 shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border px-5 text-sm font-medium transition-colors ${FOCUS_RING} ${
                  on ? "border-brand bg-brand text-white" : "border-slate-200 hover:border-slate-400"
                }`}
              >
                {d && <span aria-hidden="true" className="h-1 w-4 rounded-full" style={{ backgroundColor: on ? "#ffffff" : d.color }} />}
                {d?.name ?? "All"}
                <span className={on ? "text-white/80" : "text-slate-500"}>{(d ? [d] : DIVISIONS).reduce((n, x) => n + total(x.id), 0)}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-5 lg:shrink-0">
          <label className="flex h-11 min-w-0 flex-1 items-center gap-3 border-b border-slate-300 focus-within:border-brand lg:w-[220px]">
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
          <button
            type="button"
            aria-expanded={open}
            aria-controls="product-filters"
            onClick={() => setOpen(!open)}
            className={`flex h-11 shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-5 text-sm font-medium transition-colors ${FOCUS_RING} ${open ? "border-[#0a1230] bg-[#0a1230] text-white" : "border-slate-200 hover:border-slate-400"}`}
          >
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />}
            Filter
            {picked.length > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-xs text-white">{picked.length}</span>}
          </button>
        </div>
      </div>

      {/* Every category of every division, any number at once. */}
      {open && (
        <div id="product-filters" className="division-in mt-6 rounded-[10px] border border-slate-200 p-5 lg:p-7">
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
            {DIVISIONS.map((d) => (
              <div key={d.id} role="group" aria-labelledby={`${d.id}-filter`} className="min-w-0 border-t-[3px] pt-3" style={{ borderColor: d.color }}>
                <h2 id={`${d.id}-filter`} className="font-tertiary text-base font-semibold">
                  {d.name}
                </h2>
                <ul className="mt-2">
                  {RANGE[d.id].map((c) => {
                    const on = picked.includes(`${d.id}/${c.name}`);
                    return (
                      <li key={c.name}>
                        <label className="group flex min-h-10 cursor-pointer items-center gap-3 py-1.5 text-sm leading-snug">
                          <input type="checkbox" checked={on} onChange={() => toggle(d.id, c.name)} className="peer sr-only" />
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2 ${on ? "border-brand bg-brand text-white" : "border-slate-300 group-hover:border-slate-500"}`}
                          >
                            {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                          </span>
                          <span className="min-w-0 flex-1">{c.name}</span>
                          <span className="text-slate-500">{c.items.length}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <button type="button" disabled={picked.length === 0} onClick={() => setPicked([])} className={`min-h-11 cursor-pointer text-sm font-medium underline underline-offset-4 disabled:cursor-default disabled:text-slate-400 disabled:no-underline ${FOCUS_RING}`}>
              Clear filters
            </button>
            <button type="button" onClick={() => setOpen(false)} className={`h-11 cursor-pointer rounded-full bg-brand px-6 text-sm font-semibold text-white ${FOCUS_RING}`}>
              Show {found} {found === 1 ? "product" : "products"}
            </button>
          </div>
        </div>
      )}

      {/* The chosen division's categories, or whatever is ticked. */}
      {!open && (division || picked.length > 0) && (
        <div role="group" aria-label="Filter by category" className="division-in -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {DIVISIONS.flatMap((d) => RANGE[d.id].map(({ name }) => ({ d, name, on: picked.includes(`${d.id}/${name}`) })))
            .filter((c) => (division ? c.d.id === division : c.on))
            .map(({ d, name, on }) => (
              <button
                key={`${d.id}/${name}`}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(d.id, name)}
                className={`flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm transition-colors ${FOCUS_RING} ${on ? "bg-[#0a1230] text-white" : "bg-[#f2f2f3] hover:bg-slate-200"}`}
              >
                {name}
                {on && <X className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
            ))}
        </div>
      )}
      <p role="status" className="sr-only">
        {found} products shown
      </p>

      {groups.map(({ d, categories }) => (
        <section
          key={d.id}
          aria-labelledby={`${d.id}-products`}
          className="division-in mt-14 border-t-[5px] pt-6 lg:mt-20"
          style={{ ["--accent" as string]: d.color, borderColor: d.color }}
        >
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div className="min-w-0">
              <h2 id={`${d.id}-products`} className="font-display text-4xl uppercase leading-[0.98] lg:text-[clamp(32px,3cqw,50px)]">
                {d.name}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-500">{d.tagline}</p>
            </div>
            <Link
              href={`/divisions/${d.id}`}
              className={`group inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold ${FOCUS_RING}`}
              style={{ color: DIVISION_CONTENT[d.id].theme.text }}
            >
              Visit {d.name}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          {categories.map((c) => (
            <div key={c.name} className="mt-6 grid gap-5 border-t border-slate-200 pt-6 lg:grid-cols-[minmax(0,24%)_minmax(0,1fr)] lg:gap-8">
              <div>
                <h3 className="font-tertiary text-xl font-semibold leading-snug tracking-[-0.02em]">{c.name}</h3>
                <p className="mt-1.5 max-w-[34ch] text-sm leading-relaxed text-slate-500">{c.text}</p>
              </div>
              <div className="min-w-0">
                {c.pages.length > 0 && (
                  <ul className="mb-4 grid grid-cols-2 gap-1.5 lg:grid-cols-3">
                    {c.pages.map((p) => (
                      <li key={p.slug} className="min-w-0">
                        <Link
                          href={productPath(p)}
                          className={`group relative flex aspect-[4/3.2] flex-col justify-end overflow-hidden rounded-[4px] bg-[#f2f2f3] ${FOCUS_RING}`}
                        >
                          {/* The site's tilted square, a quarter turn on hover. */}
                          <span
                            aria-hidden="true"
                            className="absolute left-[26%] top-[14%] aspect-square w-[48%] -rotate-[14deg] rounded-[16%] opacity-0 transition-[rotate,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:rotate-[76deg] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                            style={{ backgroundColor: d.color }}
                          />
                          <ProductPicture
                            photo={p.photos[0]}
                            sizes="(max-width: 1023px) 45vw, 25vw"
                            cutout="inset-x-[11%] bottom-[25%] top-[11%]"
                            full="inset-x-0 top-0 bottom-[36px] sm:bottom-[50px]"
                            className="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                          />
                          <span className="relative truncate px-3 pb-3 text-xs font-medium sm:px-4 sm:pb-4 sm:text-sm">{p.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <CategoryItems division={d.id} items={c.items} />
              </div>
            </div>
          ))}
        </section>
      ))}

      {groups.length === 0 && (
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
