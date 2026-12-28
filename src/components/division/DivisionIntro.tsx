"use client";

import Image from "next/image";
import type { DivisionId } from "@/lib/divisions";
import { DIVISION_CONTENT } from "@/lib/divisionContent";

/**
 * "Your Cargo. Our Mobility." — the first section under the hero. The layout
 * was designed for Mobility; every division fills it from DIVISION_CONTENT.
 */
export default function DivisionIntro({ division }: { division: DivisionId }) {
  const { theme, intro } = DIVISION_CONTENT[division];
  const titleId = `${division}-intro-title`;

  return (
    <section
      id="overview"
      aria-labelledby={titleId}
      className="relative bg-white text-slate-900 overflow-hidden"
    >
      {/* Measured from the mock at 1440px: copy starts ~58px from the left and
          ~55px down; the image starts ~634px in and runs to the page edge. */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-5 pt-16 pb-16 lg:pt-3.5 lg:pb-11 grid lg:grid-cols-[minmax(0,540px)_minmax(0,1fr)] gap-12 lg:gap-[34px] items-start">
        {/* Copy */}
        <div className="min-w-0 lg:pt-10">
          <p
            className="font-secondary text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em]"
            style={{ color: theme.text }}
          >
            {intro.eyebrow}
          </p>
          <h2
            id={titleId}
            className="mt-4 font-tertiary font-normal text-[2.6rem] leading-[1.03] sm:text-6xl lg:text-[4.5rem] xl:text-[80px] tracking-[-0.035em] text-[#15233f] break-words"
          >
            {intro.headline.map((line, i) => (
              <span key={i} className="block">
                {line.split(" ").map((word, j) => (
                  <span key={j}>
                    {j > 0 && " "}
                    {word === intro.highlight ? (
                      <span className="font-semibold" style={{ color: theme.text }}>
                        {word}
                      </span>
                    ) : (
                      word
                    )}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <p className="mt-8 max-w-[480px] font-tertiary text-[15px] sm:text-base xl:text-[19px] leading-[1.45] text-slate-500">
            {intro.lede}
          </p>
        </div>

        {/* Visual + supporting copy */}
        <div className="min-w-0 lg:mr-[calc(-1*max(1.25rem,(100cqw-1360px)/2+1.25rem))]">
          <div className="relative w-full" style={{ aspectRatio: intro.imageRatio }}>
            <Image
              src={intro.image}
              alt={intro.imageAlt}
              fill
              priority={division === "mobility"}
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-contain drop-shadow-[0_24px_30px_rgba(15,23,42,0.18)]"
            />
          </div>

          <div className="mt-8 lg:ml-[36%] lg:max-w-[450px]">
            <ul className="flex flex-wrap gap-2">
              {intro.highlights.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-secondary text-[11px] font-semibold"
                  style={{ backgroundColor: theme.text, color: theme.onText }}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-tertiary text-sm xl:text-[15px] leading-[1.55] text-slate-500">
              {intro.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
