"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import gsap from "gsap";
import { LIVE } from "@/lib/site";
import { scrollToTarget } from "@/components/LenisProvider";
import { GUTTER, HERO_TURN, rideScroll, useMotion } from "@/components/home/motion";

/**
 * Full-screen background film. Put the file in public/ and its path here
 * (e.g. "/videos/hero.mp4"); until then test addresses show a play-button placeholder.
 */
const HERO_VIDEO = "";

const HEADLINE = [
  { text: "Engineered solutions for" },
  { text: "demanding industries." },
];

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (root) => {
    const q = gsap.utils.selector(root);
    const riding = rideScroll(root, [
      [q("[data-shape]")[0], { transform: ["rotate(0deg) scale(1)", `rotate(${HERO_TURN.rotate}deg) scale(${HERO_TURN.scale})`] }],
      [q("[data-copy]")[0], { transform: ["translateY(0%)", "translateY(-45%)"], opacity: [1, 0] }],
      [q("[data-play]")[0], { transform: ["translateY(0px)", "translateY(160px)"], opacity: [1, 0] }],
    ]);
    if (riding) return riding;
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      })
      .to(q("[data-shape]"), HERO_TURN, 0)
      .to(q("[data-copy]"), { yPercent: -45, opacity: 0 }, 0)
      .to(q("[data-play]"), { y: 160, opacity: 0 }, 0);
  });

  return (
    <section
      ref={ref}
      data-nav-dark=""
      className="relative isolate h-svh min-h-[600px] w-full overflow-hidden bg-[#050b1f] text-white"
    >
      {/* Tells the navbar the whole hero is dark, so its links stay white. */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect data-hero-card="" width="100%" height="100%" fill="#050b1f" />
      </svg>

      {HERO_VIDEO ? (
        <video className="absolute inset-0 h-full w-full object-cover" src={HERO_VIDEO} autoPlay muted loop playsInline aria-hidden="true" />
      ) : (
        <div className="absolute inset-0 -rotate-[13deg]" aria-hidden="true">
          <div
            data-shape
            className="absolute left-[45%] top-[6%] will-change-transform aspect-square w-[max(95cqw,95vh)] rounded-[15%]"
            style={{ background: "linear-gradient(150deg, #1d3a78 0%, #14264f 42%, #0b1430 100%)" }}
          />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050b1f]/60 to-transparent" aria-hidden="true" />

      {!HERO_VIDEO && !LIVE && (
        <div data-play className="absolute left-1/2 top-[30%] -translate-x-1/2 text-center lg:left-[79.5%] lg:top-[29%]">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/50 lg:h-28 lg:w-28">
            <Play className="ml-1 h-7 w-7 fill-white" strokeWidth={0} aria-hidden="true" />
          </span>
          <span className="mt-5 block whitespace-nowrap text-sm text-white/75">Your video plays full screen here</span>
        </div>
      )}

      <div data-copy className={`absolute inset-x-0 bottom-28 lg:bottom-16 ${GUTTER}`}>
        <h1 className="font-display font-normal uppercase leading-[1.04] tracking-[-0.01em] text-[clamp(min(36px,9.2cqw),5.2cqw,90px)]">
          {HEADLINE.map((line, i) => (
            <span key={line.text} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <span className={"line-rise block"} style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
                {line.text}
              </span>
            </span>
          ))}
        </h1>
        <div className="line-rise-soft mt-8 flex flex-wrap gap-3 lg:mt-10" style={{ animationDelay: "0.55s" }}>
          <button
            type="button"
            onClick={() => scrollToTarget("#home-divisions")}
            className="group inline-flex h-14 cursor-pointer items-center gap-4 rounded-full bg-brand px-7 text-[15px] font-semibold transition-colors hover:bg-white hover:text-[#0a1230] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Explore divisions
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </button>
          <Link
            href="/contact"
            className="inline-flex h-14 items-center rounded-full border border-white/50 px-7 text-[15px] font-semibold transition-colors hover:bg-white hover:text-[#0a1230] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Request a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
