"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, Search, ChevronDown, ArrowRight } from "lucide-react";
import {
  DIVISIONS,
  DIVISION_BY_ID,
  DIVISION_EVENT,
  isDivisionId,
  type DivisionId,
} from "@/lib/divisions";
import SiteLink from "@/components/SiteLink";
import { contactPath } from "@/lib/contact";
import { useSiteNav } from "@/lib/useSiteNav";
import { holdPlace } from "@/components/LenisProvider";

/**
 * Top navbar from the design mock (fourlines demo.pdf, page 3): menu button
 * left, HOME · DIVISIONS · logo · ABOUT · CONTACT centred, search right.
 *
 * Clear glass (a blur with barely any tint) over the top of the hero. Each
 * item is one solid colour: white while most of it sits over the dark coloured
 * card, black otherwise (always black on the light Storage card). Further down,
 * the glass takes a light tint, or a dark one with white items over sections
 * marked data-nav-dark. The bar hides on scroll down and returns on scroll up.
 */

const BLUE = "var(--color-brand)";

/** Minimum gap (px) between CONTACT and the hero card's edge. */
const EDGE_CLEARANCE = 20;

/** Points sampled across each navbar item to judge how much of it is over the hero card. */
const SAMPLES = 9;

/** One gap for the whole bar: between neighbouring links, and between the
 *  links and the logo. Every space is the same whatever the label widths. It
 *  grows with the bar (about 120px at 1440px), and --nudge is the small change
 *  that keeps CONTACT off the hero card's edge (see below). */
const GAP = "lg:gap-x-[calc(clamp(28px,14.5cqw-88px,176px)+var(--nudge,0px))]";

const FOCUS_RING =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand/50 rounded-sm";

