"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, LayoutGrid, X } from "lucide-react";
import { DIVISIONS, DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";
import { DIVISION_CONTENT } from "@/lib/divisionContent";
import { productPath, productsIn, type Product } from "@/lib/products";
import { scrollToTarget } from "@/components/LenisProvider";
import PhoneTrack from "@/components/product/PhoneTrack";
import type { StudioState } from "@/components/product/ProductStudio";
import { BriefForm, CARD, DetailCrop, FOCUS, RangeRuler, ROUND, SpecRows, TwoTone } from "@/components/product/parts";

type Tab = "overview" | "closer" | "request";

/**
 * Phone and tablet product page. The machines sit side by side: swipe to change
 * product, with the neighbours faint at the edges. Below, one tab shows at a
 * time, and a floating bar keeps the full range and the quote within reach.
 */
export default function ProductPhone(state: StudioState) {
  const { product, siblings, index, detail, brief, setBrief, focusDetail, show } = state;
  const d = DIVISION_BY_ID[product.division];
  const { intro } = DIVISION_CONTENT[product.division];
  const [picked, setTab] = useState<Tab>("overview");
  const [sheet, setSheet] = useState(false);

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Overview" },
    ...(product.details.length ? [{ id: "closer" as const, label: "Look closer" }] : []),
    { id: "request", label: "Request" },
  ];
  const tab = tabs.some((t) => t.id === picked) ? picked : "overview";

  const openRequest = () => {
    setTab("request");
    scrollToTarget("#product-tabs");
  };

  return (
    <div className="relative lg:hidden">
      <div className="flex items-center justify-between px-5 pt-4">
        <Link href={`/divisions/${product.division}`} aria-label={`Back to ${d.name}`} className={ROUND}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={() => setSheet(true)}
          aria-haspopup="dialog"
          className={`flex h-11 cursor-pointer items-center gap-2.5 rounded-full bg-white px-5 text-sm ${FOCUS}`}
        >
          <span className="h-2 w-2 rounded-full bg-(--accent)" aria-hidden="true" />
          {d.name}
          <span className="text-slate-500">
            {index + 1}/{siblings.length}
          </span>
        </button>
      </div>

      <p aria-hidden="true" className="relative z-10 mt-5 px-5 font-tertiary text-[clamp(38px,11.4cqw,64px)] leading-[0.98] tracking-[-0.055em]">
        <span key={productPath(product)} className="swap-in block">
          <TwoTone name={product.name} stacked />
        </span>
      </p>

      {/* ── Stage ── */}
      <div className="relative mt-1">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[4%] aspect-square h-[88%] -translate-x-[42%] rounded-[16%] bg-gradient-to-br from-white to-white/10 transition-[rotate] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
          style={{ rotate: "var(--tilt)" }}
        />
        <PhoneTrack key={product.division} {...state} label={d.name} />
      </div>

      <div className="px-5">
        <RangeRuler index={index} count={siblings.length} />
      </div>

      {/* ── Tabs ── */}
      <div id="product-tabs" className="mt-6 px-5">
        <div role="tablist" aria-label="Product information" className="flex gap-1.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              aria-controls="product-panel"
              onClick={() => setTab(t.id)}
              className={`h-12 cursor-pointer whitespace-nowrap rounded-full px-[clamp(14px,4.6cqw,20px)] text-[15px] transition-colors ${FOCUS} ${
                tab === t.id ? "bg-(--accent) font-medium text-(--on-accent)" : "bg-white/80"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div key={`${tab}-${tab === "closer" ? product.slug : product.division}`} id="product-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="division-in mt-3">
          {tab === "overview" && (
            <>
              <div className={`${CARD} px-5 py-2`}>
                <SpecRows product={product} />
              </div>
              <ul className="mt-2.5 grid grid-cols-3 gap-2.5">
                {intro.highlights.map(({ icon: Icon, label }) => (
                  <li key={label} className={`${CARD} flex min-h-[112px] min-w-0 flex-col justify-between p-4 text-sm leading-tight`}>
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-relaxed text-slate-600">{intro.body}</p>
            </>
          )}

          {tab === "closer" && (
            <ul className="-mx-5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-5 [scroll-padding:0_20px] [scrollbar-width:none]">
              {product.details.map((x) => (
                <li key={x.label} className="w-[68cqw] max-w-[340px] shrink-0 snap-start">
                  <button
                    type="button"
                    aria-pressed={detail === x.label}
                    onClick={() => {
                      focusDetail(detail === x.label ? null : x.label);
                      scrollToTarget(0);
                    }}
                    className={`relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[24px] bg-[#dfe3e9] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand`}
                  >
                    <DetailCrop product={product} detail={x} />
                    <span className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-3 rounded-[16px] bg-white py-3 pl-4 pr-3 text-[15px] leading-snug">
                      {x.label}
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {tab === "request" && (
            <div className={`${CARD} p-5`}>
              <BriefForm product={product} brief={brief} onBrief={setBrief} />
            </div>
          )}
        </div>
      </div>

      {/* ── Floating bar: stays at the foot of the screen until the footer arrives ── */}
      <div className="pointer-events-none sticky bottom-4 z-20 mt-8 flex justify-center px-5">
        <div className="pointer-events-auto flex w-full max-w-[420px] gap-1.5 rounded-full bg-white/55 p-1.5 shadow-[0_16px_40px_rgba(20,30,60,0.18)] ring-1 ring-white/70 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setSheet(true)}
            aria-haspopup="dialog"
            className={`flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-white px-5 text-[15px] ${FOCUS}`}
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            Products
          </button>
          <button
            type="button"
            onClick={openRequest}
            className={`flex h-13 flex-1 cursor-pointer items-center justify-between rounded-full bg-[#0b0f1a] pl-5 pr-1.5 text-[15px] font-medium text-white ${FOCUS}`}
          >
            Get a quote
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0b0f1a]">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      {sheet && (
        <ProductSheet
          product={product}
          onClose={() => setSheet(false)}
          onPick={(p) => {
            show(p);
            scrollToTarget(0);
          }}
        />
      )}
    </div>
  );
}

