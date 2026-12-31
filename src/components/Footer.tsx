"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { easedFade } from "@/lib/fade";
import { LIVE } from "@/lib/site";
import { DIVISIONS, pageAccent } from "@/lib/divisions";

const BLUE = "var(--color-brand)";
const INK = "#0b1020";
// White at the top, easing into the footer's grey: no line where the page ends.
const FOOTER_BG = `${easedFade("255 255 255", 1, 0, 100)} 0 0 / 100% clamp(180px, 22vw, 320px) no-repeat, #f1f2f4`;

// Brand icons are not in this version of lucide-react.
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14A28.4 28.4 0 0 0 14.64 2C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
  </svg>
);

const SOCIALS = [
  { icon: LinkedInIcon, label: "LinkedIn", href: "https://www.linkedin.com/company/four-lines-industries-l-l-c/" },
  { icon: InstagramIcon, label: "Instagram", href: "https://www.instagram.com/fourlinesindustriesllc/" },
  { icon: FacebookIcon, label: "Facebook", href: "https://www.facebook.com/fourlinesuae" },
  { icon: YouTubeIcon, label: "YouTube", href: "https://www.youtube.com/channel/UCJaBcT-Q6bpj5Hdlk9DX0sw" },
];

const FOCUS_RING =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand/50 rounded-sm";

export default function Footer() {
  const pathname = usePathname();
  const wordRef = useRef<HTMLDivElement>(null);

  // The wordmark rises into place as the page ends.
  useEffect(() => {
    const word = wordRef.current;
    const text = word?.querySelector("text");
    if (!word || !text) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(text, {
        attr: { y: 240 },
        ease: "none",
        scrollTrigger: { trigger: word, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <footer className="relative w-full overflow-hidden bg-white text-slate-900" style={pageAccent(pathname)}>
      {/* The grey part, cut flat at the foot of the giant word, with both bottom corners rounded. */}
      <div className="overflow-hidden rounded-b-[clamp(28px,5.5vw,88px)]" style={{ background: FOOTER_BG }}>
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-11 pt-12 lg:pt-[30px] grid grid-cols-2 lg:grid-cols-[minmax(0,36fr)_minmax(0,18fr)_minmax(0,27fr)_minmax(0,20fr)] gap-x-6 gap-y-10 lg:gap-0">
        <div className="min-w-0 col-span-2 max-sm:[container-type:inline-size] lg:col-span-1">
          {/* The header's logo, a little larger; on phones it fills the width. */}
          <Link
            href="/"
            aria-label="Four Lines Industries — home"
            className={`inline-flex items-center gap-3 max-sm:gap-[5.8cqw] transition-opacity duration-300 hover:opacity-80 ${FOCUS_RING}`}
          >
            <span className="relative h-9 max-sm:h-[18cqw] lg:h-10 aspect-[376/279] shrink-0">
              <Image src="/fourline_emblem.png" alt="" fill sizes="(max-width: 639px) 30vw, 56px" className="object-contain" />
            </span>
            <span className="font-handel text-[22px] max-sm:text-[11.02cqw] lg:text-2xl leading-none tracking-[-0.01em] uppercase whitespace-nowrap text-logo">
              Four Lines
            </span>
          </Link>
          <p className="mt-6 font-tertiary text-lg sm:text-xl lg:text-[22px] font-medium leading-snug text-slate-900 max-w-sm lg:max-w-[400px]">
            Four Lines delivers engineered solutions for demanding industries.
          </p>
        </div>

        <nav aria-label="Divisions" className="min-w-0">
          <h2 className="font-tertiary text-sm lg:text-[15px] font-semibold text-slate-900">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {DIVISIONS.map((d) => (
              <li key={d.id}>
                <Link
                  href={`/divisions/${d.id}`}
                  className={`font-tertiary text-sm lg:text-[15px] text-slate-500 hover:text-slate-900 transition-colors cursor-pointer ${FOCUS_RING}`}
                >
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <h2 className="font-tertiary text-sm lg:text-[15px] font-semibold text-slate-900">Follow Four Lines</h2>
          <ul className="mt-4 space-y-3">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className={`inline-flex items-center gap-3 font-tertiary text-sm lg:text-[15px] text-slate-600 hover:text-slate-900 transition-colors ${FOCUS_RING}`}
                >
                  <Icon />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 col-span-2 lg:col-span-1 grid sm:grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-0">
          <Link href="/contact" className={`group block lg:pb-6 lg:border-b border-slate-300 ${FOCUS_RING}`}>
            <span className="flex items-center gap-4">
              <span className="font-tertiary text-xl lg:text-[22px] font-bold" style={{ color: BLUE }}>
                Contact Us
              </span>
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:rotate-45"
                style={{ backgroundColor: BLUE }}
              >
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </span>
            <span className="mt-1 block font-tertiary text-sm text-slate-500">Let&apos;s build a solution</span>
          </Link>
          <Link href="/products" className={`group block lg:pt-6 ${FOCUS_RING}`}>
            <span className="flex items-center gap-4">
              <span className="font-tertiary text-xl lg:text-[22px] font-bold" style={{ color: INK }}>
                Explore Products
              </span>
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:rotate-45"
                style={{ backgroundColor: INK }}
              >
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </span>
            <span className="mt-1 block font-tertiary text-sm text-slate-500">Engineered for industry</span>
          </Link>
        </div>
      </div>

      {/* Giant wordmark, fitted edge to edge; its foot is cut flat. */}
      <div
        ref={wordRef}
        className="relative mt-12 lg:mt-[92px] overflow-hidden"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1000 112" className="block w-full h-auto" preserveAspectRatio="none">
          <text
            x="-6"
            y="119"
            textLength="1012"
            lengthAdjust="spacingAndGlyphs"
            fill={INK}
            style={{ fontFamily: "var(--font-display)", fontSize: 158 }}
          >
            FOUR LINES
          </text>
        </svg>
      </div>
      </div>

      <div className="relative bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-11 py-6 lg:py-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-tertiary text-xs lg:text-[13px] text-slate-500">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>FOUR LINES &copy; {new Date().getFullYear()}</span>
            {/* No texts for these two yet: they wait on test addresses only. */}
            {!LIVE && (
              <>
            <span className="hidden sm:block w-px h-4 bg-slate-300" aria-hidden="true" />
            <a href="#" className={`hover:text-slate-900 transition-colors ${FOCUS_RING}`}>
              Privacy Policy
            </a>
              </>
            )}
            <span className="hidden sm:block w-px h-4 bg-slate-300" aria-hidden="true" />
            <Link href="/policies" className={`hover:text-slate-900 transition-colors ${FOCUS_RING}`}>
              Policies
            </Link>
            {!LIVE && (
              <>
            <span className="hidden sm:block w-px h-4 bg-slate-300" aria-hidden="true" />
            <a href="#" className={`hover:text-slate-900 transition-colors ${FOCUS_RING}`}>
              Terms
            </a>
              </>
            )}
          </div>
          <span>Mobility &bull; Storage &bull; Enclosure &bull; Rental</span>
        </div>
      </div>
    </footer>
  );
}
