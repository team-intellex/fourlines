"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import SiteLink from "@/components/SiteLink";
import { DIVISIONS, type Division, type DivisionId } from "@/lib/divisions";
import { useSiteNav } from "@/lib/useSiteNav";

const FOCUS_RING =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white/70 focus-visible:ring-offset-transparent";

/** White text on every panel; on a light colour it turns black while the panel is open. */
const ink = (d: Division, isOpen: boolean) => (d.light && isOpen ? "#18220a" : "#ffffff");
/** The text fades to its new colour along with the panel, and back to white faster. Lines and discs follow through currentColor. */
const inkFade = (isOpen: boolean) => (isOpen ? "color 600ms ease-in-out" : "color 300ms ease-out");
const pad = (n: number) => String(n + 1).padStart(2, "0");

/**
 * The four divisions as tall colour panels; one is opened at a time (hover,
 * click or keyboard). Opens on the division after the current one, inviting
 * the visitor to explore the rest of the group. The home page has no current
 * division: it starts on the first, and holds all four closed until `ready`.
 */
export default function DivisionsPanel({ current, ready = true }: { current?: DivisionId; ready?: boolean }) {
  const currentIndex = DIVISIONS.findIndex((d) => d.id === current);
  // The parent keys this component by `current`, so a division change remounts
  // it and the panel re-opens on the next division along.
  const [picked, setOpen] = useState<number | null>(null);
  const open = picked ?? (ready ? (currentIndex + 1) % DIVISIONS.length : -1);
  // The square behind a product makes a quarter turn each time its panel opens
  // or closes. The turns add up, so it only ever goes clockwise, like the hero's.
  const [turned, setTurned] = useState({ open, turns: DIVISIONS.map(() => 0) });
  if (turned.open !== open) {
    setTurned({ open, turns: turned.turns.map((n, i) => (i === open || i === turned.open ? n + 1 : n)) });
  }
  const tilt = (i: number) => `${90 * turned.turns[i] - 14}deg`;
  // On a division page this swaps the hero and glides up; elsewhere it opens the page.
  const { pickDivision } = useSiteNav();

  return (
    <section id="divisions" aria-label="Four Lines divisions" className="bg-white">
      {current && (
        <h2 className="px-3 pb-7 pt-12 font-display text-[26px] font-normal uppercase leading-[1.1] tracking-[-0.01em] text-[#15233f] sm:px-5 sm:text-[32px] lg:px-[33px] lg:pb-9 lg:pt-16 xl:text-[38px]">
          Choose another division
        </h2>
      )}
      {/* ── Desktop: horizontal accordion ── */}
      <div className="hidden lg:flex h-[min(88vh,760px)] min-h-155 w-full">
        {DIVISIONS.map((d, i) => {
          const isOpen = i === open;
          return (
            <div
              key={d.id}
              data-panel
              // A mouse opens a panel by passing over it, so its click goes to the page.
              // On a touch screen the first tap opens it and the second goes there.
              onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
              onClick={isOpen ? undefined : () => setOpen(i)}
              className="relative min-w-0 overflow-hidden"
              style={{
                backgroundColor: d.color,
                color: ink(d, isOpen),
                flexGrow: isOpen ? 2.4 : 1,
                flexBasis: 0,
                transition: `flex-grow 700ms cubic-bezier(0.65,0,0.35,1), ${inkFade(isOpen)}`,
              }}
            >
              {/* Tilted square behind the product; turns and grows as the panel opens. */}
              <span
                aria-hidden="true"
                className={`absolute aspect-square rounded-[16%] transition-all duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${
                  d.light ? "bg-white/30" : "bg-white/15"
                } ${isOpen ? "left-[47%] top-[36%] w-[80%]" : "left-[14%] top-[66%] w-[130%]"}`}
                style={{ rotate: tilt(i) }}
              />

              {/* Collapsed face */}
              <div
                aria-hidden={isOpen}
                className={`absolute inset-0 flex flex-col px-7 xl:px-9 pt-12 transition-opacity duration-500 ${
                  isOpen ? "opacity-0 pointer-events-none" : "opacity-100 delay-200"
                }`}
              >
                <span className="font-tertiary text-xs font-bold">{pad(i)}</span>
                <span className="mt-4 w-6 h-px" style={{ backgroundColor: "currentColor", opacity: 0.6 }} />
                <p className="mt-7 font-tertiary text-[13px] leading-snug max-w-44 opacity-90">
                  {d.tagline}
                </p>
                <h3 className="mt-6 font-display uppercase text-[32px] xl:text-[38px] leading-[1.05] [writing-mode:vertical-rl] rotate-180 self-start">
                  {d.panelLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
                <button
                  type="button"
                  tabIndex={isOpen ? -1 : 0}
                  onClick={() => setOpen(i)}
                  aria-label={`Open ${d.name}`}
                  className={`mt-6 w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer border-current transition-[background-color] hover:bg-white/15 ${FOCUS_RING}`}
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <div className="absolute bottom-8 left-0 w-120 h-[34%] pointer-events-none">
                  <Image
                    src={d.image}
                    alt=""
                    fill
                    sizes="480px"
                    className="transform-gpu object-contain object-bottom-left drop-shadow-[0_18px_22px_rgba(0,0,0,0.3)]"
                  />
                </div>
              </div>

              {/* Open face: all of it is the link to the division's page. */}
              <SiteLink
                href={`/divisions/${d.id}`}
                onGo={() => pickDivision(d.id)}
                aria-label={`Go to ${d.name}`}
                aria-hidden={!isOpen}
                tabIndex={isOpen ? 0 : -1}
                className={`group absolute inset-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white/70 transition-opacity duration-500 ${
                  isOpen ? "opacity-100 delay-300" : "opacity-0 pointer-events-none"
                }`}
              >
                <div className="relative z-10 h-full flex flex-col px-8 xl:px-9 pt-12 pb-8 max-w-136">
                  <span className="font-tertiary text-xs font-bold">{pad(i)}</span>
                  <span className="mt-4 w-6 h-px" style={{ backgroundColor: "currentColor", opacity: 0.6 }} />
                  <p className="mt-7 font-tertiary text-sm opacity-90">{d.tagline}</p>
                  <h3 className="mt-3 font-display uppercase text-[30px] xl:text-[36px] leading-[1.05] whitespace-nowrap">
                    {d.panelLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h3>
                  <p className="mt-5 font-tertiary text-sm leading-relaxed max-w-xs opacity-90">
                    {d.description}
                  </p>

                  <span className="mt-7 inline-flex items-center gap-4 self-start">
                    <span
                      className="relative w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    >
                      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-current" />
                      <ArrowRight className="relative w-4 h-4" style={{ color: d.color }} aria-hidden="true" />
                    </span>
                    <span className="font-tertiary text-[11px] font-bold uppercase tracking-[0.14em]">Explore division</span>
                  </span>

                  <div className="mt-9 grid grid-cols-[auto_1fr] gap-x-8">
                    <dl className="flex flex-col gap-6">
                      {d.stats.map((s) => (
                        <div key={s.label}>
                          {s.value && <dt className="font-display text-2xl leading-none">{s.value}</dt>}
                          <dd className="mt-1 font-tertiary text-[10px] font-bold uppercase tracking-[0.12em] max-w-28 opacity-90">
                            {s.label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <ul
                      className="border-l pl-6 flex flex-col gap-1.5 font-tertiary text-xs font-medium"
                      style={{ borderColor: "color-mix(in srgb, currentColor 33%, transparent)" }}
                    >
                      {d.products.slice(0, 9).map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                      <li className="opacity-75">and more</li>
                    </ul>
                  </div>

                  <div className="mt-auto flex items-center gap-4 pt-6">
                    <span className="font-tertiary text-xs font-bold">{pad(i)}</span>
                    <div className="flex gap-1" aria-hidden="true">
                      {DIVISIONS.map((x, j) => (
                        <span
                          key={x.id}
                          className="h-0.5 w-14 rounded-full"
                          style={{ backgroundColor: "currentColor", opacity: j === i ? 1 : 0.3 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute right-0 bottom-19 w-[50%] h-[56%] pointer-events-none">
                  <Image
                    src={d.image}
                    alt={d.imageAlt}
                    fill
                    sizes="(max-width: 1440px) 45vw, 650px"
                    className="transform-gpu object-contain object-bottom-right drop-shadow-[0_24px_30px_rgba(0,0,0,0.3)]"
                  />
                </div>

                {/* Below the product: a plain arrow, no button around it. */}
                <svg
                  viewBox="0 0 64 28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="absolute bottom-6 right-8 z-10 h-7 w-16 transition-transform duration-500 ease-out group-hover:translate-x-2"
                >
                  <path d="M2 14h59M49 2l12 12-12 12" />
                </svg>
              </SiteLink>
            </div>
          );
        })}
      </div>

      {/* ── Mobile / tablet: vertical accordion ── */}
      <div className="lg:hidden">
        {DIVISIONS.map((d, i) => {
          const isOpen = i === open;
          return (
            <div key={d.id} style={{ backgroundColor: d.color, color: ink(d, isOpen), transition: inkFade(isOpen) }}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-4 px-5 sm:px-6 py-5 text-left cursor-pointer focus:outline-none focus-visible:underline"
              >
                <span className="font-tertiary text-xs font-bold">{pad(i)}</span>
                <span className="flex-1 min-w-0 font-display uppercase text-[19px] max-[359px]:text-[17px] sm:text-[28px] leading-none truncate">
                  {d.name}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden min-h-0">
                  <SiteLink
                    href={`/divisions/${d.id}`}
                    onGo={() => pickDivision(d.id)}
                    aria-label={`Go to ${d.name}`}
                    tabIndex={isOpen ? 0 : -1}
                    className="block px-5 sm:px-6 pb-8 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white/70"
                  >
                    <p className="font-tertiary text-sm opacity-90">{d.tagline}</p>
                    <p className="mt-3 font-tertiary text-sm leading-relaxed opacity-90 max-w-md">
                      {d.description}
                    </p>
                    <div className="relative mt-10 mb-10 w-full aspect-video">
                      <span
                        aria-hidden="true"
                        className={`absolute left-[22%] top-0 aspect-square w-[56%] rounded-[16%] transition-[rotate,scale] duration-700 ease-out motion-reduce:transition-none ${
                          d.light ? "bg-white/30" : "bg-white/15"
                        } ${isOpen ? "" : "scale-90"}`}
                        style={{ rotate: tilt(i) }}
                      />
                      <Image
                        src={d.image}
                        alt={d.imageAlt}
                        fill
                        sizes="(max-width: 1023px) 100vw, 1px"
                        className="transform-gpu object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.3)]"
                      />
                    </div>
                    <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1.5 font-tertiary text-xs font-medium">
                      {d.products.slice(0, 8).map((p) => (
                        <li key={p} className="min-w-0">
                          {p}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-7 inline-flex items-center gap-3">
                      <span
                        className="relative w-10 h-10 rounded-full flex items-center justify-center"
                      >
                        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-current" />
                        <ArrowRight className="relative w-4 h-4" style={{ color: d.color }} aria-hidden="true" />
                      </span>
                      <span className="font-tertiary text-[11px] font-bold uppercase tracking-[0.14em]">Explore division</span>
                    </span>
                  </SiteLink>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