export default function Navbar() {
  const pathname = usePathname();
  const { goTo, pickDivision } = useSiteNav();
  const [glass, setGlass] = useState<"clear" | "light" | "dark">("clear");
  const [hidden, setHidden] = useState(false);
  // Scrolling caused by the menu resizing the page must not hide the bar.
  const ignoreScrollUntil = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);
  // Desktop menu: it pushes the page and this bar over instead of covering
  // them (see globals.css, html[data-menu-push]).
  const [push, setPush] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const [stageDivision, setStageDivision] = useState<DivisionId>("mobility");
  // The division this page is about: the one on stage on a division page, the
  // one in the address on a product page, none on the home page.
  const [, section, pathDivision] = pathname.split("/");
  const divisionId: DivisionId | null =
    section === "divisions" ? stageDivision : section === "products" && isDivisionId(pathDivision) ? pathDivision : null;

  /** The contact page, with the division this page is about already picked. */
  const contact = contactPath({ division: divisionId });

  const navRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLAnchorElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const placeContactRef = useRef<() => void>(() => {});

  // Hide on the way down, come back on the way up; pick the glass for what's underneath.
  useEffect(() => {
    let turn = window.scrollY; // where the current direction started
    let last = turn;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const barHeight = navRef.current?.offsetHeight ?? 0;
      const overDark = Array.from(document.querySelectorAll("[data-nav-dark]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= barHeight / 2 && r.bottom > barHeight / 2;
      });
      setGlass(y <= 24 ? "clear" : overDark ? "dark" : "light");
      if (performance.now() < ignoreScrollUntil.current) turn = y;
      else if ((y > last) !== (last > turn)) turn = last;
      last = y;
      if (y <= barHeight) setHidden(false);
      else if (y - turn > 12) {
        setHidden(true);
        setDivisionsOpen(false);
      } else if (turn - y > 6) setHidden(false);
    };
    // Once per frame: ScrollTrigger jumps to the top and back within one frame
    // when it re-measures, which must not count as scrolling up.
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  // Follow the division on stage.
  useEffect(() => {
    const onDivision = (e: Event) => {
      const id = (e as CustomEvent<unknown>).detail;
      if (isDivisionId(id)) setStageDivision(id);
    };
    window.addEventListener(DIVISION_EVENT, onDivision);
    return () => window.removeEventListener(DIVISION_EVENT, onDivision);
  }, []);

  const lightCard = section === "divisions" && !!DIVISION_BY_ID[stageDivision].light;
  const onDarkCard = glass === "clear" && !lightCard;

  // Each item is one solid colour: white while most of it is over a dark
  // hero card, black otherwise. Checked every frame while the bar is
  // transparent, so it follows the card as it turns between divisions.
  useEffect(() => {
    const items = () => navRef.current?.querySelectorAll<HTMLElement>("[data-ink]") ?? [];
    if (!onDarkCard) {
      items().forEach((el) => el.toggleAttribute("data-on-card", glass === "dark"));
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
          // (60%+) is over the card. A word straddling the edge stays black —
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
  }, [onDarkCard, glass, pathname]);

  // CONTACT sits where the hero card's edge crosses the bar on some screen
  // sizes. If the edge would cut through the word, move it the shorter way
  // until it is fully on the page or fully on the card, EDGE_CLEARANCE clear.
  // It moves by changing every gap in the bar a little, so they stay equal.
  // The card rests in the same place for every division (a rounded square
  // turned by quarter turns), so this only changes with the viewport.
  useEffect(() => {
    const place = () => {
      const el = contactRef.current;
      if (!el) return;
      const bar = navRef.current;
      if (!bar) return;
      bar.style.removeProperty("--nudge");
      const card = document.querySelector<SVGGeometryElement>("[data-hero-card]");
      const inverse = card?.getScreenCTM()?.inverse();
      if (!card || !inverse || window.innerWidth < 1024) return;

      const range = document.createRange();
      range.selectNodeContents(el);
      const text = range.getBoundingClientRect();
      if (!text.width || text.bottom <= 0) return;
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
      // Two gaps lie between the logo and CONTACT.
      bar.style.setProperty("--nudge", `${Math.round(shift / 2)}px`);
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
  }, [pathname]);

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

  // Push menu: the page narrows beside it and stays scrollable. It closes if the
  // screen drops below desktop.
  useEffect(() => {
    if (document.documentElement.hasAttribute("data-menu-push") !== pushing) {
      ignoreScrollUntil.current = performance.now() + 600;
      holdPlace(500);
    }
    document.documentElement.toggleAttribute("data-menu-push", pushing);
    // The bar's links move with the page: re-place CONTACT once they settle.
    const settle = setTimeout(() => placeContactRef.current(), 450);
    if (!pushing) return () => clearTimeout(settle);
    const check = () => {
      if (window.innerWidth < 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", check);
    return () => {
      clearTimeout(settle);
      window.removeEventListener("resize", check);
    };
  }, [pushing]);

  const openMenu = () => {
    setPush(window.innerWidth >= 1024);
    setMenuOpen(true);
  };

  // The logo's own lettering, a step smaller, so the bar reads as one piece.
  const linkClass = `whitespace-nowrap pointer-events-auto hover:opacity-70 font-handel text-[14px] xl:text-[15px] uppercase leading-none tracking-[0.02em] transition-opacity duration-300 cursor-pointer ${FOCUS_RING}`;

  const go = (target: number | string) => {
    setMenuOpen(false);
    setDivisionsOpen(false);
    goTo(target);
  };

  /** The divisions dropdown panel (interactive bar only). */
  const divisionsPanel = (
    <div
      className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 w-80 transition-all duration-200 ${
        divisionsOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1 pointer-events-none"
      }`}
    >
      <div className="rounded-2xl bg-white shadow-[0_20px_50px_rgba(15,23,42,0.16)] ring-1 ring-slate-200 p-2">
        {DIVISIONS.map((d) => {
          const current = d.id === divisionId;
          return (
            <SiteLink
              key={d.id}
              tabIndex={divisionsOpen ? 0 : -1}
              href={`/divisions/${d.id}`}
              onGo={() => {
                setDivisionsOpen(false);
                pickDivision(d.id);
              }}
              aria-current={current ? "page" : undefined}
              className={`group/item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left cursor-pointer transition-colors ${FOCUS_RING} ${
                current ? "bg-slate-50" : "hover:bg-slate-50"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} aria-hidden="true" />
              <span className="flex-1 min-w-0">
                <span className="block font-handel text-[14px] uppercase tracking-[0.02em] text-[#0a0a0a]">
                  {d.name}
                </span>
                <span className="block mt-0.5 font-tertiary text-[13px] text-slate-500 truncate">{d.menuDescription}</span>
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
            </SiteLink>
          );
        })}
      </div>
    </div>
  );

  /** Item colour: black, or white while most of it is over a dark hero card
   *  (`data-on-card`, set by the effect above). */
  const ink = "transition-[color,opacity] duration-300 text-[#0a0a0a] data-on-card:text-white";

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Primary"
        data-primary-nav=""
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 ${hidden && !menuOpen ? "-translate-y-[160%]" : ""}`}
      >
        {/* The glass, on its own layer: it runs past the bar and fades out, so
            the bar melts into the page with no line under it. (Hiding the bar
            therefore moves it by more than its own height.) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[150%] transition-colors duration-300 [mask-image:linear-gradient(to_bottom,#000_52%,rgb(0_0_0/0.74)_64%,rgb(0_0_0/0.26)_82%,transparent)] ${
            {
              clear: "bg-white/5 backdrop-blur-md",
              light: "bg-white/80 backdrop-blur-xl backdrop-saturate-150",
              dark: "bg-[#050b1f]/50 backdrop-blur-xl backdrop-saturate-150",
            }[glass]
          }`}
        />
        <div className="@container relative flex items-center justify-between h-16 lg:h-20 px-4 sm:px-6 lg:px-10">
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
            <Menu className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
          </button>

          {/* CENTRE: the logo sits at the exact centre of the page; the link
              pairs sit either side of it, all one GAP apart. */}
          <div className={`pointer-events-none absolute inset-0 grid grid-cols-[1fr_auto_1fr] items-center ${GAP}`}>
            <div className={`hidden lg:flex items-center justify-end min-w-0 ${GAP}`}>
              <SiteLink data-ink href="/" onGo={() => go(0)} className={`${linkClass} ${ink}`}>
                Home
              </SiteLink>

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
                  className={`flex items-center justify-center gap-1.5 ${linkClass} ${ink}`}
                >
                  Divisions
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${divisionsOpen ? "rotate-180" : ""}`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
                {divisionsPanel}
              </div>
            </div>

            {/* Logo */}
            <SiteLink
              data-ink
              href="/" onGo={() => go(0)}
              aria-label="Four Lines Industries — home"
              className={`group pointer-events-auto col-start-2 flex items-center gap-2.5 cursor-pointer transition-opacity duration-300 hover:opacity-80 ${FOCUS_RING}`}
            >
              {/* Emblem trimmed to its visible edges (fourline_emblem.png), about
                  twice the height of the wordmark's capitals. */}
              <span className="relative h-7 lg:h-8 aspect-[376/279] shrink-0">
                <Image src="/fourline_emblem.png" alt="" fill sizes="56px" className="object-contain transition-[filter] duration-300 group-data-on-card:brightness-0 group-data-on-card:invert" priority />
              </span>
              <span className="font-handel text-lg lg:text-xl leading-none tracking-[-0.01em] uppercase whitespace-nowrap transition-colors duration-300 text-brand group-data-on-card:text-white">
                Four Lines
              </span>
            </SiteLink>

            <div className={`hidden lg:flex items-center justify-start min-w-0 ${GAP}`}>
              <SiteLink data-ink href="/about" onGo={() => go("/about")} className={`${linkClass} ${ink}`}>
                About
              </SiteLink>
              <SiteLink
                ref={contactRef}
                data-ink
                href={contact} onGo={() => go(contact)}
                className={`${linkClass} ${ink}`}
              >
                Contact
              </SiteLink>
            </div>
          </div>

          {/* RIGHT: search, on the all-products page */}
          <SiteLink
            data-ink
            href="/products"
            onGo={() => go("/products")}
            aria-label="Search products"
            className={`p-2 -mr-2 cursor-pointer hover:opacity-70 ${ink} ${FOCUS_RING}`}
          >
            <Search className="w-[22px] h-[22px]" strokeWidth={1.75} aria-hidden="true" />
          </SiteLink>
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
            <div className="flex items-center h-20 px-10 shrink-0">
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className={`p-2 -ml-2 text-[#0a0a0a] hover:opacity-70 cursor-pointer ${FOCUS_RING}`}
              >
                <X className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Divisions"
              className="flex-1 flex flex-col justify-center gap-8 xl:gap-[30px] px-8 xl:px-10 font-secondary text-[13px] xl:text-[15px] uppercase"
            >
              {DIVISIONS.map((d) => {
                const current = d.id === divisionId;
                return (
                  <SiteLink
                    key={d.id}
                    tabIndex={menuOpen ? 0 : -1}
                    href={`/divisions/${d.id}`}
                    onGo={() => {
                      setMenuOpen(false);
                      pickDivision(d.id);
                    }}
                    aria-current={current ? "page" : undefined}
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
                  </SiteLink>
                );
              })}
              <SiteLink
                tabIndex={menuOpen ? 0 : -1}
                href={contact} onGo={() => go(contact)}
                className={`group relative w-fit pb-1.5 text-left font-bold text-[#64748b] hover:text-[#0f172a] cursor-pointer select-none transition-colors duration-300 ${FOCUS_RING}`}
              >
                <span className="block transition-transform duration-200 group-hover:translate-x-0.5">CONTACT US</span>
              </SiteLink>
            </nav>

            <div className="px-8 xl:px-10 pb-8 shrink-0 space-y-6">
              <div className="flex flex-col gap-2.5">
                <SiteLink
                  tabIndex={menuOpen ? 0 : -1}
                  href={contact} onGo={() => go(contact)}
                  className={`inline-flex h-10 items-center justify-center w-full px-3 rounded-full! text-white font-secondary text-[12px] xl:text-[13px] font-semibold cursor-pointer transition-[filter] hover:brightness-110 ${FOCUS_RING}`}
                  style={{ backgroundColor: BLUE }}
                >
                  Request a Quote
                </SiteLink>
                <SiteLink
                  tabIndex={menuOpen ? 0 : -1}
                  href={contact} onGo={() => go(contact)}
                  className={`inline-flex h-10 items-center justify-center w-full px-3 rounded-full! border-[1.5px] font-secondary text-[12px] xl:text-[13px] font-semibold cursor-pointer transition-colors hover:bg-blue-50 ${FOCUS_RING}`}
                  style={{ borderColor: BLUE, color: BLUE }}
                >
                  Sales Enquiry
                </SiteLink>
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
                  { label: "Home", target: 0 as number | string, href: "/" },
                  { label: "About", target: "/about", href: "/about" },
                  { label: "Products", target: "/products", href: "/products" },
                  { label: "Contact", target: contact, href: contact },
                ].map((l) => (
                  <li key={l.label}>
                    <SiteLink
                      tabIndex={menuOpen ? 0 : -1}
                      href={l.href} onGo={() => go(l.target)}
                      className={`block w-full text-left px-3 py-2.5 rounded-lg font-handel text-[17px] uppercase tracking-[0.02em] text-[#0a0a0a] hover:bg-slate-50 cursor-pointer ${FOCUS_RING}`}
                    >
                      {l.label}
                    </SiteLink>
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
                        <SiteLink
                          tabIndex={menuOpen ? 0 : -1}
                          href={`/divisions/${d.id}`}
                          onGo={() => {
                            setMenuOpen(false);
                            pickDivision(d.id);
                          }}
                          aria-current={current ? "page" : undefined}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left cursor-pointer ${FOCUS_RING} ${
                            current ? "bg-slate-50" : "hover:bg-slate-50"
                          }`}
                        >
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} aria-hidden="true" />
                          <span className="font-handel text-[15px] uppercase tracking-[0.02em] text-[#0a0a0a]">{d.name}</span>
                        </SiteLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="px-5 pb-8 pt-2 flex flex-wrap gap-2.5 shrink-0">
              <SiteLink
                tabIndex={menuOpen ? 0 : -1}
                href={contact} onGo={() => go(contact)}
                className={`inline-flex h-10 items-center justify-center px-5 rounded-full! text-white font-secondary text-[13px] font-semibold cursor-pointer ${FOCUS_RING}`}
                style={{ backgroundColor: BLUE }}
              >
                Request a Quote
              </SiteLink>
              <SiteLink
                tabIndex={menuOpen ? 0 : -1}
                href={contact} onGo={() => go(contact)}
                className={`inline-flex h-10 items-center justify-center px-5 rounded-full! border-[1.5px] font-secondary text-[13px] font-semibold cursor-pointer ${FOCUS_RING}`}
                style={{ borderColor: BLUE, color: BLUE }}
              >
                Sales Enquiry
              </SiteLink>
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
