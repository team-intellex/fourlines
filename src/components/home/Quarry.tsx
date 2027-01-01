"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ABOUT } from "@/lib/about";
import { GUTTER, useMotion } from "@/components/home/motion";

const HEADING = "font-display font-normal uppercase leading-[1.02] tracking-[-0.01em] text-[clamp(38px,7.4cqw,132px)]";

/** Drawn twice, dark on the page and white in the picture, so each letter changes colour as the picture passes it. */
const Heading = ({ className = "" }: { className?: string }) => (
  <span className={`absolute inset-x-0 top-24 block lg:top-[clamp(96px,13svh,150px)] ${GUTTER} ${HEADING} ${className}`}>
    <span className="block">Made for</span>
    <span className="block">hard roads</span>
  </span>
);

/**
 * The client's quarry picture as a full-screen background. It is first seen
 * through the site's tilted square, which turns and grows until the picture
 * fills the screen.
 *
 * --s (size) and --r (turn) drive the square; the picture inside is turned and
 * scaled back by the same amount, so it stays still. The defaults are the
 * finished state, which is what visitors without animation get.
 */
export default function Quarry() {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (root) => {
    const q = gsap.utils.selector(root);
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top 70%", end: "bottom bottom", scrub: 0.4 },
      })
      .fromTo(q("[data-window]"), { "--s": 0.16, "--r": "-58deg" }, { "--s": 0.3, "--r": "-28deg", duration: 4 }, 0)
      .to(q("[data-window]"), { "--s": 1, "--r": "-14deg", duration: 4, ease: "power2.in" }, 4)
      .fromTo(q("[data-picture]"), { scale: 1.12 }, { scale: 1, duration: 8 }, 0)
      .from(q("[data-info]"), { opacity: 0, y: 40, duration: 1.2, stagger: 0.35 }, 7.4)
      .to({}, { duration: 1 });
  });

  return (
    <section ref={ref} aria-labelledby="quarry-title" className="relative h-[200vh] bg-white text-[#0a1230] lg:h-[240vh] motion-reduce:h-auto lg:motion-reduce:h-auto">
      <h2 id="quarry-title" className="sr-only">
        Made for hard roads
      </h2>
      {/* Tells the menu bar when the picture is behind it. */}
      <div data-nav-dark="" aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[118vh] motion-reduce:h-full" />

      <div className="sticky top-0 h-lvh min-h-[600px] overflow-hidden [container-type:size]">
        <div aria-hidden="true">
          <Heading />
        </div>

        <div
          data-window
          className="absolute left-1/2 top-1/2 aspect-square w-[160cqmax] overflow-hidden rounded-[15%]"
          style={{ ["--s" as string]: 1, ["--r" as string]: "-14deg", transform: "translate(-50%, -50%) rotate(var(--r)) scale(var(--s))" }}
        >
          <div
            className="absolute left-1/2 top-1/2 h-[100cqh] w-[100cqw] text-white"
            style={{ transform: "translate(-50%, -50%) scale(calc(1 / var(--s))) rotate(calc(-1 * var(--r)))" }}
          >
            <div data-picture className="absolute -inset-[2px]">
              <Image
                src="/images/home-tipper-quarry-4k.webp"
                alt="White Four Lines tipper trailer raising dust in a quarry at sunset"
                fill
                sizes="max(100vw, 168vh)"
                className="object-cover object-[36%_50%] lg:object-center"
              />
            </div>
            <div className="absolute -inset-[2px] bg-[linear-gradient(to_bottom,rgba(10,18,48,0.55),transparent_42%,transparent_55%,rgba(10,18,48,0.88))]" />
            <div aria-hidden="true">
              <Heading />
            </div>
          </div>
        </div>

        {/* The picture fills the screen with the phone's address bar away; the text stays clear of the bar when it is there. */}
        <div className={`absolute inset-x-0 bottom-[calc(2rem+100lvh-100svh)] text-white lg:bottom-[calc(3rem+100lvh-100svh)] ${GUTTER}`}>
          <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <div data-info className="max-w-[440px]">
              <p className="text-base leading-relaxed lg:text-xl lg:leading-relaxed">Our tipper bodies are built for quarries, dust and heat, load after load.</p>
              <Link
                href="/products/mobility/tipper-truck-bodies"
                className="group mt-5 inline-flex h-14 items-center gap-4 rounded-full bg-white px-7 text-[15px] font-semibold text-[#0a1230] transition-colors hover:bg-brand hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1230]"
              >
                See tipper bodies
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
            <dl data-info className="grid grid-cols-3 gap-4 lg:gap-12">
              {ABOUT.facts.map((f) => (
                <div key={f.value} className="flex min-w-0 flex-col border-t border-white/40 pt-3 lg:w-[150px] lg:pt-4">
                  <dt className="order-2 mt-1.5 text-[13px] leading-snug text-white/85 lg:text-[15px]">{f.label}</dt>
                  <dd className="font-display text-[26px] leading-none lg:text-[44px]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
