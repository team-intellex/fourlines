"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const BLUE = "#1d4ed8";

type Category = "Trailers" | "Tankers & Bulk" | "Special Vehicles";

interface Solution {
  name: string;
  image: string;
  category: Category;
}

/**
 * Product cut-outs (transparent PNGs in /images/mobility/cutouts/), made from
 * the company profile deck photos (Mobility Division, pages 8–10) with the
 * macOS Vision foreground mask. The original photos sit in /images/mobility/.
 */
const SOLUTIONS: Solution[] = [
  { name: "Helipad Trailer", image: "helipad-trailer", category: "Trailers" },
  { name: "Low Bed Trailer", image: "low-bed-trailer", category: "Trailers" },
  { name: "Cement Bulker", image: "cement-bulker", category: "Tankers & Bulk" },
  { name: "Tippers", image: "tippers", category: "Special Vehicles" },
  { name: "A-Frame Trailer", image: "a-frame-trailer", category: "Trailers" },
  { name: "Frac Tank", image: "frac-tank", category: "Tankers & Bulk" },
  { name: "Armored Vehicles", image: "armored-vehicle", category: "Special Vehicles" },
  { name: "Special Trailers", image: "special-trailer", category: "Trailers" },
  { name: "Acid Tankers", image: "acid-tanker", category: "Tankers & Bulk" },
  { name: "Oilfield Trailers", image: "oilfield-trailer", category: "Trailers" },
  { name: "Tipper Semi-Trailer", image: "tipper-trailer", category: "Trailers" },
  { name: "Trailer with Porta Cabin", image: "porta-cabin-trailer", category: "Trailers" },
  { name: "Fuel Tanker Systems", image: "fuel-system", category: "Tankers & Bulk" },
  { name: "Airport Trailers", image: "airport-trailer", category: "Trailers" },
  { name: "Caravans", image: "caravan", category: "Special Vehicles" },
  { name: "Flatbed Trailer", image: "flatbed", category: "Trailers" },
];

const FILTERS: ("All" | Category)[] = ["All", "Trailers", "Tankers & Bulk", "Special Vehicles"];

/** "Our wide range of solutions" — the Mobility product grid. */
export default function MobilitySolutions() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  // One card is always highlighted, as in the design: the last one hovered or
  // focused (the second card to begin with).
  const [active, setActive] = useState(1);
  const shown = filter === "All" ? SOLUTIONS : SOLUTIONS.filter((s) => s.category === filter);

  return (
    <section
      id="products"
      aria-labelledby="mobility-solutions-title"
      className="bg-white text-slate-900"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 xl:px-8 pb-20 sm:pb-24 lg:pb-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-t border-slate-200 pt-12 sm:pt-16">
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-tertiary text-xs text-slate-500">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: BLUE }} aria-hidden="true" />
              solutions
            </p>
            <h2
              id="mobility-solutions-title"
              className="mt-3 font-tertiary font-light text-4xl sm:text-5xl leading-[1.05] tracking-[-0.03em] break-words"
            >
              Our wide
              <br />
              range of solutions
            </h2>
          </div>

          <div role="group" aria-label="Filter solutions" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  className={`h-9 px-4 rounded-full font-secondary text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1d4ed8]/50 ${
                    active
                      ? "text-white"
                      : "text-slate-600 bg-slate-100 hover:bg-slate-200 hover:text-slate-900"
                  }`}
                  style={active ? { backgroundColor: BLUE } : undefined}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-1.5">
          {shown.map((s, i) => (
            <li key={s.name} className="min-w-0 division-in">
              <a
                href="#contact"
                aria-label={`${s.name} — enquire`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-active={i === active || undefined}
                className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[4px] bg-[#f2f2f3] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1d4ed8]/50"
              >
                {/* blue face, faded in so the gradient can transition */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-data-active:opacity-100"
                  style={{
                    background:
                      "radial-gradient(120% 90% at 30% 20%, rgba(255,255,255,0.14), rgba(255,255,255,0) 60%), linear-gradient(150deg, #1a5fe6 0%, #0b46c2 55%, #0838a3 100%)",
                  }}
                />
                <span className="absolute inset-x-[11%] top-[13%] bottom-[31%]">
                  <Image
                    src={`/images/mobility/cutouts/${s.image}.png`}
                    alt={s.name}
                    fill
                    sizes="(max-width: 1024px) 40vw, 22vw"
                    className="object-contain drop-shadow-[0_10px_8px_rgba(15,23,42,0.22)] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </span>
                <span className="relative flex items-center justify-between gap-3 px-3 sm:px-5 pb-3 sm:pb-5">
                  <span className="min-w-0 truncate font-tertiary text-xs sm:text-sm text-slate-800 transition-colors duration-300 group-data-active:text-white">
                    {s.name}
                  </span>
                  <span className="hidden sm:flex items-center gap-1.5 shrink-0 font-tertiary text-sm text-white opacity-0 -translate-x-1 transition-all duration-300 group-data-active:opacity-100 group-data-active:translate-x-0">
                    Learn more <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
