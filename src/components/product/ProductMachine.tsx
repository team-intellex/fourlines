"use client";

import { useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { Product } from "@/lib/products";

/** Zoom level, and the point of the photo (as fractions) held at the centre. */
export interface View {
  scale: number;
  x: number;
  y: number;
}

export const WHOLE: View = { scale: 1, x: 0.5, y: 0.5 };

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Drag to look around while zoomed in. Spread `handlers` on the frame around the machine. */
export function usePan(view: View, onView: (view: View) => void) {
  const boxRef = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number; from: View } | null>(null);
  const [dragging, setDragging] = useState(false);
  const zoomed = view.scale > 1;
  const end = () => {
    start.current = null;
    setDragging(false);
  };
  return {
    boxRef,
    dragging,
    zoomed,
    handlers: {
      onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
        if (!zoomed || (e.target as HTMLElement).closest("button, input")) return;
        start.current = { x: e.clientX, y: e.clientY, from: view };
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
      },
      onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
        const s = start.current;
        const box = boxRef.current;
        if (!s || !box) return;
        onView({
          scale: s.from.scale,
          x: clamp(s.from.x - (e.clientX - s.x) / (box.offsetWidth * s.from.scale), 0, 1),
          y: clamp(s.from.y - (e.clientY - s.y) / (box.offsetHeight * s.from.scale), 0, 1),
        });
      },
      onPointerUp: end,
      onPointerCancel: end,
    },
  };
}

/**
 * The machine itself, with its shadow and detail markers. Its parent must be a
 * size container ([container-type:size]); the machine fills it without
 * stretching small photos past 1.7× their pixels.
 */
export default function ProductMachine({
  product,
  view = WHOLE,
  detail = null,
  onDetail,
  boxRef,
  dragging = false,
  eager = false,
  sizes,
}: {
  product: Product;
  view?: View;
  detail?: string | null;
  /** Leave out while the machine is not the one on stage: its markers fade away. */
  onDetail?: (label: string | null) => void;
  boxRef?: RefObject<HTMLDivElement | null>;
  dragging?: boolean;
  eager?: boolean;
  sizes: string;
}) {
  const [sharp, setSharp] = useState(false);
  const ratio = product.width / product.height;
  return (
    <div
      ref={boxRef}
      className="relative max-h-full shrink-0"
      style={{
        aspectRatio: ratio,
        width: `min(100%, ${Math.round(product.width * 1.7)}px, calc(100cqh * ${ratio.toFixed(3)}))`,
        transform: `translate(${(0.5 - view.x) * 100 * view.scale}%, ${(0.5 - view.y) * 100 * view.scale}%) scale(${view.scale})`,
        transition: dragging ? "none" : "transform 900ms cubic-bezier(0.2, 0.7, 0.2, 1)",
      }}
    >
      <span aria-hidden="true" className="absolute bottom-[-2%] left-[6%] h-[9%] w-[88%] rounded-[50%] bg-[#1a2238]/35 blur-xl" />
      {/* The small photo from the product list stands in until the large one is here. */}
      {eager && !sharp && (
        <Image src={product.src} alt="" fill loading="eager" draggable={false} sizes="190px" className="select-none object-contain" />
      )}
      <Image
        src={product.src}
        alt={product.name}
        onLoad={() => setSharp(true)}
        fill
        loading={eager ? "eager" : "lazy"}
        draggable={false}
        sizes={sizes}
        className="select-none object-contain"
      />
      {product.details.map((x) => {
          const on = detail === x.label;
          return (
            <button
              key={x.label}
              type="button"
              aria-label={x.label}
              aria-pressed={on}
              tabIndex={onDetail ? undefined : -1}
              onClick={() => onDetail?.(on ? null : x.label)}
              className={`group absolute flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 shadow-[0_4px_14px_rgba(10,18,48,0.25)] transition-[color,background-color,opacity] duration-300 after:absolute after:-inset-1.5 hover:bg-(--accent) hover:text-(--on-accent) aria-pressed:bg-(--accent) aria-pressed:text-(--on-accent) focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${onDetail ? "" : "pointer-events-none opacity-0"}`}
              style={{
                left: `${x.x * 100}%`,
                top: `${x.y * 100}%`,
                transform: `translate(-50%, -50%) scale(${1 / view.scale})`,
              }}
            >
              <Plus className={`h-4 w-4 transition-transform duration-300 ${on ? "rotate-45" : ""}`} aria-hidden="true" />
              {/* Phones name the open detail above the machine instead. */}
              <span
                className={`pointer-events-none absolute left-full top-1/2 ml-2 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0b0f1a] shadow-[0_4px_14px_rgba(10,18,48,0.15)] transition-opacity duration-300 group-hover:opacity-100 lg:block ${on ? "opacity-100" : "opacity-0"}`}
              >
                {x.label}
              </span>
            </button>
          );
        })}
    </div>
  );
}
