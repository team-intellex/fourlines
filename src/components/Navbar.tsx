"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X, Search, ChevronDown, ArrowRight } from "lucide-react";
import {
  DIVISIONS,
  DIVISION_BY_ID,
  DIVISION_EVENT,
  isDivisionId,
  selectDivision,
  type DivisionId,
} from "@/lib/divisions";
import { scrollToTarget } from "@/components/LenisProvider";

/**
 * Top navbar from the design mock (fourlines demo.pdf, page 3): menu button
 * left, HOME · DIVISIONS · logo · ABOUT · CONTACT centred, search right.
 *
 * Transparent over the top of the hero. Each item is one solid colour: white
 * while most of it sits over the dark coloured card, navy otherwise (always
 * navy on the light Storage card). Once the page scrolls the bar turns solid
 * white.
 */

const BLUE = "#1d4ed8";

/** Minimum gap (px) between CONTACT and the hero card's edge. */
const EDGE_CLEARANCE = 20;

/** Points sampled across each navbar item to judge how much of it is over the hero card. */
const SAMPLES = 9;

/** Fixed-width, centred slot per link, so link centres sit at the mock's
 *  spacing (~200px apart at 1440px) whatever the label widths. */
const SLOT = "lg:w-[12vw] xl:w-[13.9vw] text-center";

const FOCUS_RING =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1d4ed8]/50 rounded-sm";

