"use client";

import { Minus, Plus } from "lucide-react";
import { PRODUCTS, productPath, type Product } from "@/lib/products";
import ProductMachine, { WHOLE, usePan, type View } from "@/components/product/ProductMachine";
import { STAGE_SIZES } from "@/components/product/parts";

const MIN = 1;
const MAX = 3;

const ROUND =
  "flex h-[calc(32px+8*var(--k))] w-[calc(32px+8*var(--k))] cursor-pointer items-center justify-center rounded-full bg-white transition-colors hover:bg-[#0b0f1a] hover:text-white disabled:cursor-default disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-inherit focus:outline-none focus-visible:ring-2 focus-visible:ring-brand";

/**
 * Desktop stage: the machine, large, with zoom, drag-to-look-around and detail
 * markers. On a change the old machine drives off one side while the new one
 * comes in from the other. The machines either side wait off stage, already
 * loaded, and every move can be interrupted by the next.
 */
export default function ProductStage({
  product,
  siblings,
  recent,
  dir,
  view,
  detail,
  onView,
  onDetail,
}: {
  product: Product;
  siblings: Product[];
  /** Products shown just before this one, still leaving the stage. */
  recent: Product[];
  /** Which side the new machine comes from: 1 right, -1 left. */
  dir: number;
  view: View;
  detail: string | null;
  onView: (view: View) => void;
  onDetail: (label: string | null) => void;
}) {
  const { boxRef, dragging, zoomed, handlers } = usePan(view, onView);

  const zoomTo = (scale: number) => {
    const s = Math.min(MAX, Math.max(MIN, scale));
    onView(s === MIN ? WHOLE : { ...view, scale: s });
  };

  const order = PRODUCTS.indexOf(product);
  const i = siblings.indexOf(product);
  const next = siblings[(i + 1) % siblings.length];
  const prev = siblings[(i - 1 + siblings.length) % siblings.length];
  const sideOf = (p: Product) => (p === product ? 0 : p === next ? 1 : p === prev ? -1 : Math.sign(PRODUCTS.indexOf(p) - order));
  // Always in catalogue order, so a machine on the move is never re-inserted.
  const layers = PRODUCTS.filter((p) => p === product || p === next || p === prev || recent.includes(p));

  return (
    <div
      className={`relative h-full overflow-hidden rounded-[22px] ${
        zoomed ? (dragging ? "cursor-grabbing touch-none" : "cursor-grab touch-none") : ""
      }`}
      {...handlers}
    >
      {/* Runs on under the details panel, like the trucks in the reference designs. */}
      {layers.map((p) => {
        const side = sideOf(p);
        const on = side === 0;
        return (
          <div
            key={productPath(p)}
            aria-hidden={!on}
            className={`stage-machine absolute bottom-[calc(8px+16*var(--k))] left-16 right-[calc(270px+50*var(--k))] top-[calc(40px+32*var(--k))] @max-[900px]:right-[170px] flex items-end justify-center [container-type:size] ${on ? "" : "pointer-events-none"}`}
            style={{
              ["--from" as string]: `${dir * 60}%`,
              translate: `${side * 60}% 0`,
              opacity: on ? 1 : 0,
            }}
          >
            <ProductMachine
              product={p}
              view={on ? view : undefined}
              detail={on ? detail : null}
              onDetail={on ? onDetail : undefined}
              boxRef={on ? boxRef : undefined}
              dragging={on && dragging}
              eager
              sizes={STAGE_SIZES}
            />
          </div>
        );
      })}

      <div className="absolute bottom-0 left-0 z-10 flex flex-col items-center gap-2">
        <input
          type="range"
          aria-label="Zoom"
          min={MIN}
          max={MAX}
          step={0.05}
          value={view.scale}
          onChange={(e) => zoomTo(Number(e.target.value))}
          className="zoom-slider h-[calc(56px+40*var(--k))] w-10"
        />
        <div className="flex flex-col-reverse gap-1 rounded-full bg-white/60 p-1">
          <button type="button" aria-label="Zoom out" disabled={view.scale <= MIN} onClick={() => zoomTo(view.scale - 0.5)} className={ROUND}>
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Zoom in" disabled={view.scale >= MAX} onClick={() => zoomTo(view.scale + 0.5)} className={ROUND}>
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      {zoomed && (
        <button
          type="button"
          onClick={() => onDetail(null)}
          className="absolute bottom-0 left-16 z-10 h-[calc(34px+6*var(--k))] cursor-pointer rounded-full bg-white px-5 text-sm transition-colors hover:bg-[#0b0f1a] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          Reset view
        </button>
      )}
    </div>
  );
}
