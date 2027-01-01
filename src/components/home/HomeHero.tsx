"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { scrollToTarget } from "@/components/LenisProvider";
import { GUTTER, rideScroll, useMotion } from "@/components/home/motion";

/**
 * The full-screen background film, in public/videos: a wide one, and a tall one
 * for upright phones. Its first frame is a picture, shown until the film starts.
 */
const TALL = "(orientation: portrait)";

const HEADLINE = [
  { text: "Engineered solutions for" },
  { text: "demanding industries." },
];

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  // Phones only start a film by themselves when it is surely muted. Safari can
  // stop it where it starts over, and an iPhone saving power waits for a touch.
  useEffect(() => {
    const video = film.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    const play = () => {
      if (video.paused && !document.hidden) video.play().catch(() => {});
    };
    const playAgain = () => {
      if (video.currentTime < 0.5) play();
    };
    play();
    video.addEventListener("pause", playAgain);
    video.addEventListener("seeked", playAgain);
    document.addEventListener("visibilitychange", play);
    window.addEventListener("touchend", play, { once: true, passive: true });
    return () => {
      video.removeEventListener("pause", playAgain);
      video.removeEventListener("seeked", playAgain);
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("touchend", play);
    };
  }, []);

  useMotion(ref, (root) => {
    const q = gsap.utils.selector(root);
    const riding = rideScroll(root, [
      [q("[data-copy]")[0], { transform: ["translateY(0%)", "translateY(-45%)"], opacity: [1, 0] }],
    ]);
    if (riding) return riding;
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      })
      .to(q("[data-copy]"), { yPercent: -45, opacity: 0 }, 0);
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

      <picture>
        <source media={TALL} srcSet="/videos/hero-mobile.webp" />
        <img src="/videos/hero-desktop.webp" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <video ref={film} className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden" muted loop playsInline preload="auto" aria-hidden="true">
        <source media={TALL} src="/videos/hero-mobile.mp4" type="video/mp4" />
        <source src="/videos/hero-desktop.mp4" type="video/mp4" />
      </video>
      {/* Shade behind the header and the headline, so white text reads on every frame. */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#050b1f]/60 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-[#050b1f]/85 via-[#050b1f]/50 to-transparent" aria-hidden="true" />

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
