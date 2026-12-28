"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  Container,
  Copy,
  FileText,
  Hammer,
  KeyRound,
  Mountain,
  Ruler,
  ThermometerSun,
  Timer,
  Weight,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { contactPath } from "@/lib/contact";
import { DIVISION_BY_ID } from "@/lib/divisions";
import { DIVISION_SPECS, type Product, type ProductDetail } from "@/lib/products";

export const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#eceef1] focus-visible:ring-brand";
export const CARD = "rounded-[24px] bg-white/75 ring-1 ring-white/70 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_10px_30px_rgba(20,30,60,0.05)]";
export const ROUND = `flex h-11 w-11 lg:h-[calc(34px+10*var(--k))] lg:w-[calc(34px+10*var(--k))] shrink-0 cursor-pointer items-center justify-center rounded-full bg-white transition-colors hover:bg-[#0b0f1a] hover:text-white ${FOCUS}`;

/** The same string for both layouts, so the main photo is only downloaded once. */
export const STAGE_SIZES = "(max-width: 1023px) 200vw, 1600px";

/** Product name in two weights: first word light, the rest semibold. */
export function TwoTone({ name, stacked = false }: { name: string; stacked?: boolean }) {
  const [first, ...rest] = name.split(" ");
  if (!rest.length) return <span className="font-semibold">{first}</span>;
  return (
    <>
      <span className={stacked ? "block font-light" : "font-light"}>{first}</span>{" "}
      <span className={stacked ? "block font-semibold" : "font-semibold"}>{rest.join(" ")}</span>
    </>
  );
}

const SPEC_ICONS: Record<string, LucideIcon> = {
  Build: Wrench,
  Terrain: Mountain,
  Dimensions: Ruler,
  Payload: Weight,
  Standards: BadgeCheck,
  Capacity: Container,
  "Fit-out": Hammer,
  Climate: ThermometerSun,
  Power: Zap,
  Supply: KeyRound,
  Terms: FileText,
  Deployment: Timer,
  Availability: CalendarCheck,
};

/** Spec rows: icon, label, dotted leader, value. */
export function SpecRows({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <dl className={className}>
      {DIVISION_SPECS[product.division].map((row) => {
        const Icon = SPEC_ICONS[row.label] ?? BadgeCheck;
        return (
          <div key={row.label} className="flex h-12 items-center gap-3 text-[15px] lg:h-[calc(22px+15*var(--k))] lg:text-[calc(13px+1*var(--k))]">
            <dt className="flex items-center gap-3 text-slate-500">
              <Icon className="h-[18px] w-[18px] text-[#0b0f1a]" strokeWidth={1.6} aria-hidden="true" />
              {row.label}
            </dt>
            <span aria-hidden="true" className="min-w-4 flex-1 translate-y-1 border-b border-dotted border-slate-300" />
            <dd className="font-medium">{row.value}</dd>
          </div>
        );
      })}
    </dl>
  );
}

/** The product's own photo, cropped to one detail. Fills its (positioned) parent. */
export function DetailCrop({ product, detail }: { product: Product; detail: ProductDetail }) {
  return (
    <span
      className="absolute left-1/2 top-1/2 block"
      style={{
        width: `${detail.zoom * 190}%`,
        aspectRatio: `${product.width}/${product.height}`,
        transform: `translate(${-detail.x * 100}%, ${-detail.y * 100}%)`,
      }}
    >
      <Image src={product.src} alt="" fill sizes="900px" className="object-contain" />
    </span>
  );
}

/** A fine tick ruler showing which product of the range is on stage. */
export function RangeRuler({ index, count }: { index: number; count: number }) {
  const per = Math.max(3, Math.round(56 / count));
  return (
    <div aria-hidden="true" className="flex h-5 items-center justify-between">
      {Array.from({ length: count * per }, (_, i) => {
        const on = Math.floor(i / per) === index;
        return (
          <span
            key={i}
            className={`w-px shrink-0 rounded-full transition-[height,background-color] duration-500 ${on ? "h-5 bg-(--accent)" : "h-2 bg-[#0b0f1a]/25"}`}
          />
        );
      })}
    </div>
  );
}

const BRIEF = [
  { key: "Need", options: ["Buy", "Hire", "Not sure"] },
  { key: "Quantity", options: ["1", "2 to 5", "6 or more"] },
  { key: "Timing", options: ["Urgent", "This quarter", "Planning"] },
];

export type Brief = Record<string, string>;
export const EMPTY_BRIEF: Brief = { Need: "Buy", Quantity: "1", Timing: "Planning" };

/** What the visitor needs, as three quick choices they can copy and send. */
export function BriefForm({ product, brief, onBrief }: { product: Product; brief: Brief; onBrief: (brief: Brief) => void }) {
  const text = [
    `Product: ${product.name} (${DIVISION_BY_ID[product.division].name})`,
    ...BRIEF.map(({ key }) => `${key}: ${brief[key]}`),
  ].join("\n");
  // Goes back to "Copy request" by itself when any answer or the product changes.
  const [copiedText, setCopiedText] = useState("");
  const copied = copiedText === text;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
    } catch {
      setCopiedText("");
    }
  };

  return (
    <>
      <div className="space-y-4 lg:space-y-[calc(4px+5*var(--k))]">
        {BRIEF.map(({ key, options }) => (
          <fieldset key={key} className="lg:flex lg:items-center">
            <legend className="mb-2 text-sm text-slate-500 lg:float-left lg:mb-0 lg:w-[clamp(56px,5.6cqw,80px)] lg:text-[calc(13px+1*var(--k))]">{key}</legend>
            <div className="grid flex-1 grid-cols-3 gap-1 rounded-full bg-[#e9ebef] p-1 lg:p-[calc(1px+1*var(--k))]">
              {options.map((o) => {
                const on = brief[key] === o;
                return (
                  <button
                    key={o}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onBrief({ ...brief, [key]: o })}
                    className={`h-11 min-w-0 cursor-pointer truncate rounded-full px-2 text-sm transition-colors lg:h-[calc(23px+9*var(--k))] lg:px-0 lg:text-[calc(12px+2*var(--k))] ${FOCUS} ${on ? "bg-[#0b0f1a] text-white" : "hover:bg-white/80"}`}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:gap-[calc(6px+6*var(--k))] lg:mt-auto lg:pt-[calc(8px+10*var(--k))]">
        <Link
          href={contactPath({
            division: product.division,
            product: product.slug,
            need: brief.Need,
            quantity: brief.Quantity,
            timing: brief.Timing,
          })}
          className={`flex h-13 items-center justify-between whitespace-nowrap rounded-full bg-(--accent) pl-6 pr-1.5 text-[15px] font-medium text-(--on-accent) transition-[filter] hover:brightness-110 sm:order-2 lg:h-[calc(32px+12*var(--k))] lg:pl-[calc(14px+10*var(--k))] lg:pr-[calc(4px+2*var(--k))] lg:text-[calc(13px+1*var(--k))] ${FOCUS}`}
        >
          Contact the team
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0b0f1a] lg:h-[calc(24px+10*var(--k))] lg:w-[calc(24px+10*var(--k))] @max-[900px]:lg:hidden">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
        <button
          type="button"
          onClick={copy}
          className={`flex h-13 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-5 text-[15px] font-medium ring-1 ring-slate-200 transition-colors hover:bg-slate-50 lg:h-[calc(32px+12*var(--k))] lg:whitespace-nowrap lg:px-2 lg:text-[calc(13px+1*var(--k))] ${FOCUS}`}
        >
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy request"}</span>
        </button>
      </div>
    </>
  );
}
