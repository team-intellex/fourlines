"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUp, ChevronDown } from "lucide-react";
import { DIVISIONS, selectDivision, type Division, type DivisionId } from "@/lib/divisions";
import { scrollToTarget } from "@/components/LenisProvider";

const FOCUS_RING =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white/70 focus-visible:ring-offset-transparent";

const ink = (d: Division) => (d.light ? "#18220a" : "#ffffff");
const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Go to a division's sections (or back up, if it's the one on show). */
function explore(id: DivisionId) {
  selectDivision(id);
  scrollToTarget(0);
}

/**
 * The four divisions as tall colour panels; one is opened at a time (hover,
 * click or the arrows). Opens on the division after the current one, inviting
 * the visitor to explore the rest of the group.
 */
export default function DivisionsPanel({ current }: { current: DivisionId }) {
  const currentIndex = DIVISIONS.findIndex((d) => d.id === current);
  // The parent keys this component by `current`, so a division change remounts
  // it and the panel re-opens on the next division along.
  const [open, setOpen] = useState((currentIndex + 1) % DIVISIONS.length);

  const step = (delta: number) => setOpen((i) => (i + delta + DIVISIONS.length) % DIVISIONS.length);

  return (
    <section id="divisions" aria-label="Four Lines divisions" className="bg-white">
      {/* ── Desktop: horizontal accordion ── */}
      <div className="hidden lg:flex h-[min(88vh,760px)] min-h-155 w-full">
        {DIVISIONS.map((d, i) => {
          const isOpen = i === open;
          const color = ink(d);
          return (
            <div
              key={d.id}
              onMouseEnter={() => setOpen(i)}
              className="relative min-w-0 overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{ backgroundColor: d.color, color, flexGrow: isOpen ? 2.4 : 1, flexBasis: 0 }}
            >
              {/* Collapsed face */}
              <div
                aria-hidden={isOpen}
                className={`absolute inset-0 flex flex-col px-7 xl:px-9 pt-12 transition-opacity duration-500 ${
                  isOpen ? "opacity-0 pointer-events-none" : "opacity-100 delay-200"
                }`}
              >
                <span className="font-secondary text-xs font-bold">{pad(i)}</span>
                <span className="mt-4 w-6 h-px" style={{ backgroundColor: color, opacity: 0.6 }} />
                <p className="mt-7 font-tertiary text-[13px] leading-snug max-w-44 opacity-90">
                  {d.tagline}
                </p>
                <h3 className="mt-6 font-display uppercase text-5xl xl:text-6xl leading-[0.95] [writing-mode:vertical-rl] rotate-180 self-start">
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
                  className={`mt-6 w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer transition-colors hover:bg-white/15 ${FOCUS_RING}`}
                  style={{ borderColor: color }}
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <div className="absolute bottom-8 left-0 w-120 h-[34%] pointer-events-none">
                  <Image
                    src={d.image}
                    alt=""
                    fill
                    sizes="480px"
                    className="object-contain object-bottom-left drop-shadow-[0_18px_22px_rgba(0,0,0,0.3)]"
                  />
                </div>
              </div>

              {/* Open face */}
              <div
                aria-hidden={!isOpen}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isOpen ? "opacity-100 delay-300" : "opacity-0 pointer-events-none"
                }`}
              >
                <div className="relative z-10 h-full flex flex-col px-8 xl:px-9 pt-12 pb-8 max-w-136">
                  <span className="font-secondary text-xs font-bold">{pad(i)}</span>
                  <span className="mt-4 w-6 h-px" style={{ backgroundColor: color, opacity: 0.6 }} />
                  <p className="mt-7 font-tertiary text-sm opacity-90">{d.tagline}</p>
                  <h3 className="mt-3 font-display uppercase text-[40px] xl:text-[46px] leading-[0.95] whitespace-nowrap">
                    {d.panelLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h3>
                  <p className="mt-5 font-tertiary text-sm leading-relaxed max-w-xs opacity-90">
                    {d.description}
                  </p>

                  <button
                    type="button"
                    tabIndex={isOpen ? 0 : -1}
                    onClick={() => explore(d.id)}
                    className={`group mt-7 inline-flex items-center gap-4 self-start rounded-full cursor-pointer ${FOCUS_RING}`}
                  >
                    <span
                      className="w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: color, color: d.color }}
                    >
                      {d.id === current ? (
                        <ArrowUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                    <span className="font-secondary text-[11px] font-bold uppercase tracking-[0.14em]">
                      {d.id === current ? "Back to top" : "Explore division"}
                    </span>
                  </button>

                  <div className="mt-9 grid grid-cols-[auto_1fr] gap-x-8">
                    <dl className="flex flex-col gap-6">
                      {d.stats.map((s) => (
                        <div key={s.label}>
                          {s.value && <dt className="font-display text-2xl leading-none">{s.value}</dt>}
                          <dd className="mt-1 font-secondary text-[10px] font-bold uppercase tracking-[0.12em] max-w-28 opacity-90">
                            {s.label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <ul
                      className="border-l pl-6 flex flex-col gap-1.5 font-tertiary text-xs font-medium"
                      style={{ borderColor: `${color}55` }}
                    >
                      {d.products.slice(0, 9).map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                      <li className="opacity-75">and more</li>
                    </ul>
                  </div>

                  <div className="mt-auto flex items-center gap-4 pt-6">
                    <span className="font-secondary text-xs font-bold">{pad(i)}</span>
                    <div className="flex gap-1" aria-hidden="true">
                      {DIVISIONS.map((x, j) => (
                        <span
                          key={x.id}
                          className="h-0.5 w-14 rounded-full"
                          style={{ backgroundColor: color, opacity: j === i ? 1 : 0.3 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute right-0 bottom-0 w-[50%] h-[64%] pointer-events-none">
                  <Image
                    src={d.image}
                    alt={d.imageAlt}
                    fill
                    sizes="(max-width: 1440px) 45vw, 650px"
                    className="object-contain object-bottom-right drop-shadow-[0_24px_30px_rgba(0,0,0,0.3)]"
                  />
                </div>

                <div className="absolute right-8 bottom-8 z-10 flex gap-2">
                  {[
                    { delta: -1, Icon: ArrowLeft, label: "Previous division" },
                    { delta: 1, Icon: ArrowRight, label: "Next division" },
                  ].map(({ delta, Icon, label }) => (
                    <button
                      key={label}
                      type="button"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => step(delta)}
                      aria-label={label}
                      className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-colors hover:bg-white/15 ${FOCUS_RING}`}
                      style={{ borderColor: color }}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Mobile / tablet: vertical accordion ── */}
      <div className="lg:hidden">
        {DIVISIONS.map((d, i) => {
          const isOpen = i === open;
          const color = ink(d);
          return (
            <div key={d.id} style={{ backgroundColor: d.color, color }}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-4 px-5 sm:px-6 py-5 text-left cursor-pointer focus:outline-none focus-visible:underline"
              >
                <span className="font-secondary text-xs font-bold">{pad(i)}</span>
                <span className="flex-1 min-w-0 font-display uppercase text-3xl sm:text-4xl leading-none truncate">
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
                  <div className="px-5 sm:px-6 pb-8">
                    <p className="font-tertiary text-sm opacity-90">{d.tagline}</p>
                    <p className="mt-3 font-tertiary text-sm leading-relaxed opacity-90 max-w-md">
                      {d.description}
                    </p>
                    <div className="relative mt-6 w-full aspect-video">
                      <Image
                        src={d.image}
                        alt={d.imageAlt}
                        fill
                        sizes="(max-width: 1023px) 100vw, 1px"
                        className="object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.3)]"
                      />
                    </div>
                    <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1.5 font-tertiary text-xs font-medium">
                      {d.products.slice(0, 8).map((p) => (
                        <li key={p} className="min-w-0">
                          {p}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => explore(d.id)}
                      className="mt-7 inline-flex items-center gap-3 cursor-pointer focus:outline-none focus-visible:underline"
                    >
                      <span
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: color, color: d.color }}
                      >
                        {d.id === current ? (
                          <ArrowUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                      <span className="font-secondary text-[11px] font-bold uppercase tracking-[0.14em]">
                        {d.id === current ? "Back to top" : "Explore division"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
