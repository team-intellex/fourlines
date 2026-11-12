"use client";

import Image from "next/image";
import type { Division } from "@/lib/divisions";

const BLUE = "#1d4ed8";

/**
 * Intro + product lines for a division that doesn't have its own designed
 * sections yet (everything except Mobility). Built entirely from the shared
 * division data, so a division gets a full page by adding sections later.
 */
export default function DivisionIntro({ division }: { division: Division }) {
  const accent = division.light ? "#5f6f0a" : division.color;
  return (
    <section
      id="overview"
      aria-labelledby={`${division.id}-intro-title`}
      className="bg-white text-slate-900"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-8 py-20 sm:py-24 lg:py-28">
        <div className="grid lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] gap-12 items-center">
          <div className="min-w-0">
            <p
              className="font-secondary text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: BLUE }}
            >
              {division.name} Division
            </p>
            <h2
              id={`${division.id}-intro-title`}
              className="mt-4 font-tertiary font-light text-[2.6rem] leading-[1.04] sm:text-6xl tracking-[-0.035em] break-words"
            >
              {division.tagline}
            </h2>
            <p className="mt-8 max-w-md font-tertiary text-[15px] sm:text-base leading-relaxed text-slate-600">
              {division.description}
            </p>
          </div>
          <div className="relative min-w-0 aspect-[4/3]">
            <Image
              src={division.image}
              alt={division.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain drop-shadow-[0_24px_30px_rgba(15,23,42,0.18)]"
            />
          </div>
        </div>

        <div id="products" className="mt-16 border-t border-slate-200 pt-12">
          <h3 className="font-tertiary font-light text-3xl sm:text-4xl tracking-[-0.03em]">
            What we build
          </h3>
          <ul className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-1.5">
            {division.products.map((p) => (
              <li
                key={p}
                className="min-w-0 flex items-center gap-3 bg-slate-100 px-4 py-5 font-tertiary text-sm text-slate-700"
              >
                <span
                  className="w-1 h-5 rounded-full shrink-0"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