/** Pick a division: the hero switches to it and the sections below follow. */
function pickDivision(id: DivisionId) {
  selectDivision(id);
  scrollToTarget(0);
}

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Desktop menu opened while the hero is in view: it pushes the hero and this
  // bar over instead of covering them (see globals.css, html[data-menu-push]).
  const [push, setPush] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const [divisionId, setDivisionId] = useState<DivisionId>("mobility");

  const navRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const placeContactRef = useRef<() => void>(() => {});

  // Solid background once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Follow the division on stage.
  useEffect(() => {
    const onDivision = (e: Event) => {
      const id = (e as CustomEvent<unknown>).detail;
      if (isDivisionId(id)) setDivisionId(id);
    };
    window.addEventListener(DIVISION_EVENT, onDivision);
    return () => window.removeEventListener(DIVISION_EVENT, onDivision);
  }, []);

  const lightCard = !!DIVISION_BY_ID[divisionId].light;
  const onDarkCard = !solid && !lightCard;

  // Each item is one solid colour: white while most of it is over a dark
  // hero card, navy otherwise. Checked every frame while the bar is
  // transparent, so it follows the card as it turns between divisions.
  useEffect(() => {
    const items = () => navRef.current?.querySelectorAll<HTMLElement>("[data-ink]") ?? [];
    if (!onDarkCard) {
      items().forEach((el) => el.removeAttribute("data-on-card"));
      return;
    }
    let frame = 0;
    const tick = () => {
      const card = document.querySelector<SVGGeometryElement>("[data-hero-card]");
      const inverse = card?.getScreenCTM()?.inverse();
      items().forEach((el) => {
        const r = el.getBoundingClientRect();
        let inside = 0;
        if (card && inverse && r.width > 0) {
          // Sample across the item's width: it turns white only when most of it
          // (60%+) is over the card. A word straddling the edge stays navy —
          // readable on the card, whereas white would vanish on the white page.
          for (let i = 0; i < SAMPLES; i++) {
            const x = r.left + (r.width * (i + 0.5)) / SAMPLES;
            const p = new DOMPoint(x, r.top + r.height / 2).matrixTransform(inverse);
            if (card.isPointInFill(p)) inside++;
          }
        }
        el.toggleAttribute("data-on-card", inside / SAMPLES >= 0.6);
      });
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [onDarkCard]);

  // CONTACT sits where the hero card's edge crosses the bar on some screen
  // sizes. If the edge would cut through the word, slide it the shorter way
  // until it is fully on the page or fully on the card, EDGE_CLEARANCE clear.
  // The card rests in the same place for every division (a rounded square
  // turned by quarter turns), so this only changes with the viewport.
  useEffect(() => {
    const place = () => {
      const el = contactRef.current;
      if (!el) return;
      el.style.transform = "";
      const card = document.querySelector<SVGGeometryElement>("[data-hero-card]");
      const inverse = card?.getScreenCTM()?.inverse();
      if (!card || !inverse || window.innerWidth < 1024) return;

      const range = document.createRange();
      range.selectNodeContents(el);
      const text = range.getBoundingClientRect();
      if (!text.width) return;
      const y = text.top + text.height / 2;
      const inside = (x: number) => card.isPointInFill(new DOMPoint(x, y).matrixTransform(inverse));

      // Along the bar the card is a single run from its edge to the right side
      // of the screen, so binary-search for where it starts.
      let lo = 0;
      let hi = window.innerWidth;
      if (!inside(hi - 1)) return;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (inside(mid)) hi = mid;
        else lo = mid;
      }
      const edge = hi;

      if (text.right + EDGE_CLEARANCE <= edge || text.left - EDGE_CLEARANCE >= edge) return;
      const toPage = edge - EDGE_CLEARANCE - text.right; // negative: move left
      const toCard = edge + EDGE_CLEARANCE - text.left; // positive: move right
      const shift = -toPage <= toCard ? toPage : toCard;
      el.style.transform = `translateX(${Math.round(shift)}px)`;
    };

    // The hero lays its card out after mount and in its own resize handler,
    // so measure a couple of frames later (and once more after a pause).
    let frame = 0;
    let late: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      cancelAnimationFrame(frame);
      clearTimeout(late);
      frame = requestAnimationFrame(() => (frame = requestAnimationFrame(place)));
      late = setTimeout(place, 400);
    };
    placeContactRef.current = schedule;
    schedule();
    document.fonts?.ready.then(schedule);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(late);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Close menus on Escape / outside click; lock page scroll while the menu is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDivisionsOpen(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDivisionsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  const pushing = menuOpen && push;

  // Overlay menu: lock page scroll behind it.
  useEffect(() => {
    const lock = menuOpen && !push;
    document.documentElement.classList.toggle("lenis-stopped", lock);
    document.body.style.overflow = lock ? "hidden" : "";
    return () => {
      document.documentElement.classList.remove("lenis-stopped");
      document.body.style.overflow = "";
    };
  }, [menuOpen, push]);

  // Push menu: the hero narrows beside it. The page stays scrollable; once the
  // hero is mostly scrolled away (or the screen drops below desktop) it closes.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-menu-push", pushing);
    // The bar's links move with the hero: re-place CONTACT once they settle.
    const settle = setTimeout(() => placeContactRef.current(), 450);
    if (!pushing) return () => clearTimeout(settle);
    const check = () => {
      if (window.scrollY > window.innerHeight * 0.5 || window.innerWidth < 1024) setMenuOpen(false);
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      clearTimeout(settle);
      document.documentElement.removeAttribute("data-menu-push");
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pushing]);

  const openMenu = () => {
    setPush(window.innerWidth >= 1024 && window.scrollY < window.innerHeight * 0.5);
    setMenuOpen(true);
  };

  const linkClass = `${SLOT} pointer-events-auto hover:opacity-70 font-handel text-[12px] xl:text-[13px] uppercase tracking-[0.04em] transition-opacity duration-300 cursor-pointer ${FOCUS_RING}`;

  const go = (target: number | string) => {
    setMenuOpen(false);
    setDivisionsOpen(false);
    scrollToTarget(target);
  };

  /** The divisions dropdown panel (interactive bar only). */
  const divisionsPanel = (
    <div
      className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 w-72 transition-all duration-200 ${
        divisionsOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1 pointer-events-none"
      }`}
    >
      <div className="rounded-2xl bg-white shadow-[0_20px_50px_rgba(15,23,42,0.16)] ring-1 ring-slate-200 p-2">
        {DIVISIONS.map((d) => {
          const current = d.id === divisionId;
          return (
            <button
              key={d.id}
              type="button"
              tabIndex={divisionsOpen ? 0 : -1}
              onClick={() => {
                setDivisionsOpen(false);
                pickDivision(d.id);
              }}
              aria-current={current ? "true" : undefined}
              className={`group/item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left cursor-pointer transition-colors ${FOCUS_RING} ${
                current ? "bg-slate-50" : "hover:bg-slate-50"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} aria-hidden="true" />
              <span className="flex-1 min-w-0">
                <span className="block font-handel text-[13px] uppercase tracking-[0.04em] text-slate-900">
                  {d.name}
                </span>
                <span className="block font-tertiary text-[11px] text-slate-500 truncate">{d.menuDescription}</span>
              </span>
              <ArrowRight
                className={`w-3.5 h-3.5 shrink-0 transition-all duration-300 ${
                  current
                    ? "opacity-100"
                    : "opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                }`}
                style={{ color: BLUE }}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );

  /** Item colour: navy, or white while most of it is over a dark hero card
   *  (`data-on-card`, set by the effect above). */
  const ink = "transition-[color,opacity] duration-300 text-[#1b2a5e] data-on-card:text-white";

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Primary"
        data-primary-nav=""
        className={`fixed inset-x-0 top-0 z-50 ${
          solid ? "bg-white shadow-[0_8px_30px_rgba(15,23,42,0.08)]" : "bg-transparent"
        }`}
      >
        <div className="relative flex items-center justify-between h-16 lg:h-20 xl:h-24 px-4 sm:px-6 lg:px-10">
          {/* LEFT: menu */}
          <button
            type="button"
            data-ink
            onClick={openMenu}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            tabIndex={pushing ? -1 : undefined}
            className={`p-2 -ml-2 cursor-pointer hover:opacity-70 ${ink} ${FOCUS_RING} ${pushing ? "invisible" : ""}`}
          >
            <Menu className="w-6 h-6" strokeWidth={2.25} aria-hidden="true" />
          </button>

          {/* CENTRE: the logo sits at the exact centre of the page; the link
              pairs sit in fixed-width slots either side of it. */}
          <div className="pointer-events-none absolute inset-0 grid grid-cols-[1fr_auto_1fr] items-center">
            <div className="hidden lg:flex items-center justify-end min-w-0">
              <button type="button" data-ink onClick={() => go(0)} className={`${linkClass} ${ink}`}>
                Home
              </button>

              <div
                ref={dropdownRef}
                className="relative pointer-events-auto"
                onMouseEnter={() => {
                  if (closeTimer.current) clearTimeout(closeTimer.current);
                  setDivisionsOpen(true);
                }}
                onMouseLeave={() => {
                  closeTimer.current = setTimeout(() => setDivisionsOpen(false), 160);
                }}
              >
                <button
                  type="button"
                  data-ink
                  onClick={() => setDivisionsOpen((v) => !v)}
                  aria-expanded={divisionsOpen}
                  aria-haspopup="true"
                  className={`flex items-center justify-center gap-1 ${linkClass} ${ink}`}
                >
                  Divisions
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${divisionsOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {divisionsPanel}
              </div>
            </div>

            {/* Logo */}
            <button
              type="button"
              data-ink
              onClick={() => go(0)}
              aria-label="Four Lines Industries — home"
              className={`group pointer-events-auto col-start-2 lg:mx-[2.5vw] xl:mx-[3.5vw] flex items-center gap-3 xl:gap-3.5 cursor-pointer transition-opacity duration-300 hover:opacity-80 ${FOCUS_RING}`}
            >
              {/* Emblem trimmed to its visible edges (fourline_emblem.png), sized to
                  the mock: about 40px tall on large screens. */}
              <span className="relative h-[30px] lg:h-[34px] xl:h-10 aspect-[376/279] shrink-0">
                <Image src="/fourline_emblem.png" alt="" fill sizes="56px" className="object-contain" priority />
              </span>
              <span className="font-handel text-lg xl:text-[19px] tracking-[-0.02em] uppercase whitespace-nowrap transition-colors duration-300 text-[#1d4ed8] group-data-on-card:text-white">
                Four Lines
              </span>
            </button>

            <div className="hidden lg:flex items-center justify-start min-w-0">
              <button type="button" data-ink onClick={() => go("#overview")} className={`${linkClass} ${ink}`}>
                About
              </button>
              <button
                ref={contactRef}
                type="button"
                data-ink
                onClick={() => go("#contact")}
                className={`${linkClass} ${ink}`}
              >
                Contact
              </button>
            </div>
          </div>

          {/* RIGHT: search (placeholder until the site has search) */}
          <button
            type="button"
            data-ink
            aria-label="Search"
            className={`p-2 -mr-2 cursor-pointer hover:opacity-70 ${ink} ${FOCUS_RING}`}
          >
            <Search className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* ── Side menu (behind the menu button) ── */}
      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        } ${push ? "lg:pointer-events-none" : ""}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-slate-900/30 backdrop-blur-[2px] lg:bg-slate-900/10 lg:backdrop-blur-none cursor-default ${
            push ? "lg:hidden" : ""
          }`}
        />
        <aside
          id="site-menu"
          aria-label="Site menu"
          data-lenis-prevent
          className={`pointer-events-auto absolute left-0 top-0 h-full w-[min(380px,88vw)] lg:w-(--menu-w) bg-white shadow-2xl lg:shadow-[10px_0_28px_-14px_rgba(15,23,42,0.28)] lg:border-r lg:border-slate-200/70 flex flex-col overflow-y-auto transition-transform duration-400 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Desktop: the hero sidebar design. A narrow white column with a
              soft right edge; close button where the menu button was, the
              division list in the middle, actions and the UAE note at the foot. */}
          <div className="hidden lg:flex flex-col min-h-full">
            <div className="flex items-center h-20 xl:h-24 px-10 shrink-0">
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className={`p-2 -ml-2 text-[#1b2a5e] hover:opacity-70 cursor-pointer ${FOCUS_RING}`}
              >
                <X className="w-6 h-6" strokeWidth={2.25} aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Divisions"
              className="flex-1 flex flex-col justify-center gap-8 xl:gap-[30px] px-8 xl:px-10 font-secondary text-[13px] xl:text-[15px] uppercase"
            >
              {DIVISIONS.map((d) => {
                const current = d.id === divisionId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => {
                      setMenuOpen(false);
                      pickDivision(d.id);
                    }}
                    aria-current={current ? "true" : undefined}
                    className={`group relative w-fit pb-1.5 text-left cursor-pointer select-none transition-colors duration-300 ${FOCUS_RING} ${
                      current ? "text-[#0f172a] font-black" : "text-[#64748b] hover:text-[#0f172a] font-bold"
                    }`}
                  >
                    <span className="block transition-transform duration-200 group-hover:translate-x-0.5">
                      {d.shortName}
                    </span>
                    {current && (
                      <span
                        className="absolute bottom-0 left-0 w-full h-[3px] rounded-full shadow-sm"
                        style={{ backgroundColor: BLUE }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => go("#contact")}
                className={`group relative w-fit pb-1.5 text-left font-bold text-[#64748b] hover:text-[#0f172a] cursor-pointer select-none transition-colors duration-300 ${FOCUS_RING}`}
              >
                <span className="block transition-transform duration-200 group-hover:translate-x-0.5">CONTACT US</span>
              </button>
            </nav>

            <div className="px-8 xl:px-10 pb-8 shrink-0 space-y-6">
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => go("#contact")}
                  className={`h-10 w-full px-3 rounded-full! text-white font-secondary text-[12px] xl:text-[13px] font-semibold cursor-pointer transition-[filter] hover:brightness-110 ${FOCUS_RING}`}
                  style={{ backgroundColor: BLUE }}
                >
                  Request a Quote
                </button>
                <button
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => go("#contact")}
                  className={`h-10 w-full px-3 rounded-full! border-[1.5px] font-secondary text-[12px] xl:text-[13px] font-semibold cursor-pointer transition-colors hover:bg-blue-50 ${FOCUS_RING}`}
                  style={{ borderColor: BLUE, color: BLUE }}
                >
                  Sales Enquiry
                </button>
              </div>

              <div className="font-tertiary text-[10px] leading-snug text-slate-500">
                <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                  {/* UAE flag */}
                  <svg viewBox="0 0 12 6" className="w-4 h-2 shrink-0" aria-hidden="true">
                    <rect width="12" height="2" y="0" fill="#00732f" />
                    <rect width="12" height="2" y="2" fill="#ffffff" />
                    <rect width="12" height="2" y="4" fill="#000000" />
                    <rect width="3" height="6" fill="#ff0000" />
                  </svg>
                  UAE
                </span>
                <span className="mt-1 block">
                  &copy; {new Date().getFullYear()} Four Lines Industries LLC. All rights reserved.
                </span>
              </div>
            </div>
          </div>

          {/* Phones and tablets: the full menu. */}
          <div className="lg:hidden flex flex-col min-h-full">
            <div className="flex items-center justify-between h-16 lg:h-20 px-5 border-b border-slate-100 shrink-0">
              <span className="flex items-center gap-2.5">
                <span className="relative h-7 aspect-[376/279]">
                  <Image src="/fourline_emblem.png" alt="" fill sizes="40px" className="object-contain" />
                </span>
                <span className="font-handel text-lg uppercase" style={{ color: BLUE }}>
                  Four Lines
                </span>
              </span>
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className={`p-2 -mr-2 text-slate-700 cursor-pointer ${FOCUS_RING}`}
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 py-6 space-y-8 flex-1">
              <ul className="space-y-1">
                {[
                  { label: "Home", target: 0 as number | string },
                  { label: "About", target: "#overview" },
                  { label: "Products", target: "#products" },
                  { label: "Contact", target: "#contact" },
                ].map((l) => (
                  <li key={l.label}>
                    <button
                      type="button"
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={() => go(l.target)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg font-handel text-base uppercase tracking-[0.04em] text-slate-800 hover:bg-slate-50 cursor-pointer ${FOCUS_RING}`}
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>

              <div>
                <p className="px-3 pb-2 font-secondary text-[10px] font-extrabold uppercase tracking-[0.25em] text-slate-400">
                  Divisions
                </p>
                <ul className="space-y-1">
                  {DIVISIONS.map((d) => {
                    const current = d.id === divisionId;
                    return (
                      <li key={d.id}>
                        <button
                          type="button"
                          tabIndex={menuOpen ? 0 : -1}
                          onClick={() => {
                            setMenuOpen(false);
                            pickDivision(d.id);
                          }}
                          aria-current={current ? "true" : undefined}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left cursor-pointer ${FOCUS_RING} ${
                            current ? "bg-slate-50" : "hover:bg-slate-50"
                          }`}
                        >
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} aria-hidden="true" />
                          <span className="font-handel text-sm uppercase tracking-[0.04em] text-slate-800">{d.name}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="px-5 pb-8 pt-2 flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => go("#contact")}
                className={`h-10 px-5 rounded-full! text-white font-secondary text-[13px] font-semibold cursor-pointer ${FOCUS_RING}`}
                style={{ backgroundColor: BLUE }}
              >
                Request a Quote
              </button>
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => go("#contact")}
                className={`h-10 px-5 rounded-full! border-[1.5px] font-secondary text-[13px] font-semibold cursor-pointer ${FOCUS_RING}`}
                style={{ borderColor: BLUE, color: BLUE }}
              >
                Sales Enquiry
              </button>
            </div>

            <div className="px-5 pb-6 font-tertiary text-[10px] leading-snug text-slate-500 shrink-0">
              <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                {/* UAE flag */}
                <svg viewBox="0 0 12 6" className="w-4 h-2 shrink-0" aria-hidden="true">
                  <rect width="12" height="2" y="0" fill="#00732f" />
                  <rect width="12" height="2" y="2" fill="#ffffff" />
                  <rect width="12" height="2" y="4" fill="#000000" />
                  <rect width="3" height="6" fill="#ff0000" />
                </svg>
                UAE
              </span>
              <span className="mt-1 block">
                &copy; {new Date().getFullYear()} Four Lines Industries LLC. All rights reserved.
              </span>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
