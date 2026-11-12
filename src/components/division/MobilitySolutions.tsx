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
  /** object-position for the crop, when the subject isn't centred. */
  focus?: string;
}

/** Product photography from the company profile deck (Mobility Division, pages 8–10). */
const SOLUTIONS: Solution[] = [
  { name: "Helipad Trailer", image: "helipad-trailer", category: "Trailers" },
  { name: "Low Bed Trailer", image: "low-bed-trailer", category: "Trailers" },
  { name: "Cement Bulker", image: "cement-bulker", category: "Tankers & Bulk" },
  { name: "Tippers", image: "tippers", category: "Special Vehicles" },
  { name: "A-Frame Trailer", image: "a-frame-trailer", category: "Trailers" },
  { name: "Frac Tank", image: "frac-tank", category: "Tankers & Bulk" },
  { name: "Armored Vehicles", image: "armored-vehicle", category: "Special Vehicles" },
  { name: "Special Trailers", image: "special-trailer", category: "Trailers" },
  { name: "Acid Tankers", image: "acid-tanker", category: "Tankers & Bulk", focus: "75% 60%" },
  { name: "Oilfield Trailers", image: "oilfield-trailer", category: "Trailers" },
  { name: "Tower Units", image: "tower-unit", category: "Special Vehicles", focus: "50% 70%" },
  { name: "Trailer with Porta Cabin", image: "porta-cabin-trailer", category: "Trailers" },
  { name: "Fuel Tanker Systems", image: "fuel-system", category: "Tankers & Bulk", focus: "60% 50%" },
  { name: "Airport Trailers", image: "airport-trailer", category: "Trailers" },
  { name: "Caravans", image: "caravan", category: "Special Vehicles" },
  { name: "Flatbed Trailer", image: "flatbed", category: "Trailers" },
];

const FILTERS: ("All" | Category)[] = ["All", "Trailers", "Tankers & Bulk", "Special Vehicles"];

/** "Our wide range of solutions" — the Mobility product grid. */
export default function MobilitySolutions() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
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
          {shown.map((s) => (
            <li key={s.name} className="min-w-0 division-in">
              <a
                href="#contact"
                aria-label={`${s.name} — enquire`}
                className="group flex h-full flex-col bg-slate-100 p-2.5 transition-colors duration-300 hover:bg-[#1d4ed8] focus:outline-none focus-visible:bg-[#1d4ed8]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                  <Image
                    src={`/images/mobility/${s.image}.jpg`}
                    alt={s.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    style={s.focus ? { objectPosition: s.focus } : undefined}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-1.5 pt-3 pb-1.5">
                  <span className="font-tertiary text-[13px] text-slate-700 transition-colors duration-300 group-hover:text-white group-focus-visible:text-white truncate">
                    {s.name}
                  </span>
                  <span className="flex items-center gap-1 shrink-0 font-tertiary text-[11px] text-white opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
                    Learn more <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
