"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Cylinder,
  Gauge,
  Images,
  LayoutGrid,
  Layers,
  ListChecks,
  PaintRoller,
  Shapes,
  Target,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { contactPath } from "@/lib/contact";
import { DIVISION_BY_ID } from "@/lib/divisions";
import { DIVISION_CONTENT } from "@/lib/divisionContent";
import { productPath, productsIn, type Product, type ProductPhoto, type SpecLabel } from "@/lib/products";
import ProductPath from "@/components/product/ProductPath";
import ProductPicture, { PhotoPlaceholder } from "@/components/product/ProductPicture";

const FOCUS = "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand";
const CARD = "rounded-[22px] bg-white/75 ring-1 ring-white shadow-[0_12px_32px_rgba(20,30,60,0.06)] backdrop-blur-xl p-5 lg:px-[calc(10px+8*var(--k))] lg:py-[calc(7px+8*var(--k))]";
const ROUND = `flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-white transition-colors hover:bg-[#0b0f1a] hover:text-white ${FOCUS}`;

const ICONS: Record<SpecLabel, LucideIcon> = {
  Type: Shapes,
  Application: Target,
  Build: Wrench,
  Materials: Layers,
  Capacity: Gauge,
  "Tank types": Cylinder,
  Standards: BadgeCheck,
  Finish: PaintRoller,
  Delivery: Truck,
};
const SPECIFICATION: SpecLabel[] = ["Type", "Application", "Build", "Capacity", "Tank types"];
const SUPPLY: SpecLabel[] = ["Standards", "Finish", "Delivery"];

const two = (n: number) => String(n).padStart(2, "0");
const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function Heading({ icon: Icon, children, note }: { icon: LucideIcon; children: ReactNode; note?: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-(--soft) text-(--ink) lg:h-[calc(20px+9*var(--k))] lg:w-[calc(20px+9*var(--k))]">
        <Icon className="h-4 w-4 lg:h-[calc(12px+4*var(--k))] lg:w-[calc(12px+4*var(--k))]" aria-hidden="true" />
      </span>
      <h2 className="min-w-0 flex-1 text-base font-semibold tracking-[-0.02em] lg:text-[calc(13px+3*var(--k))]">{children}</h2>
      {note && <span className="shrink-0 text-xs text-slate-600">{note}</span>}
    </div>
  );
}

/** One fact: a small label, its value and an icon. */
function Fact({ label, value, wide }: { label: SpecLabel; value: string; wide?: boolean }) {
  const Icon = ICONS[label];
  return (
    <div className={`flex min-w-0 gap-2.5 ${wide ? "col-span-2" : ""}`}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-(--ink) @max-[1180px]:lg:hidden" strokeWidth={1.75} aria-hidden="true" />
      <div className="min-w-0">
        <dt className="text-xs leading-4 text-slate-600 lg:leading-[calc(14px+2*var(--k))]">{label}</dt>
        <dd className="text-[15px] font-medium leading-snug lg:text-[calc(12px+2*var(--k))] lg:leading-[1.2]">{value}</dd>
      </div>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((x) => (
        <li key={x} className="rounded-full bg-white px-3 py-1.5 text-sm font-medium leading-tight ring-1 ring-slate-200/80 lg:px-[calc(8px+3*var(--k))] lg:py-[calc(2px+4*var(--k))] lg:text-[calc(11.5px+1.5*var(--k))]">
          {upper(x.trim())}
        </li>
      ))}
    </ul>
  );
}

