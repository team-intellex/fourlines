"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";

/** Event the hero dispatches whenever its active division changes. */
export const DIVISION_EVENT = "fourlines:division";

interface DivisionLink {
  label: string;
  href: string;
  description: string;
}

const DIVISION_LINKS: DivisionLink[] = [
  {
    label: "Storage & Process",
    href: "#divisions",
    description: "Custom tanks, fuel stations & skids",
  },
  {
    label: "Mobility",
    href: "#divisions",
    description: "Tank trailers, tippers & heavy transport",
  },
  {
    label: "Enclosure & Systems",
    href: "#divisions",
    description: "Acoustic modular generator enclosures",
  },
  {
    label: "Rental & Service",
    href: "#divisions",
    description: "ISO tanks, fleet rental & equipment",
  },
];

/** Centre links. Anchors point at the sections that exist on the home page;
 *  the two marked "#" are placeholders until their pages exist. */
const NAV_LINKS = [
  { label: "Overview", href: "/" },
  { label: "Products", href: "#divisions" },
  { label: "Applications", href: "#" },
  { label: "Services", href: "#about" },
  { label: "Case Studies", href: "#" },
];

const BLUE = "#1d4ed8";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [division, setDivision] = useState("MOBILITY");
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
      const name = (e as CustomEvent<string>).detail;
      if (typeof name === "string" && name) setDivision(name);
    };
    window.addEventListener(DIVISION_EVENT, onDivision);
    return () => window.removeEventListener(DIVISION_EVENT, onDivision);
  }, []);

  // Close mobile menu on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close dropdown on outside click or escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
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

  const pill =
    "inline-flex items-center justify-center rounded-full font-secondary text-[13px] font-semibold tracking-tight whitespace-nowrap transition-colors duration-200";

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 bg-white text-slate-700 transition-shadow duration-300 ${
        scrolled || isOpen
          ? "shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
          : "shadow-[0_1px_0_rgba(15,23,42,0.06)]"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 xl:px-8">
        <div className="flex items-center justify-between gap-6 h-[68px] xl:h-[76px]">

          {/* ── LEFT: brand lockup | division switcher ── */}
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 group shrink-0"
              onClick={() => setIsOpen(false)}
            >
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/bg_fourline_icon.png"
                  alt="Four Lines Icon"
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
                className="flex items-center gap-1.5 cursor-pointer select-none text-left group"
              >
                <span
                  className="font-secondary text-[11px] font-extrabold uppercase tracking-[0.08em] leading-[1.15] flex flex-col"
                  style={{ color: BLUE }}
                >
                  <span className="transition-opacity duration-300">{division}</span>
                  <span>DIVISION</span>
                </span>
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

                  {DIVISION_LINKS.map((sublink) => (
                    <Link
                      key={sublink.label}
                      href={sublink.href}
                      onClick={() => setDropdownOpen(false)}
                      className="group/item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-secondary font-bold tracking-wider uppercase text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      <div className="flex flex-col text-left">
                        <span>{sublink.label}</span>
                        <span className="font-tertiary text-[10px] font-normal normal-case text-slate-500 tracking-normal">
                          {sublink.description}
                        </span>
                      </div>
                      <ArrowRight
                        className="w-3.5 h-3.5 opacity-0 -translate-x-2 transition-all duration-300 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                        style={{ color: BLUE }}
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── CENTRE: section links ── */}
          <div className="hidden xl:flex flex-1 items-center justify-center gap-7 2xl:gap-9 min-w-0">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-secondary text-[13px] font-medium text-slate-500 hover:text-slate-900 transition-colors duration-200 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* ── RIGHT: actions ── */}
          <div className="hidden xl:flex items-center gap-2.5 shrink-0">
            <Link
              href="#contact"
              className={`${pill} h-10 px-5 text-white hover:brightness-110`}
              style={{ backgroundColor: BLUE }}
            >
              Request a Quote
            </Link>
            <Link
              href="#contact"
              className={`${pill} h-10 px-5 border-[1.5px] hover:bg-blue-50`}
              style={{ borderColor: BLUE, color: BLUE }}
            >
              Sales Enquiry
            </Link>
            <button
              type="button"
              aria-label="Language: English"
              className={`${pill} h-10 pl-4 pr-3 gap-1.5 border border-slate-300 text-slate-700 hover:border-slate-400 cursor-pointer`}
            >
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
              className="inline-flex items-center justify-center p-2 rounded-md focus:outline-none transition-colors cursor-pointer"
              style={{ color: BLUE }}
            >
              {isOpen ? <X className="block h-7 w-7" /> : <Menu className="block h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      <div
        className={`xl:hidden absolute top-full left-0 w-full transition-all duration-300 ease-in-out origin-top bg-white border-t border-slate-100 shadow-[0_20px_40px_rgba(15,23,42,0.12)] ${
          isOpen ? "opacity-100 scale-y-100 visible" : "opacity-0 scale-y-0 invisible"
        }`}
      >
        <div className="px-5 py-5 space-y-5 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-[15px] font-secondary font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div>
            <div className="px-3 pb-2 text-[10px] font-secondary font-extrabold uppercase tracking-[0.25em] text-slate-400">
              Divisions
            </div>
            <div className="space-y-1">
              {DIVISION_LINKS.map((sublink) => (
                <Link
                  key={sublink.label}
                  href={sublink.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg text-xs font-secondary font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                >
                  {sublink.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className={`${pill} h-10 px-5 text-white`}
              style={{ backgroundColor: BLUE }}
            >
              Request a Quote
            </Link>
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className={`${pill} h-10 px-5 border-[1.5px]`}
              style={{ borderColor: BLUE, color: BLUE }}
            >
              Sales Enquiry
            </Link>
            <button
              type="button"
              aria-label="Language: English"
              className={`${pill} h-10 pl-4 pr-3 gap-1.5 border border-slate-300 text-slate-700`}
            >
              EN
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
