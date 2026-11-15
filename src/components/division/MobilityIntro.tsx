"use client";

import Image from "next/image";
import { ShieldCheck, Gauge, Globe } from "lucide-react";

const BLUE = "#1d4ed8";

const HIGHLIGHTS = [
  { icon: ShieldCheck, label: "Safety Focused" },
  { icon: Gauge, label: "High Performance" },
  { icon: Globe, label: "Global Reach" },
];

/** "Your Cargo. Our Mobility." — the first section under the hero for the Mobility division. */
export default function MobilityIntro() {
  return (
    <section
      id="overview"
      aria-labelledby="mobility-intro-title"
      className="relative bg-white text-slate-900 overflow-hidden"
    >
      {/* Measured from the mock at 1440px: copy starts ~58px from the left and
          ~55px down; the truck image starts ~634px in and runs to the page edge. */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-5 pt-16 pb-16 lg:pt-3.5 lg:pb-11 grid lg:grid-cols-[minmax(0,540px)_minmax(0,1fr)] gap-12 lg:gap-[34px] items-start">
        {/* Copy */}
        <div className="min-w-0 lg:pt-10">
          <p
            className="font-secondary text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em]"
            style={{ color: BLUE }}
          >
            Mobility Division
          </p>
          <h2
            id="mobility-intro-title"
            className="mt-4 font-tertiary font-normal text-[2.6rem] leading-[1.03] sm:text-6xl lg:text-[4.5rem] xl:text-[80px] tracking-[-0.035em] text-[#15233f] break-words"
          >
            Your Cargo.
            <br />
            Our{" "}
            <span className="font-semibold" style={{ color: BLUE }}>
              Mobility.
            </span>
            <br />A Stronger
            <br />
            Tomorrow.
          </h2>
          <p className="mt-8 max-w-[480px] font-tertiary text-[15px] sm:text-base xl:text-[19px] leading-[1.45] text-slate-500">
            Advanced transport equipment, modular systems and integrated solutions for a safer, more
            efficient and sustainable world.
          </p>
        </div>

        {/* Visual + supporting copy */}
        <div className="min-w-0 lg:mr-[calc(-1*max(1.25rem,(100vw-1360px)/2+1.25rem))]">
          <div className="relative w-full aspect-[1797/875]">
            <Image
              src="/images/mobility_1.png"
              alt="Fleet of Four Lines tipper trucks"
              fill
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-contain drop-shadow-[0_24px_30px_rgba(15,23,42,0.18)]"
            />
          </div>

          <div className="mt-8 lg:ml-[36%] lg:max-w-[450px]">
            <ul className="flex flex-wrap gap-2">
              {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-white font-secondary text-[11px] font-semibold"
                  style={{ backgroundColor: BLUE }}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-tertiary text-sm xl:text-[15px] leading-[1.55] text-slate-500">
              The Four Lines Mobility Division builds reliable, innovative transport solutions for heavy
              and oversized cargo, from tank and tipper trailers to special-purpose vehicles, engineered
              for safe, efficient and sustainable operation in the toughest conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