/** One photo as large as the stage allows, never stretched far past its own pixels. */
function Slide({ photo, first }: { photo: ProductPhoto; first: boolean }) {
  const ratio = photo.width / photo.height;
  return (
    <div className="relative" style={{ aspectRatio: ratio, width: `min(100%, ${Math.round(photo.width * 1.3)}px, calc(100cqh * ${ratio.toFixed(3)}))` }}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 1023px) 100vw, 65vw"
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : undefined}
        draggable={false}
        className={photo.cutout ? "object-contain" : "rounded-[22px] object-cover"}
      />
      {photo.callouts && (
        <div className="hidden min-[1240px]:block">
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            {photo.callouts.map((c) => (
              <line key={c.title} x1={c.x} y1={c.y} x2={c.labelX} y2={c.labelY} stroke="#0b0f1a" strokeOpacity=".55" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          {photo.callouts.map((c) => (
            <div key={c.title}>
              <span aria-hidden="true" className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-white bg-(--accent) shadow-[0_2px_8px_rgba(20,30,60,0.4)]" style={{ left: `${c.x}%`, top: `${c.y}%` }} />
              <p
                className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[14px] bg-white/90 px-3 py-[calc(3px+3*var(--k))] text-xs leading-4 text-slate-600 shadow-[0_8px_24px_rgba(20,30,60,0.12)]"
                style={{ left: `${c.labelX}%`, top: `${c.labelY}%` }}
              >
                <b className="block font-semibold text-[#0b0f1a]">{c.title}</b>
                {c.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Product page as one full screen: the product large in the middle, small
 * cards of facts around it, the division's products along the foot. Every part
 * comes from the product's data and leaves its place to the others when that
 * data is missing. Desktop sizes are "smallest + growth * --k", from 570px to
 * 900px high; phones stack the same parts.
 */
export default function ProductScreen({ product }: { product: Product }) {
  const d = DIVISION_BY_ID[product.division];
  const { photos, options } = product;
  const siblings = productsIn(product.division);
  const index = siblings.findIndex((p) => p.slug === product.slug);
  const near = (by: number) => productPath(siblings[(index + by + siblings.length) % siblings.length]);
  const pick = (labels: SpecLabel[]) => labels.flatMap((l) => product.specs.filter((s) => s.label === l));
  const specification = pick(SPECIFICATION);
  const materials = pick(["Materials"])[0]?.value.split(",");
  const supply = pick(SUPPLY);
  // One more card, to the whole range, when the row has room for it.
  const extra = siblings.length < 4;

  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const showPhoto = (i: number) => {
    const el = track.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollTo({ left: ((i + photos.length) % photos.length) * el.clientWidth, behavior: still ? "instant" : "smooth" });
  };

  return (
    <section
      className="relative flex flex-col gap-5 px-5 pb-6 pt-[76px] font-tertiary text-[#0b0f1a] lg:h-[clamp(570px,100svh,1100px)] lg:gap-[calc(8px+8*var(--k))] lg:overflow-hidden lg:px-8 lg:pb-[calc(12px+12*var(--k))] lg:pt-[calc(74px+10*var(--k))]"
      style={{
        ["--accent" as string]: d.color,
        ["--on-accent" as string]: d.light ? "#18220a" : "#ffffff",
        ["--ink" as string]: d.light ? DIVISION_CONTENT[d.id].theme.text : d.color,
        ["--soft" as string]: `color-mix(in srgb, ${d.color} 12%, white)`,
        ["--k" as string]: "clamp(0px, (100svh - 570px) / 330, 1px)",
        ["--l" as string]: "clamp(250px, 21.5cqw, 360px)",
        ["--r" as string]: "clamp(290px, 24cqw, 400px)",
        background: `radial-gradient(60% 70% at 50% 42%, #fff, transparent 75%), radial-gradient(70% 80% at 0% 0%, color-mix(in srgb, ${d.color} 20%, white), transparent), radial-gradient(70% 90% at 100% 100%, color-mix(in srgb, ${d.color} 24%, white), transparent), color-mix(in srgb, ${d.color} 9%, #f3f5f8)`,
      }}
    >
      <ProductPath product={product} />

      <div className="relative flex min-h-0 flex-1 flex-col gap-5 lg:grid lg:grid-cols-[var(--l)_minmax(0,1fr)_var(--r)] lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-[calc(6px+6*var(--k))]">
        {/* ── Name ── */}
        <div className="relative z-10 min-w-0">
          <p className="flex flex-wrap gap-1.5 text-xs font-medium">
            <span className="rounded-full bg-(--accent) px-3 py-1 text-(--on-accent)">{d.name}</span>
            <span className="rounded-full bg-white/80 px-3 py-1">{product.category}</span>
          </p>
          <h1 className="mt-3 font-display text-[32px] font-normal uppercase leading-[1.04] tracking-[-0.01em] text-balance break-words lg:mt-[calc(4px+8*var(--k))] lg:text-[calc(20px+14*var(--k))] @max-[1180px]:lg:text-[calc(19px+9*var(--k))]">{product.name}</h1>
          <p className="mt-3 text-[15px] leading-normal text-slate-700 lg:mt-[calc(4px+8*var(--k))] lg:text-[calc(12px+2*var(--k))] lg:leading-[1.4]">{product.summary}</p>
        </div>

        {/* ── Stage: between the cards, clear of both ── */}
        <div className="relative lg:absolute lg:inset-y-0 lg:left-[calc(var(--l)+12px)] lg:right-[calc(var(--r)+20px)]">
          <ul
            ref={track}
            aria-label={`Photos of ${product.name}`}
            onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            className="flex h-[clamp(220px,60cqw,460px)] snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none] lg:h-full"
          >
            {photos.length === 0 && (
              <li className="relative h-full w-full shrink-0">
                <PhotoPlaceholder label />
              </li>
            )}
            {photos.map((p, i) => (
              <li key={p.src} className="h-full w-full shrink-0 snap-center pb-6 lg:pb-[calc(52px+16*var(--k))] lg:pt-[calc(26px+4*var(--k))]">
                <div className={`flex h-full items-center justify-center [container-type:size] ${p.cutout ? "" : "lg:mx-10"}`}>
                  <Slide photo={p} first={i === 0} />
                </div>
              </li>
            ))}
          </ul>
          {photos.length > 1 && (
            <div className="absolute bottom-0 right-5 hidden items-center gap-3 rounded-full bg-white/75 p-1 text-[13px] ring-1 ring-white lg:flex">
              <button type="button" aria-label="Previous photo" onClick={() => showPhoto(at - 1)} className={`${ROUND} h-8 w-8`}>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="tabular-nums">
                Photo {at + 1} of {photos.length}
              </span>
              <button type="button" aria-label="Next photo" onClick={() => showPhoto(at + 1)} className={`${ROUND} h-8 w-8`}>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* ── Photos and versions ── */}
        <div className="relative z-10 flex min-h-0 min-w-0 flex-col gap-3 lg:col-start-1 lg:row-start-2 lg:justify-end lg:gap-[calc(6px+6*var(--k))]">
          {options.length > 0 && (
            <div className={CARD}>
              <Heading icon={ListChecks}>Versions</Heading>
              <div className="mt-3 lg:mt-[calc(4px+8*var(--k))]">
                <Chips items={options} />
              </div>
            </div>
          )}
          {photos.length > 1 && (
            <div className={`${CARD} order-first lg:order-none`}>
              <Heading icon={Images} note={`${photos.length} photos`}>
                Gallery
              </Heading>
              <ul className="mt-3 grid auto-cols-fr grid-flow-col gap-1.5 lg:mt-[calc(4px+8*var(--k))]">
                {photos.map((p, i) => (
                  <li key={p.src} className="min-w-0">
                    <button
                      type="button"
                      aria-label={p.alt}
                      aria-pressed={i === at}
                      onClick={() => showPhoto(i)}
                      className={`relative block h-14 w-full cursor-pointer overflow-hidden rounded-[12px] bg-white lg:h-[calc(30px+26*var(--k))] ${FOCUS}`}
                    >
                      <Image src={p.src} alt="" fill sizes="128px" className={p.cutout ? "object-contain p-1" : "object-cover"} />
                      <span aria-hidden="true" className={`absolute inset-0 rounded-[inherit] ring-inset ring-(--ink) ${i === at ? "ring-2" : ""}`} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* ── Facts ── */}
        <div className="relative z-10 flex min-h-0 min-w-0 flex-col gap-3 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:gap-[calc(6px+6*var(--k))]">
          {specification.length > 0 && (
            <div className={`${CARD} lg:flex lg:flex-auto lg:flex-col`}>
              <Heading icon={Shapes}>Specification</Heading>
              <dl className="mt-4 grid flex-1 content-evenly grid-cols-2 gap-x-3 gap-y-4 lg:mt-[calc(3px+9*var(--k))] lg:gap-y-[calc(3px+9*var(--k))]">
                {specification.map((s, i) => (
                  <Fact key={s.label} {...s} wide={i === specification.length - 1 && i % 2 === 0} />
                ))}
              </dl>
            </div>
          )}
          {materials && (
            <div className={CARD}>
              <Heading icon={Layers}>Materials</Heading>
              <div className="mt-3 lg:mt-[calc(4px+8*var(--k))]">
                <Chips items={materials} />
              </div>
            </div>
          )}
          {supply.length > 0 && (
            <div className={`${CARD} lg:flex lg:flex-auto lg:flex-col`}>
              <Heading icon={BadgeCheck}>Supply</Heading>
              <dl className="mt-4 grid flex-1 content-evenly grid-cols-2 gap-x-3 gap-y-4 lg:mt-[calc(3px+9*var(--k))] lg:gap-y-[calc(3px+9*var(--k))]">
                {supply.map((s, i) => (
                  <Fact key={s.label} {...s} wide={i === supply.length - 1 && i % 2 === 0} />
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* ── The division's products ── */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold tracking-[-0.03em] lg:text-[calc(14px+6*var(--k))]">{d.name} products</h2>
          <p className="ml-auto text-[13px] tabular-nums text-slate-600">
            <b className="font-semibold text-[#0b0f1a]">{two(index + 1)}</b> / {two(siblings.length)}
          </p>
          {siblings.length > 1 && (
            <div className="flex gap-1.5">
              <Link href={near(-1)} aria-label="Previous product" className={`${ROUND} h-10 w-10 lg:h-[calc(26px+8*var(--k))] lg:w-[calc(26px+8*var(--k))]`}>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={near(1)} aria-label="Next product" className={`${ROUND} h-10 w-10 lg:h-[calc(26px+8*var(--k))] lg:w-[calc(26px+8*var(--k))]`}>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
        <ul className="-mx-5 mt-3 grid auto-cols-[78%] grid-flow-col gap-3 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:auto-cols-[44%] lg:mx-0 lg:mt-[calc(2px+4*var(--k))] lg:auto-cols-[minmax(220px,1fr)] lg:px-1">
          {siblings.map((p, i) => {
            const on = i === index;
            return (
              <li key={p.slug} className="min-w-0">
                <Link
                  href={productPath(p)}
                  aria-current={on ? "page" : undefined}
                  className={`group relative flex h-32 overflow-hidden rounded-[22px] p-4 transition-colors lg:h-[calc(66px+62*var(--k))] lg:p-[calc(8px+8*var(--k))] ${FOCUS} ${on ? "bg-white ring-2 ring-(--ink)" : "bg-white/60 ring-1 ring-white hover:bg-white"}`}
                >
                  <span className="relative z-10 flex w-[48%] min-w-0 flex-col">
                    <span className="flex items-center gap-2 text-xs text-slate-600">
                      {two(i + 1)}
                      {on && <span className="rounded-full bg-(--soft) px-2 font-medium text-(--ink)">Viewing</span>}
                    </span>
                    <span className="mt-1 text-base font-semibold leading-[1.15] tracking-[-0.02em] lg:mt-[calc(1px+4*var(--k))] lg:text-[calc(13px+4*var(--k))]">{p.name}</span>
                    <span className="mt-auto truncate text-xs text-slate-600 @max-[1180px]:lg:hidden [@media(max-height:760px)]:lg:hidden">{p.category}</span>
                  </span>
                  <span aria-hidden="true" className="absolute right-[5%] top-1/2 aspect-square h-[92%] -translate-y-1/2 rounded-full bg-(--soft)" />
                  <span className="absolute inset-y-[9%] right-[3%] w-[47%]">
                    <ProductPicture photo={p.photos[0]} alt="" sizes="(max-width: 1023px) 40vw, 200px" cutout="inset-0" full="inset-0 rounded-[14px]" className="transition-transform duration-500 ease-out group-hover:scale-105" />
                  </span>
                </Link>
              </li>
            );
          })}
          {extra && (
            <li className="min-w-0">
              <Link href="/products" className={`flex h-32 items-center justify-between gap-4 rounded-[22px] bg-white/60 p-5 text-base font-semibold ring-1 ring-white transition-colors hover:bg-white lg:h-[calc(66px+62*var(--k))] ${FOCUS}`}>
                <span className="flex items-center gap-3">
                  <LayoutGrid className="h-5 w-5 text-(--ink)" aria-hidden="true" />
                  All products
                </span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </li>
          )}
        </ul>
      </div>

      {/* Desktop: top right. Phones: stays at the foot of the screen. */}
      <Link
        href={contactPath({ division: product.division, product: product.slug })}
        className={`sticky bottom-4 z-20 flex h-14 items-center justify-between gap-6 rounded-full bg-(--accent) px-6 text-[15px] font-medium text-(--on-accent) shadow-[0_12px_30px_rgba(20,30,60,0.25)] transition-[filter] hover:brightness-125 lg:absolute lg:bottom-auto lg:right-8 lg:top-[calc(74px+10*var(--k))] lg:h-[calc(40px+12*var(--k))] lg:shadow-none ${FOCUS}`}
      >
        Request a quote
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </Link>
    </section>
  );
}
