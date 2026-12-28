"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { DIVISIONS, DIVISION_BY_ID } from "@/lib/divisions";
import { DIVISION_CONTENT } from "@/lib/divisionContent";
import { productPath, productsIn } from "@/lib/products";
import ProductStage from "@/components/product/ProductStage";
import type { StudioState } from "@/components/product/ProductStudio";
import { BriefForm, CARD, DetailCrop, FOCUS, RangeRuler, ROUND, SpecRows, TwoTone } from "@/components/product/parts";

/**
 * Desktop product page: product rail, large stage with a glass details panel, and
 * two cards below, all on one screen. See --k in ProductStudio for the sizes.
 */
export default function ProductDesktop({
  product,
  siblings,
  index,
  view,
  detail,
  dir,
  recent,
  brief,
  setView,
  setBrief,
  focusDetail,
  show,
  step,
}: StudioState) {
  const d = DIVISION_BY_ID[product.division];
  const { intro } = DIVISION_CONTENT[product.division];
  const railRef = useRef<HTMLUListElement>(null);
  const railOf = useRef(product.division);

  // Keep the chosen card visible in the rail without moving the page.
  useEffect(() => {
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>("[aria-current]");
    if (!rail || !card) return;
    // A new division starts with its own list already in place.
    const behavior = railOf.current === product.division ? "smooth" : "instant";
    railOf.current = product.division;
    const r = rail.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    rail.scrollTo({ top: rail.scrollTop + c.top - r.top - (r.height - c.height) / 2, behavior });
  }, [product]);

  return (
    <div className="relative hidden h-full flex-col px-8 lg:flex xl:px-10">
      <div className="flex items-center justify-between gap-6 pt-[calc(0px+16*var(--k))]">
        <div className="flex min-w-0 items-center gap-4">
          <Link href={`/divisions/${product.division}`} aria-label={`Back to ${d.name}`} className={ROUND}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
          <p aria-hidden="true" className="min-w-0 truncate pb-[calc(1px+3*var(--k))] font-tertiary text-[clamp(26px,3.1cqw,calc(30px+16*var(--k)))] leading-tight tracking-[-0.05em]">
            <span key={productPath(product)} className="swap-in inline-block">
              <TwoTone name={product.name} />
            </span>
          </p>
        </div>
        <nav aria-label="Divisions" className="flex shrink-0 gap-1 rounded-full bg-white/60 p-[calc(2px+2*var(--k))]">
          {DIVISIONS.map((x) => {
            const on = x.id === product.division;
            return (
              <button
                key={x.id}
                type="button"
                aria-pressed={on}
                onClick={() => !on && show(productsIn(x.id)[0])}
                className={`flex h-[calc(32px+8*var(--k))] shrink-0 cursor-pointer items-center gap-2.5 rounded-full px-4 text-[calc(13px+1*var(--k))] transition-colors xl:px-5 ${FOCUS} ${
                  on ? "bg-[#0b0f1a] text-white" : "hover:bg-white"
                }`}
              >
                <span className="h-2 w-2 rounded-full ring-1 ring-white/40" style={{ backgroundColor: x.color }} aria-hidden="true" />
                {x.shortName}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-[calc(8px+10*var(--k))] grid min-h-0 flex-1 grid-cols-[min(calc(170px+46*var(--k)),16cqw)_minmax(0,1fr)] gap-[calc(10px+8*var(--k))]">
        {/* ── Product rail ── */}
        <div className="relative min-w-0">
          <ul
            key={product.division}
            ref={railRef}
            onScroll={(e) => {
              // Cards fade at an edge only while there are more beyond it.
              const el = e.currentTarget;
              el.style.setProperty("--above", `${Math.min(14, el.scrollTop)}px`);
              el.style.setProperty("--below", `${Math.max(0, Math.min(14, el.scrollHeight - el.clientHeight - el.scrollTop))}px`);
            }}
            data-lenis-prevent
            aria-label={`${d.name} products`}
            className="swap-in absolute inset-0 flex flex-col gap-[calc(8px+4*var(--k))] overflow-auto [mask-image:linear-gradient(transparent,#000_var(--above,0px),#000_calc(100%-var(--below,14px)),transparent)] [scrollbar-width:none]"
          >
            {siblings.map((p) => {
              const on = p === product;
              return (
                <li key={p.slug} className="shrink-0">
                  <button
                    type="button"
                    aria-current={on ? "true" : undefined}
                    onClick={() => show(p)}
                    className={`group relative block w-full cursor-pointer overflow-hidden rounded-[20px] p-[calc(10px+6*var(--k))] text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand ${
                      on ? "bg-white shadow-[0_10px_30px_rgba(20,30,60,0.08)]" : "bg-white/50 hover:bg-white/90"
                    }`}
                  >
                    <span className="block truncate text-[calc(13px+1*var(--k))] font-medium">{p.name}</span>
                    <span className={`relative mt-[calc(5px+7*var(--k))] block h-[calc(48px+26*var(--k))] transition duration-500 group-hover:scale-105 ${on ? "" : "opacity-75 group-hover:opacity-100"}`}>
                      <Image src={p.src} alt="" fill loading={on ? "eager" : "lazy"} sizes="190px" className="object-contain" />
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[3px] origin-left bg-(--accent) transition-transform duration-500 ${on ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex min-h-0 min-w-0 flex-col">
          {/* ── Stage ── */}
          <div className="relative min-h-0 flex-1">
            <span
              aria-hidden="true"
              className="absolute left-[30%] top-[10%] aspect-square h-[80%] rounded-[16%] bg-gradient-to-br from-white/80 to-white/20 transition-[rotate] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
              style={{ rotate: "var(--tilt)" }}
            />
            <ul key={product.division} className={`swap-in absolute left-0 top-0 z-10 flex gap-[calc(22px+14*var(--k))] transition-opacity duration-500 ${view.scale > 1 ? "opacity-0" : ""}`}>
              {intro.highlights.map(({ icon: Icon, label }, i) => (
                <li key={label} className={`flex items-center gap-[calc(8px+4*var(--k))] text-[calc(13px+2*var(--k))] ${i === 2 ? "@max-[1240px]:hidden" : ""}`}>
                  <span className="flex h-[calc(32px+12*var(--k))] w-[calc(32px+12*var(--k))] items-center justify-center rounded-full bg-white">
                    <Icon className="h-[calc(15px+3*var(--k))] w-[calc(15px+3*var(--k))]" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <ProductStage product={product} siblings={siblings} recent={recent} dir={dir} view={view} detail={detail} onView={setView} onDetail={focusDetail} />

            {/* ── Details panel: frosted, over the end of the machine ── */}
            <aside
              aria-label="Product details"
              className="absolute right-0 top-0 z-10 w-[calc(250px+50*var(--k))] rounded-[24px] bg-white/45 p-[calc(8px+4*var(--k))] shadow-[0_20px_50px_rgba(20,30,60,0.1)] ring-1 ring-white/70 backdrop-blur-xl"
            >
              <div className="relative h-[calc(40px+46*var(--k))] overflow-hidden rounded-[16px] bg-(--accent)">
                <span
                  aria-hidden="true"
                  className="absolute left-[38%] top-[10%] aspect-square w-[80%] rounded-[16%] bg-white/15 transition-[rotate] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
                  style={{ rotate: "var(--tilt)" }}
                />
                <span className="absolute left-4 top-[calc(6px+8*var(--k))] text-xs text-(--on-accent)">{d.name}</span>
                <span className="absolute bottom-[calc(6px+8*var(--k))] left-4 text-[calc(18px+6*var(--k))] font-medium leading-none tracking-[-0.04em] text-(--on-accent)">
                  {index + 1}
                  <span className="text-sm opacity-70"> / {siblings.length}</span>
                </span>
                <span key={productPath(product)} className="swap-in absolute bottom-[calc(4px+4*var(--k))] right-3 top-[calc(4px+8*var(--k))] block w-[56%]">
                  <Image src={product.src} alt="" fill loading="eager" sizes="190px" className="object-contain object-right-bottom" />
                </span>
              </div>
              <SpecRows key={product.division} product={product} className="mt-[calc(6px+4*var(--k))] rounded-[16px] bg-white px-[calc(12px+4*var(--k))] py-[calc(2px+2*var(--k))]" />
              <a
                href="#quote"
                className={`mt-[calc(6px+4*var(--k))] flex h-[calc(32px+14*var(--k))] items-center justify-between rounded-full bg-[#0b0f1a] pl-5 pr-[calc(4px+2*var(--k))] text-[calc(13px+1*var(--k))] font-medium text-white transition-colors hover:bg-brand ${FOCUS}`}
              >
                Request a quote
                <span className="flex h-[calc(24px+10*var(--k))] w-[calc(24px+10*var(--k))] items-center justify-center rounded-full bg-white text-[#0b0f1a]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </aside>

            <div className="absolute bottom-0 right-0 z-10 flex w-[calc(250px+50*var(--k))] items-center gap-3">
              <button type="button" aria-label="Previous product" onClick={() => step(-1)} className={ROUND}>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="min-w-0 flex-1">
                <RangeRuler index={index} count={siblings.length} />
              </div>
              <button type="button" aria-label="Next product" onClick={() => step(1)} className={ROUND}>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* ── Lower cards ── */}
          <div className="mt-[calc(10px+8*var(--k))] grid h-[calc(168px+104*var(--k))] shrink-0 grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-[calc(10px+8*var(--k))] @max-[1200px]:grid-cols-2 @max-[900px]:grid-cols-[minmax(0,3fr)_minmax(0,4fr)]">
            <div className={`${CARD} min-w-0 p-[calc(10px+12*var(--k))]`}>
              <div key={product.details.length ? productPath(product) : product.division} className="swap-in flex h-full flex-col">
              {product.details.length > 0 ? (
                <>
                  <h2 className="text-[calc(14px+4*var(--k))] font-medium leading-[calc(20px+6*var(--k))] tracking-[-0.03em]">Look closer</h2>
                  <ul className="mt-[calc(5px+9*var(--k))] grid min-h-0 flex-1 auto-cols-fr grid-flow-col gap-[calc(6px+6*var(--k))]">
                    {product.details.map((x) => {
                      const on = detail === x.label;
                      return (
                        <li key={x.label} className="min-w-0">
                          <button
                            type="button"
                            aria-pressed={on}
                            onClick={() => focusDetail(on ? null : x.label)}
                            className={`group relative block h-full w-full cursor-pointer overflow-hidden rounded-[18px] bg-[#dfe3e9] text-left ring-2 ring-inset transition-shadow ${FOCUS} ${on ? "ring-(--accent)" : "ring-transparent"}`}
                          >
                            <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                              <DetailCrop product={product} detail={x} />
                            </span>
                            <span className="absolute bottom-[calc(6px+2*var(--k))] left-[calc(6px+2*var(--k))] max-w-[calc(100%-12px)] rounded-[10px] bg-white px-[calc(8px+2*var(--k))] py-[calc(4px+2*var(--k))] text-[calc(12px+1*var(--k))] leading-tight @max-[900px]:sr-only">{x.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : (
                <>
                  <h2 className="text-[calc(14px+4*var(--k))] font-medium leading-[calc(20px+6*var(--k))] tracking-[-0.03em]">About {d.name}</h2>
                  <p className="mt-[calc(4px+8*var(--k))] max-w-[60ch] text-[calc(13px+4*var(--k))] leading-normal text-slate-600">{intro.body}</p>
                </>
              )}
              </div>
            </div>

            <div id="quote" className={`${CARD} flex min-w-0 scroll-mt-28 flex-col p-[calc(10px+12*var(--k))]`}>
              <h2 className="mb-[calc(5px+9*var(--k))] text-[calc(14px+4*var(--k))] leading-[calc(20px+6*var(--k))] font-medium tracking-[-0.03em]">Your request</h2>
              <BriefForm product={product} brief={brief} onBrief={setBrief} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
