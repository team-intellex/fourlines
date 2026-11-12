"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import {
  DIVISIONS,
  DIVISION_BY_ID,
  DIVISION_EVENT,
  isDivisionId,
  selectDivision,
  type DivisionId,
} from "@/lib/divisions";
import { scrollToTarget } from "@/components/LenisProvider";

/** Pick a division: the hero switches to it and the sections below follow.
 *  Picking from further down the page brings the visitor back to the hero. */
function pickDivision(id: DivisionId) {
  selectDivision(id);
  scrollToTarget(0);
}

interface NavLink {
  label: string;
  href: string;
  /** CSS selector of the page section this link represents; the link is
   *  highlighted while that section is in the middle of the viewport. */
  section?: string;
}

/** Centre links. They point at the division sections below the hero; the
 *  ones marked "#" are placeholders until their sections exist. */
const NAV_LINKS: NavLink[] = [
  { label: "Overview", href: "#overview", section: 'section[aria-roledescription="carousel"], #overview' },
  { label: "Products", href: "#products", section: "#products" },
  { label: "Applications", href: "#" },
  { label: "Services", href: "#divisions", section: "#divisions" },
  { label: "Case Studies", href: "#" },
];

const BLUE = "#1d4ed8";
const BLUE_DEEP = "#1e40af";

