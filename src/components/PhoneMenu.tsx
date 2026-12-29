"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Search, X } from "lucide-react";
import SiteLink from "@/components/SiteLink";
import type { MORE_PAGES } from "@/lib/pages";
import { DIVISIONS, type DivisionId } from "@/lib/divisions";

const FOCUS_RING = "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";

interface PhoneMenuProps {
  pages: typeof MORE_PAGES;
  open: boolean;
  onClose: () => void;
  /** Close the menu and go to a page (or, for a number, to that scroll position on the home page). */
  onGo: (target: number | string) => void;
  onDivision: (id: DivisionId) => void;
  pathname: string;
  division: DivisionId | null;
  /** The contact page, with the current division picked. */
  contact: string;
  /** Sets the accent colour. */
  style?: React.CSSProperties;
}

/**
 * The full-screen menu on phones and tablets. The site's rounded square opens
 * out of the menu button, turning clockwise, blue first and then white, and
 * the links rise in. The close button, logo and search sit exactly where the
 * bar has them, so the bar seems to stay put.
 */
export default function PhoneMenu({ pages, open, onClose, onGo, onDivision, pathname, division, contact, style }: PhoneMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  // The tiles' pictures load the first time the menu is opened, not with every page.
  const [opened, setOpened] = useState(false);
  if (open && !opened) setOpened(true);

  // Keyboard focus moves into the menu, and back to the button that opened it.
  useEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    if (window.innerWidth >= 1024) return;
    // Safari would otherwise draw a focus ring after a tap.
    const quiet = { preventScroll: true, focusVisible: false } as FocusOptions;
    if (open) menuRef.current?.focus(quiet);
    else document.querySelector<HTMLElement>("[data-menu-button]")?.focus(quiet);
  }, [open]);

  /** Rise in one after another when opening; all leave at once when closing. */
  const rise = `transition-[translate,opacity] motion-reduce:transition-none ${
    open ? "translate-y-0 opacity-100 duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]" : "translate-y-6 opacity-0 duration-150"
  }`;
  const wait = (step: number) => ({ transitionDelay: open ? `${280 + step * 45}ms` : "0ms" });

  const links = [
    { label: "Home", target: 0 as number | string, href: "/", current: pathname === "/" },
    { label: "About", target: "/about", href: "/about", current: pathname === "/about" },
    { label: "Products", target: "/products", href: "/products", current: pathname.startsWith("/products") },
    { label: "Contact", target: contact, href: contact, current: pathname === "/contact" },
  ];

  const square = `absolute left-9 top-8 aspect-square w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-[16%] transition-[scale,rotate] motion-reduce:transition-none ${
    open
      ? "-rotate-[14deg] scale-[4.2] duration-[800ms] ease-[cubic-bezier(0.65,0,0.15,1)]"
      : "-rotate-[104deg] scale-0 duration-[620ms] ease-[cubic-bezier(0.45,0,0.2,1)]"
  }`;

  return (
    <div
      ref={menuRef}
      style={style}
      id="phone-menu"
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      data-lenis-prevent
      className={`fixed inset-0 z-[60] overflow-hidden outline-none transition-[visibility] duration-0 lg:hidden ${
        open ? "visible" : "invisible delay-[680ms] motion-reduce:delay-0"
      }`}
    >
      <span aria-hidden="true" className={`${square} bg-brand ${open ? "" : "delay-[60ms]"}`} />
      <span aria-hidden="true" className={`${square} bg-white ${open ? "delay-[110ms]" : ""}`} />

      <div className="relative flex h-full flex-col overflow-y-auto overscroll-contain text-[#0a0a0a]">
        {/* Same places as in the bar. */}
        <div
          className={`relative flex h-16 shrink-0 items-center justify-between px-4 transition-opacity motion-reduce:transition-none sm:px-6 ${
            open ? "opacity-100 delay-[260ms] duration-300" : "opacity-0 duration-150"
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className={`-ml-2 cursor-pointer p-2 ${FOCUS_RING}`}
          >
            <X className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <SiteLink
            href="/"
            onGo={() => onGo(0)}
            aria-label="Four Lines Industries, home"
            className={`absolute left-1/2 flex -translate-x-1/2 items-center gap-2.5 ${FOCUS_RING}`}
          >
            <span className="relative aspect-[376/279] h-7 shrink-0">
              <Image src="/fourline_emblem.png" alt="" fill sizes="40px" className="object-contain" />
            </span>
            <span className="whitespace-nowrap font-handel text-lg uppercase leading-none tracking-[-0.01em] text-logo">
              Four Lines
            </span>
          </SiteLink>
          <SiteLink href="/products" onGo={() => onGo("/products")} aria-label="Search products" className={`-mr-2 p-2 ${FOCUS_RING}`}>
            <Search className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden="true" />
          </SiteLink>
        </div>

        <div className="flex flex-1 flex-col px-5 pb-6 pt-4 short:pb-4 short:pt-1 sm:px-8 sm:pb-10 sm:pt-10">
          <div className="grid gap-8 short:gap-5 sm:grid-cols-2 sm:gap-12">
            <nav aria-label="Pages">
              <ul>
                {links.map((l, i) => (
                  <li key={l.label} className="relative overflow-hidden">
                    <SiteLink
                      href={l.href}
                      onGo={() => onGo(l.target)}
                      aria-current={l.current ? "page" : undefined}
                      style={wait(i)}
                      className={`flex h-[61px] items-center justify-between font-handel text-[30px] uppercase short:h-12 short:text-[25px] leading-none tracking-[-0.01em] active:text-brand focus:outline-none focus-visible:text-brand sm:h-[102px] sm:text-[44px] ${rise} ${
                        l.current ? "text-brand" : ""
                      }`}
                    >
                      {l.label}
                      <ArrowRight
                        className={`h-5 w-5 ${l.current ? "text-brand" : "text-slate-400"}`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </SiteLink>
                    <span
                      aria-hidden="true"
                      style={wait(i)}
                      className={`absolute inset-x-0 bottom-0 h-px origin-left bg-slate-200 transition-[scale] motion-reduce:transition-none ${
                        open ? "scale-x-100 duration-700 ease-out" : "scale-x-0 duration-150"
                      }`}
                    />
                  </li>
                ))}
              </ul>
              <ul className={`mt-3 flex flex-wrap gap-2 ${rise}`} style={wait(4)}>
                {pages.map((p) => (
                  <li key={p.href}>
                    <SiteLink
                      href={p.href}
                      onGo={() => onGo(p.href)}
                      aria-current={pathname === p.href ? "page" : undefined}
                      className={`inline-flex h-11 items-center rounded-full border px-4 font-tertiary text-[15px] font-medium short:h-10 ${FOCUS_RING} ${
                        pathname === p.href ? "border-brand text-brand" : "border-slate-300"
                      }`}
                    >
                      {p.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Divisions">
              <ul className="grid grid-cols-2 gap-2 sm:gap-3">
                {DIVISIONS.map((d, i) => (
                  <li key={d.id} className={rise} style={wait(3 + i)}>
                    <SiteLink
                      href={`/divisions/${d.id}`}
                      onGo={() => onDivision(d.id)}
                      aria-label={d.name}
                      aria-current={d.id === division ? "page" : undefined}
                      className={`relative isolate block h-[124px] overflow-hidden short:h-[104px] rounded-2xl p-3.5 transition-transform active:scale-[0.98] sm:h-[198px] sm:p-5 ${FOCUS_RING}`}
                      style={{ backgroundColor: d.color, color: d.light ? "#18220a" : "#ffffff" }}
                    >
                      <span className="flex items-center justify-between font-display text-[17px] uppercase leading-none sm:text-[26px]">
                        {d.shortName}
                        {d.id === division && <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`absolute -right-[14%] top-[42%] -z-10 aspect-square w-[78%] rounded-[16%] transition-[rotate] duration-1000 ease-out motion-reduce:transition-none ${
                          d.light ? "bg-white/30" : "bg-white/15"
                        } ${open ? "-rotate-[14deg] delay-[420ms]" : "-rotate-[104deg]"}`}
                      />
                      <span className="absolute bottom-2.5 right-2.5 -z-10 h-[56%] w-[80%]">
                        {opened && (
                          <Image
                            src={d.image}
                            alt=""
                            fill
                            sizes="(max-width: 639px) 40vw, 180px"
                            className="object-contain object-bottom-right"
                          />
                        )}
                      </span>
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className={`mt-auto pt-8 short:pt-5 ${rise}`} style={wait(7)}>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <SiteLink
                href={contact}
                onGo={() => onGo(contact)}
                className={`inline-flex h-[52px] items-center justify-center rounded-full bg-brand font-tertiary text-[15px] font-semibold text-white ${FOCUS_RING}`}
              >
                Request a quote
              </SiteLink>
              <SiteLink
                href={contact}
                onGo={() => onGo(contact)}
                className={`inline-flex h-[52px] items-center justify-center rounded-full border border-slate-300 font-tertiary text-[15px] font-semibold ${FOCUS_RING}`}
              >
                Sales enquiry
              </SiteLink>
            </div>
            <p className="mt-5 flex short:mt-3.5 items-center justify-between font-tertiary text-xs text-slate-500">
              <span>&copy; {new Date().getFullYear()} Four Lines Industries LLC</span>
              <span className="flex items-center gap-1.5">
                <svg viewBox="0 0 12 6" className="h-2 w-4 shrink-0" aria-hidden="true">
                  <rect width="12" height="2" y="0" fill="#00732f" />
                  <rect width="12" height="2" y="2" fill="#ffffff" />
                  <rect width="12" height="2" y="4" fill="#000000" />
                  <rect width="3" height="6" fill="#ff0000" />
                </svg>
                UAE
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