/** Every product, by division, in a sheet from the foot of the screen. */
function ProductSheet({ product, onClose, onPick }: { product: Product; onClose: () => void; onPick: (p: Product) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [division, setDivision] = useState<DivisionId>(product.division);

  /** Slide away, then unmount. */
  const leave = () => {
    const dialog = ref.current;
    if (!dialog || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return onClose();
    dialog.classList.add("leaving");
    dialog
      .animate([{ translate: "0 0" }, { translate: "0 100%" }], { duration: 320, easing: "cubic-bezier(0.5, 0, 0.8, 0.4)", fill: "forwards" })
      .finished.then(onClose, onClose);
  };

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
    const { style } = document.documentElement;
    style.overflow = "hidden";
    return () => {
      style.overflow = "";
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-label="All products"
      onCancel={(e) => {
        e.preventDefault();
        leave();
      }}
      onClick={(e) => e.target === e.currentTarget && leave()}
      className="sheet-in fixed inset-x-0 bottom-0 top-auto m-0 h-[82svh] w-full max-w-none overflow-hidden rounded-t-[28px] bg-[#eceef1] text-[#0b0f1a] backdrop:bg-[#0b0f1a]/40 backdrop:transition-opacity backdrop:duration-300 [&.leaving]:backdrop:opacity-0 lg:hidden"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 pb-3 pt-5">
          <h2 className="text-2xl font-semibold tracking-[-0.04em]">Products</h2>
          <button type="button" onClick={leave} aria-label="Close" className={ROUND}>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="flex shrink-0 gap-1.5 overflow-x-auto px-5 pb-3 [scrollbar-width:none]">
          {DIVISIONS.map((x) => {
            const on = x.id === division;
            return (
              <button
                key={x.id}
                type="button"
                aria-pressed={on}
                onClick={() => setDivision(x.id)}
                className={`h-11 shrink-0 cursor-pointer rounded-full px-4 text-sm transition-colors ${on ? "font-medium" : "bg-white"} ${FOCUS}`}
                style={on ? { backgroundColor: x.color, color: x.light ? "#18220a" : "#ffffff" } : undefined}
              >
                {x.shortName}
              </button>
            );
          })}
        </div>
        <ul className="grid min-h-0 flex-1 auto-rows-max grid-cols-2 gap-2.5 overflow-y-auto overscroll-contain px-5 pb-8 sm:grid-cols-3">
          {productsIn(division).map((p) => {
            const on = p === product;
            return (
              <li key={p.slug} className="min-w-0">
                <button
                  type="button"
                  aria-current={on ? "true" : undefined}
                  onClick={() => {
                    onPick(p);
                    leave();
                  }}
                  className={`block w-full cursor-pointer rounded-[20px] bg-white p-3.5 text-left ring-inset focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${on ? "ring-2 ring-[#0b0f1a]" : ""}`}
                >
                  <span className="relative block h-[92px]">
                    <Image src={p.src} alt="" fill sizes="45vw" className="object-contain" />
                  </span>
                  <span className="mt-3 block truncate text-sm font-medium">{p.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </dialog>
  );
}
