"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DIVISION_BY_ID } from "@/lib/divisions";
import { PRODUCTS, findProduct, productPath, productTitle, productsIn, type Product } from "@/lib/products";
import { WHOLE, type View } from "@/components/product/ProductMachine";
import { EMPTY_BRIEF, type Brief } from "@/components/product/parts";
import ProductDesktop from "@/components/product/ProductDesktop";
import ProductPhone from "@/components/product/ProductPhone";

/** What both layouts work with: the product on stage and how it is being looked at. */
export interface StudioState {
  product: Product;
  siblings: Product[];
  index: number;
  view: View;
  detail: string | null;
  /** Which side the current product came from: 1 right, -1 left. */
  dir: number;
  /** How many times the product has changed. */
  turns: number;
  /** The last few products shown, newest first. */
  recent: Product[];
  brief: Brief;
  setView: (view: View) => void;
  setBrief: (brief: Brief) => void;
  /** Zoom to a named detail, or back out with null. */
  focusDetail: (label: string | null) => void;
  /** Change product. `replace` keeps swipes out of the back button's history. */
  show: (product: Product, replace?: boolean) => void;
  step: (by: number) => void;
}

/** 1 when `to` comes after `from`, -1 when before; the ends of a division join up. */
function direction(from: Product, to: Product) {
  const range = productsIn(from.division);
  const steps = range.indexOf(to) - range.indexOf(from);
  if (from.division === to.division && Math.abs(steps) === range.length - 1) return -Math.sign(steps);
  return Math.sign(PRODUCTS.indexOf(to) - PRODUCTS.indexOf(from)) || 1;
}

/**
 * Product page. It stays mounted while the visitor moves between products; the
 * address follows along, so every product still has its own link. Phones and
 * tablets get their own layout rather than a squeezed desktop one.
 */
export default function ProductStudio({ initial }: { initial: Product }) {
  const [, , division, slug] = usePathname().split("/");
  const product = findProduct(division, slug) ?? initial;
  const d = DIVISION_BY_ID[product.division];
  const siblings = productsIn(product.division);
  const index = siblings.indexOf(product);

  const [view, setView] = useState<View>(WHOLE);
  const [detail, setDetail] = useState<string | null>(null);
  const [brief, setBrief] = useState<Brief>(EMPTY_BRIEF);

  // A new product starts from the whole machine. The square behind it makes a
  // quarter turn, always clockwise, like the others on the site.
  const [shown, setShown] = useState({ product, turns: 0, dir: 1, recent: [] as Product[] });
  if (shown.product !== product) {
    setShown({
      product,
      turns: shown.turns + 1,
      dir: direction(shown.product, product),
      recent: [shown.product, ...shown.recent.filter((p) => p !== shown.product)].slice(0, 3),
    });
    setView(WHOLE);
    setDetail(null);
  }

  useEffect(() => {
    document.title = `${productTitle(product)} | Four Lines Industries`;
  }, [product]);

  const show = (p: Product, replace = false) => {
    if (p === product) return;
    if (replace) window.history.replaceState(null, "", productPath(p));
    else window.history.pushState(null, "", productPath(p));
  };

  const state: StudioState = {
    product,
    siblings,
    index,
    view,
    detail,
    dir: shown.dir,
    turns: shown.turns,
    recent: shown.recent,
    brief,
    setBrief,
    setView: (next) => {
      setDetail(null);
      setView(next);
    },
    focusDetail: (label) => {
      const found = product.details.find((x) => x.label === label);
      setDetail(found ? found.label : null);
      setView(found ? { scale: found.zoom, x: found.x, y: found.y } : WHOLE);
    },
    show,
    step: (by) => show(siblings[(index + by + siblings.length) % siblings.length]),
  };

  return (
    <section
      className="relative overflow-clip bg-[#eceef1] pb-5 pt-16 text-[#0b0f1a] lg:h-[clamp(570px,100svh,1160px)] lg:pb-[calc(10px+14*var(--k))] lg:pt-[calc(82px+14*var(--k))] xl:pt-[97px]"
      style={{
        ["--accent" as string]: d.color,
        ["--on-accent" as string]: d.light ? "#18220a" : "#ffffff",
        ["--tilt" as string]: `${90 * shown.turns - 14}deg`,
        ["--dir" as string]: shown.dir,
        // The desktop layout always fits one screen. Its sizes are written as
        // "smallest + growth * --k": 0px in a 570px high window, 1px from 900px up.
        ["--k" as string]: "clamp(0px, (100svh - 570px) / 330, 1px)",
      }}
    >
      {/* The page's one heading; each layout draws its own large copy of the name. */}
      <h1 className="sr-only">{product.name}</h1>
      {/* A breath of the division colour behind the machine. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px] opacity-[0.16] transition-[background-color] duration-700 [mask-image:radial-gradient(60%_46%_at_58%_38%,#000,transparent)]"
        style={{ backgroundColor: d.color }}
      />
      <ProductPhone {...state} />
      <ProductDesktop {...state} />
    </section>
  );
}
