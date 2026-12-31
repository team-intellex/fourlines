"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { DIVISIONS, DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";
import { bento } from "@/lib/bento";
import type { GalleryPicture } from "@/lib/gallery";
import PageTitle from "@/components/PageTitle";
import { FOCUS_RING } from "@/components/home/motion";

/** The picture each division shows in the heading. */
const WINDOWS: Record<DivisionId, { src: string; position: string }> = {
  mobility: { src: "/images/products/tipper-fleet.webp", position: "28% 50%" },
  storage: { src: "/images/products/iso-tank-green.webp", position: "42% 50%" },
  enclosure: { src: "/images/products/genset-enclosure-louvres.webp", position: "60% 20%" },
  rental: { src: "/images/products/tanker-workshop.webp", position: "50% 50%" },
};

const GROUPS = [...DIVISIONS.map((d) => ({ id: d.id, name: d.name, color: d.color })), { id: "company", name: "Factory & sites", color: "var(--color-brand)" }];
const groupName = (p: GalleryPicture) => (p.group === "company" ? "Factory & sites" : p.group && DIVISION_BY_ID[p.group].name);
const BUTTON = `flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#0a1230] transition-colors hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0f1a]`;

/** All pictures in even rows, each in its own shape; phones get a bento grid. A click opens one large. */
export default function GalleryGrid({ gallery }: { gallery: GalleryPicture[] }) {
  const [group, setGroup] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const listTop = useRef<HTMLDivElement>(null);
  const pictures = gallery.filter((p) => !group || p.group === group);
  const cells = bento(pictures.length);
  const current = open === null ? null : pictures[open];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current && !dialog.open) dialog.showModal();
    if (!current && dialog.open) dialog.close();
    document.documentElement.style.overflow = current ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [current]);

  /** Shows a group; further down the page it also goes back to the first picture. */
  const choose = (id: string | null, button: HTMLElement) => {
    setGroup(id);
    button.scrollIntoView({ inline: "center", block: "nearest" });
    const top = listTop.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollTo({ top: window.scrollY + top - 64, behavior: "instant" });
  };

  const turn = (by: number) => setOpen((i) => (i === null ? i : (i + by + pictures.length) % pictures.length));

  return (
    <>
      {/* The four slanted lines of the Four Lines mark, each a window onto one division. */}
      <div className="grid items-end gap-y-8 lg:grid-cols-[minmax(0,40%)_minmax(0,1fr)] lg:gap-x-6">
        <PageTitle text="Machines, tanks and enclosures from our factory in Ras Al Khaimah. Choose a line to see that division.">
          Our <b>gallery</b>
        </PageTitle>
        <ul className="flex h-[210px] sm:h-[300px] lg:h-[clamp(280px,27cqw,460px)]" style={{ ["--slant" as string]: "26%" }}>
          {DIVISIONS.map((d, i) => {
            const on = group === d.id;
            return (
              <li key={d.id} className={`min-w-0 flex-1 ${i ? "-ml-[4.2%]" : ""}`}>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`${d.name} pictures`}
                  onClick={() => setGroup(on ? null : d.id)}
                  className="group block h-full w-full cursor-pointer text-left focus:outline-none"
                >
                  <span className="division-in relative block h-[calc(100%-30px)] overflow-hidden [clip-path:polygon(var(--slant)_0,100%_0,calc(100%-var(--slant))_100%,0_100%)]" style={{ animationDelay: `${i * 90}ms`, backgroundColor: d.color }}>
                    <Image
                      src={WINDOWS[d.id].src}
                      alt=""
                      fill
                      priority
                      sizes="(max-width: 1023px) 60vw, 34vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                      style={{ objectPosition: WINDOWS[d.id].position }}
                    />
                    <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 transition-[height] duration-500 ease-out group-hover:h-5 ${on ? "h-5" : "h-2"}`} style={{ backgroundColor: d.color }} />
                  </span>
                  <span className={`mt-2 inline-block rounded-sm text-[13px] group-focus-visible:ring-2 group-focus-visible:ring-brand sm:text-sm ${on ? "font-semibold" : "font-medium text-slate-600"}`}>{d.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div ref={listTop} className="mt-8 lg:mt-12" />
      {/* Stays under the menu bar on phones and tablets. */}
      <div role="group" aria-label="Filter by division" className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:px-0 max-lg:sticky max-lg:top-[var(--nav-bottom,64px)] max-lg:z-[51] max-lg:bg-white max-lg:py-3 max-lg:transition-[top] max-lg:duration-300 max-lg:motion-reduce:transition-none">
        {[null, ...GROUPS].map((g) => {
          const on = group === (g?.id ?? null);
          return (
            <button
              key={g?.id ?? "all"}
              type="button"
              aria-pressed={on}
              onClick={(e) => choose(g?.id ?? null, e.currentTarget)}
              className={`flex h-11 shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border px-5 text-sm font-medium transition-colors ${FOCUS_RING} ${
                on ? "border-brand bg-brand text-white" : "border-slate-200 hover:border-slate-400"
              }`}
            >
              {g && <span aria-hidden="true" className="h-1 w-4 rounded-full" style={{ backgroundColor: on ? "#ffffff" : g.color }} />}
              {g?.name ?? "All"}
              <span className={on ? "text-white/80" : "text-slate-500"}>{g ? gallery.filter((p) => p.group === g.id).length : gallery.length}</span>
            </button>
          );
        })}
      </div>

      <ul key={group ?? "all"} className="division-in mt-3 grid auto-rows-[9.1vw] grid-cols-6 gap-1.5 sm:flex sm:flex-wrap sm:gap-2 sm:after:flex-[1000_1_0] sm:after:content-[''] lg:mt-10 lg:gap-3">
        {pictures.map((p, i) => {
          const ratio = p.width / p.height;
          return (
            // Grows in step with its shape, so every picture in a row is equally tall.
            <li key={p.id} className="min-w-0 max-sm:[grid-area:var(--cell)] sm:basis-[calc(var(--ratio)*200px)] lg:basis-[calc(var(--ratio)*290px)]" style={{ ["--ratio" as string]: ratio, ["--cell" as string]: cells[i].area, flexGrow: ratio * 10 }}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className={`group relative block w-full cursor-pointer overflow-hidden rounded-[6px] max-sm:h-full sm:[aspect-ratio:var(--ratio)] bg-[#f2f2f3] ${FOCUS_RING}`}
              >
                <Image
                  src={p.src}
                  alt={p.caption}
                  fill
                  sizes={`(max-width: 639px) ${cells[i].vw}vw, (max-width: 1023px) 50vw, 36vw`}
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none ${p.cutout ? "max-sm:object-contain max-sm:p-1.5 max-sm:mix-blend-multiply" : ""}`}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-left text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-lg:hidden"
                >
                  {p.caption}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {!pictures.length && <p className="mt-6 text-base text-slate-600">No pictures here yet.</p>}

      <dialog
        ref={dialogRef}
        aria-label="Picture"
        data-lenis-prevent
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") turn(1);
          if (e.key === "ArrowLeft") turn(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#0b0f1a] text-white"
      >
        {current && open !== null && (
          <div className="flex h-full flex-col p-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:p-8">
            <div className="flex shrink-0 items-center justify-between">
              <p className="text-sm tabular-nums text-white/75">
                {open + 1} of {pictures.length}
              </p>
              <button type="button" aria-label="Close picture" onClick={() => setOpen(null)} className={BUTTON}>
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div
              className="relative my-4 min-h-0 flex-1"
              onTouchStart={(e) => (touch.current = e.touches.length === 1 ? e.touches[0].clientX : null)}
              onTouchEnd={(e) => {
                if (touch.current === null) return;
                const moved = e.changedTouches[0].clientX - touch.current;
                touch.current = null;
                if (Math.abs(moved) > 45) turn(moved < 0 ? 1 : -1);
              }}
            >
              {/* Never larger than the picture really is, so it stays sharp. */}
              <Image key={current.id} src={current.src} alt={current.caption} fill sizes="100vw" className="division-in m-auto object-contain" style={{ maxWidth: current.width, maxHeight: current.height }} />
            </div>
            <div className="flex shrink-0 items-center justify-between gap-4">
              <p aria-live="polite" className="min-w-0 text-base lg:text-lg">
                {current.caption}
                <span className="mt-0.5 block text-sm text-white/70">
                  {groupName(current)}
                </span>
              </p>
              <div className="flex shrink-0 gap-2">
                <button type="button" aria-label="Previous picture" onClick={() => turn(-1)} className={BUTTON}>
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next picture" onClick={() => turn(1)} className={BUTTON}>
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