const FOCUS_RING =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1d4ed8]/50";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [divisionId, setDivisionId] = useState<DivisionId>("mobility");
  const division = DIVISION_BY_ID[divisionId].shortName;
  const [activeLabel, setActiveLabel] = useState<string>("Overview");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // The division label mirrors the hero's active slide.
  useEffect(() => {
    const onDivision = (e: Event) => {
      const id = (e as CustomEvent<unknown>).detail;
      if (isDivisionId(id)) setDivisionId(id);
    };
    window.addEventListener(DIVISION_EVENT, onDivision);
    return () => window.removeEventListener(DIVISION_EVENT, onDivision);
  }, []);

  // Highlight the link whose section currently crosses the middle of the viewport.
  useEffect(() => {
    const tracked = NAV_LINKS.filter((l) => l.section) as Required<NavLink>[];
    const targets = tracked.flatMap((l) =>
      [...document.querySelectorAll<HTMLElement>(l.section)].map((el) => ({ label: l.label, el }))
    );
    if (!targets.length) return;

    const visible = new Map<HTMLElement, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) visible.set(el, entry.intersectionRatio);
          else visible.delete(el);
        }
        if (visible.size) {
          const [bestEl] = [...visible.entries()].sort((a, b) => b[1] - a[1])[0];
          const best = targets.find((t) => t.el === bestEl)?.label;
          if (best) setActiveLabel(best);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.01, 0.25, 0.5, 1] }
    );
    targets.forEach((t) => observer.observe(t.el));
    return () => observer.disconnect();
    // The sections below the hero change with the division, so re-observe.
  }, [divisionId]);

  // Close mobile menu on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close menus on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 180);
  };

  const pill = `inline-flex items-center justify-center rounded-full font-secondary text-[13px] font-semibold tracking-tight whitespace-nowrap transition-all duration-200 ${FOCUS_RING}`;
  const pillSolid = `${pill} h-10 px-5 text-white shadow-[0_6px_16px_rgba(29,78,216,0.28)] hover:-translate-y-px hover:shadow-[0_10px_22px_rgba(29,78,216,0.34)] active:translate-y-0 active:shadow-[0_3px_10px_rgba(29,78,216,0.28)]`;
  const pillOutline = `${pill} h-10 px-5 border-[1.5px] hover:bg-blue-50 active:bg-blue-100`;
  const pillLang = `${pill} h-10 pl-4 pr-3 gap-1.5 border border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50 cursor-pointer`;

  // A render helper, not a component: a nested component would remount on
  // every Navbar render and replay the swap animation on each scroll tick.
  const divisionLabel = (className = "") => (
    <span
      className={`font-secondary text-[11px] font-extrabold uppercase tracking-[0.08em] leading-[1.15] flex flex-col ${className}`}
      style={{ color: BLUE }}
    >
      {/* keyed so a new name re-mounts and plays the swap animation */}
      <span key={division} className="nav-swap inline-block">
        {division}
      </span>
      <span>DIVISION</span>
    </span>
  );

  return (
    <nav
      aria-label="Primary"
      className={`fixed inset-x-0 top-0 z-50 bg-white text-slate-700 transition-shadow duration-300 ${
        scrolled || isOpen
          ? "shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
          : "shadow-[0_1px_0_rgba(15,23,42,0.06)]"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 xl:px-8">
        <div
          className={`flex items-center justify-between gap-6 transition-[height] duration-300 ${
            scrolled ? "h-[60px] xl:h-16" : "h-[68px] xl:h-[76px]"
          }`}
        >

          {/* ── LEFT: brand lockup | division switcher ── */}
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              className={`flex items-center gap-2.5 group shrink-0 rounded-md ${FOCUS_RING}`}
              onClick={() => setIsOpen(false)}
              aria-label="Four Lines Industries — home"
            >
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/bg_fourline_icon.png"
                  alt=""
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <div className="font-primary font-bold text-[15px] sm:text-base tracking-tight uppercase flex flex-col leading-none pt-0.5">
                <span style={{ color: BLUE }}>FOUR LINES</span>
                <span
                  className="font-secondary text-[0.45rem] sm:text-[0.5rem] font-bold tracking-[0.32em] mt-0.5"
                  style={{ color: `${BLUE}bf` }}
                >
                  INDUSTRIES
                </span>
              </div>
            </Link>

            {/* Division switcher (label mirrors the hero, menu lists all four) */}
            <div
              ref={dropdownRef}
              className="relative hidden sm:block ml-4 pl-4 mr-2 border-l border-slate-200"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                aria-label={`${division} division — open divisions menu`}
                className={`flex items-center gap-1.5 cursor-pointer select-none text-left group rounded-md py-1 ${FOCUS_RING}`}
              >
                {divisionLabel()}
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-transform duration-300 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Hover bridge + menu */}
              <div
                className={`absolute left-0 top-full pt-3 w-72 transition-all duration-200 origin-top-left z-50 ${
                  dropdownOpen
                    ? "opacity-100 scale-100 visible translate-y-0"
                    : "opacity-0 scale-95 invisible -translate-y-1 pointer-events-none"
                }`}
              >
                <div className="rounded-2xl bg-white shadow-[0_20px_50px_rgba(15,23,42,0.16)] ring-1 ring-slate-200 p-2 overflow-hidden">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1">
                    <span className="font-secondary text-[10px] font-extrabold uppercase tracking-[0.25em] text-slate-400">
                      Four Lines Divisions
                    </span>
                  </div>

                  {DIVISIONS.map((d) => {
                    const isCurrent = d.id === divisionId;
                    return (
                      <button
                        type="button"
                        key={d.id}
                        onClick={() => {
                          setDropdownOpen(false);
                          pickDivision(d.id);
                        }}
                        aria-current={isCurrent ? "true" : undefined}
                        className={`group/item w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-secondary font-bold tracking-wider uppercase transition-all cursor-pointer ${FOCUS_RING} ${
                          isCurrent
                            ? "bg-blue-50 text-slate-900"
                            : "text-slate-700 hover:text-slate-900 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex flex-col text-left">
                          <span className="flex items-center gap-2">
                            {d.name}
                            {isCurrent && (
                              <span
                                className="inline-block w-1.5 h-1.5 rounded-full"
                                style={{ backgroundColor: BLUE }}
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <span className="font-tertiary text-[10px] font-normal normal-case text-slate-500 tracking-normal">
                            {d.menuDescription}
                          </span>
                        </div>
                        <ArrowRight
                          className={`w-3.5 h-3.5 transition-all duration-300 ${
                            isCurrent
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                          }`}
                          style={{ color: BLUE }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* ── CENTRE: section links ── */}
          <div className="hidden xl:flex flex-1 items-center justify-center gap-7 2xl:gap-9 min-w-0">
            {NAV_LINKS.map((link) => {
              const isActive = link.label === activeLabel;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1.5 font-secondary text-[13px] font-medium whitespace-nowrap transition-colors duration-200 rounded-sm ${FOCUS_RING} ${
                    isActive ? "text-slate-900" : "text-slate-500 hover:text-slate-900"
                  } after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-full after:rounded-full after:origin-left after:transition-transform after:duration-300 after:bg-[#1d4ed8] ${
                    isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* ── RIGHT: actions ── */}
          <div className="hidden xl:flex items-center gap-2.5 shrink-0">
            <Link
              href="#contact"
              className={pillSolid}
              style={{ backgroundColor: BLUE }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = BLUE_DEEP)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = BLUE)}
            >
              Request a Quote
            </Link>
            <Link
              href="#contact"
              className={pillOutline}
              style={{ borderColor: BLUE, color: BLUE }}
            >
              Sales Enquiry
            </Link>
            <button type="button" aria-label="Language: English" className={pillLang}>
              EN
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>

          {/* ── MOBILE MENU BUTTON ── */}
          <div className="flex xl:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={isOpen}
              aria-controls="primary-mobile-menu"
              className={`inline-flex items-center justify-center p-2 rounded-md transition-colors cursor-pointer hover:bg-slate-50 ${FOCUS_RING}`}
              style={{ color: BLUE }}
            >
              {isOpen ? <X className="block h-7 w-7" /> : <Menu className="block h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      <div
        id="primary-mobile-menu"
        aria-hidden={!isOpen}
        className={`xl:hidden absolute top-full left-0 w-full transition-all duration-300 ease-in-out origin-top bg-white border-t border-slate-100 shadow-[0_20px_40px_rgba(15,23,42,0.12)] ${
          isOpen ? "opacity-100 scale-y-100 visible" : "opacity-0 scale-y-0 invisible"
        }`}
      >
        <div className="px-5 py-5 space-y-5 max-h-[calc(100dvh-5rem)] overflow-y-auto">
          {/* Division on stage — the switcher is hidden on the narrowest screens */}
          <div className="sm:hidden flex items-center justify-between px-3 pb-4 border-b border-slate-100">
            <span className="text-[10px] font-secondary font-extrabold uppercase tracking-[0.25em] text-slate-400">
              On stage
            </span>
            {divisionLabel("!flex-row gap-1")}
          </div>

          <div className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = link.label === activeLabel;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-[15px] font-secondary font-medium transition-colors ${FOCUS_RING} ${
                    isActive ? "bg-blue-50 text-slate-900" : "text-slate-700 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: BLUE }} aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </div>

          <div>
            <div className="px-3 pb-2 text-[10px] font-secondary font-extrabold uppercase tracking-[0.25em] text-slate-400">
              Divisions
            </div>
            <div className="space-y-1">
              {DIVISIONS.map((d) => (
                <button
                  type="button"
                  key={d.id}
                  onClick={() => {
                    setIsOpen(false);
                    pickDivision(d.id);
                  }}
                  aria-current={d.id === divisionId ? "true" : undefined}
                  className={`w-full text-left flex items-center justify-between px-3 py-2 rounded-lg text-xs font-secondary font-bold uppercase tracking-wider transition-colors cursor-pointer ${FOCUS_RING} ${
                    d.id === divisionId
                      ? "bg-blue-50 text-slate-900"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {d.name}
                  {d.id === divisionId && (
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: BLUE }} aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className={pillSolid}
              style={{ backgroundColor: BLUE }}
            >
              Request a Quote
            </Link>
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className={pillOutline}
              style={{ borderColor: BLUE, color: BLUE }}
            >
              Sales Enquiry
            </Link>
            <button type="button" aria-label="Language: English" className={pillLang}>
              EN
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
