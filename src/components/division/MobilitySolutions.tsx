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


/** "Our wide range of solutions" — the Mobility product grid. */
export default function MobilitySolutions() {
  // One card is always highlighted, as in the design: the last one hovered or
  // focused (the second card to begin with).
  const [active, setActive] = useState(1);

  return (
    <section
      id="products"
      aria-labelledby="mobility-solutions-title"
      className="bg-white text-slate-900"
    >
      {/* Heading and grid share one left edge (~33px from the page edge at
          1440px, as the grid in the mock); almost no gap before the divisions panel. */}
      <div className="px-3 sm:px-5 lg:px-[33px] pt-12 lg:pt-[53px] pb-3 lg:pb-[15px]">
        <div>
          {/* Same eyebrow style as "Mobility Division" in the intro above. */}
          <p
            className="font-secondary text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em]"
            style={{ color: BLUE }}
          >
            Mobility Solutions
          </p>
          <h2
            id="mobility-solutions-title"
            className="mt-4 font-tertiary font-light text-4xl xl:text-[44px] leading-[1.05] tracking-[-0.03em] text-[#15233f] break-words"
          >
            Our wide
            <br />
            range of solutions
          </h2>
        </div>

        <ul className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-1.5">
          {SOLUTIONS.map((s, i) => (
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
