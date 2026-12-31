"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import { DIVISIONS, DIVISION_BY_ID } from "@/lib/divisions";
import { productPath, productsIn, type Product } from "@/lib/products";
import { RANGE } from "@/lib/range";
import ProductPicture from "@/components/product/ProductPicture";

interface Choice {
  name: string;
  href: string;
  on: boolean;
  note?: string;
  color?: string;
  product?: Product;
}

interface Step {
  label: string;
  value: string;
  choices: Choice[];
}

/** Division, category, product: the choices at each step, all leading to a product page. */
function stepsFor(product: Product): Step[] {
  const inDivision = productsIn(product.division);
  const inCategory = inDivision.filter((p) => p.category === product.category);
  const count = (n: number) => `${n} product${n === 1 ? "" : "s"}`;
  return [
    {
      label: "Division",
      value: DIVISION_BY_ID[product.division].name,
      choices: DIVISIONS.filter((d) => productsIn(d.id).length > 0).map((d) => ({
        name: d.name,
        note: count(productsIn(d.id).length),
        color: d.color,
        on: d.id === product.division,
        href: productPath(productsIn(d.id)[0]),
      })),
    },
    {
      label: "Category",
      value: product.category,
      choices: RANGE[product.division].flatMap((c) => {
        const products = inDivision.filter((p) => p.category === c.name);
        return products.length ? [{ name: c.name, note: count(products.length), on: c.name === product.category, href: productPath(products[0]) }] : [];
      }),
    },
    {
      label: "Product",
      value: product.name,
      choices: inCategory.map((p) => ({ name: p.name, on: p.slug === product.slug, href: productPath(p), product: p })),
    },
  ];
}

/**
 * Where the visitor is and how to go elsewhere, in one bar: Division, Category,
 * Product. Each step opens to switch; a step with nothing else to pick is text.
 */
export default function ProductPath({ product }: { product: Product }) {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open === null) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      ref.current?.querySelector<HTMLElement>("[aria-expanded=true]")?.focus();
      setOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav
      ref={ref}
      aria-label="Choose a product"
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
      className="relative z-30 grid grid-cols-[auto_minmax(0,1fr)] rounded-[20px] sm:grid-cols-2 bg-white/80 ring-1 ring-white lg:flex lg:w-fit lg:max-w-full"
    >
      {stepsFor(product).map((step, i) => {
        const single = step.choices.length < 2;
        const on = open === i;
        const text = (
          <span className="min-w-0 text-left">
            <span className="block text-[11px] leading-4 text-slate-600 sm:text-[13px] lg:text-xs">{step.label}</span>
            <span className="block text-[13px] font-medium leading-4 tracking-tight sm:truncate sm:text-[15px] sm:leading-5 sm:tracking-normal lg:text-sm lg:leading-[18px]">{step.value}</span>
          </span>
        );
        const box = "flex h-full min-h-[52px] w-full items-center justify-between gap-1.5 px-3 py-2 sm:h-[60px] sm:gap-5 sm:px-5 sm:py-0 lg:h-[calc(40px+12*var(--k))]";
        return (
          <div
            key={step.label}
            className={`min-w-0 lg:relative ${i === 1 ? "border-l border-slate-200" : ""} ${i === 2 ? "col-span-2 border-t border-slate-200 lg:border-l lg:border-t-0" : ""}`}
          >
            {single ? (
              <div className={box}>{text}</div>
            ) : (
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`step-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className={`${box} cursor-pointer rounded-[20px] transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand`}
              >
                {text}
                <ChevronDown className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform sm:h-4 sm:w-4 duration-300 ${on ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
            )}
            {/* Always in the page, so search engines can follow the links. */}
            {!single && (
              <ul
                id={`step-${i}`}
                hidden={!on}
                data-lenis-prevent
                className="absolute inset-x-0 top-full z-10 mt-2 max-h-[60svh] overflow-y-auto rounded-[20px] bg-white p-2 shadow-[0_24px_60px_rgba(20,30,60,0.18)] lg:right-auto lg:w-max lg:min-w-full lg:max-w-[380px]"
              >
                {step.choices.map((c) => (
                  <li key={c.name}>
                    <Link
                      href={c.href}
                      aria-current={c.on ? "true" : undefined}
                      onClick={() => setOpen(null)}
                      className={`flex min-h-12 items-center gap-3 rounded-[14px] px-3 py-2 text-sm transition-colors sm:text-[15px] hover:bg-[#f1f2f4] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand ${c.on ? "font-medium" : ""}`}
                    >
                      {c.color && <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: c.color }} />}
                      {c.product && (
                        <span className="relative block h-11 w-16 shrink-0">
                          <ProductPicture photo={c.product.photos[0]} alt="" sizes="128px" cutout="inset-0" full="inset-0 rounded-lg" />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">{c.name}</span>
                      {c.note && <span className="shrink-0 pl-3 text-xs font-normal sm:pl-4 sm:text-[13px] text-slate-500">{c.note}</span>}
                      <Check className={`h-4 w-4 shrink-0 ${c.on ? "" : "invisible"}`} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}
