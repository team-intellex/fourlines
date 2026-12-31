"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { CONTACT_MACHINES } from "@/lib/contact";
import { DIVISIONS, DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";
import ContactForm from "@/components/contact/ContactForm";
import { GUTTER, TITLE, HERO_TURN, rideScroll, useMotion } from "@/components/home/motion";

/** The square's colour until a division is picked. */
const BLUE = "var(--color-brand)";

export interface ContactStart {
  division: DivisionId | null;
  product: string;
  job: string;
}

/**
 * Title and machine on the site's tilted square, the enquiry form beside it.
 * Picking a division turns the square a quarter into that division's colour. The machines stand on the
 * square: they share its centre and its turn, so one is carried off as the next
 * is carried in. A later division turns it anticlockwise (the opposite of the
 * site's other squares, as asked for); an earlier one plays the same turn backwards.
 */
export default function ContactHero({ start }: { start: ContactStart }) {
  const ref = useRef<HTMLElement>(null);
  const turnRef = useRef<HTMLDivElement>(null);
  const [division, setDivision] = useState(start.division);
  const [turns, setTurns] = useState(0);

  const d = division ? DIVISION_BY_ID[division] : null;
  const machineRef = useRef<HTMLDivElement>(null);
  // Machines on the square. Each stands at its own quarter turn (`at`), so the
  // square's own turn brings it upright. `forward` is the way it last turned.
  const [riding, setRiding] = useState([{ id: start.division ?? ("storage" as DivisionId), at: 0 }]);
  const [forward, setForward] = useState(true);
  const upright = (r: { id: DivisionId; at: number }) => r.at === turns && r.id === (division ?? "storage");

  // The machines' turning point is the square's centre.
  useEffect(() => {
    const layer = machineRef.current;
    const square = turnRef.current;
    if (!layer || !square) return;
    const place = () => {
      const box = layer.parentElement!.getBoundingClientRect();
      const s = square.getBoundingClientRect();
      layer.style.setProperty("--centre", `${s.x + s.width / 2 - box.x}px ${s.y + s.height / 2 - box.y}px`);
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(layer);
    return () => observer.disconnect();
  }, []);

  // Turns like every hero square as the page scrolls. It doesn't grow here:
  // that would push it under the form.
  useMotion(ref, (root) => {
    const q = gsap.utils.selector(root);
    const riding = rideScroll(root, [
      [q("[data-shape]")[0], { transform: ["rotate(0deg)", `rotate(${HERO_TURN.rotate}deg)`] }],
      [q("[data-tilt]")[0], { translate: ["0px 0px", "0px var(--lift)"] }],
      [q("[data-machine]")[0], { transform: ["translateY(0%)", "translateY(-10%)"] }],
    ]);
    if (riding) return riding;
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      })
      .to(q("[data-shape]"), { rotate: HERO_TURN.rotate }, 0)
      // With the form underneath (phones), lift it as it turns so its foot stays off the form.
      .to(q("[data-tilt]"), { y: () => (root.clientWidth < 960 ? -190 : 0) }, 0)
      .to(q("[data-machine]"), { yPercent: -10 }, 0);
  });

  const pick = (id: DivisionId) => {
    if (id === division) return;
    setDivision(id);
    // A division further along turns it on; one before turns it back the way it came.
    const order = (x: DivisionId) => DIVISIONS.findIndex((y) => y.id === x);
    const on = !division || order(id) > order(division);
    const at = turns + (on ? 1 : -1);
    setForward(on);
    setTurns(at);
    if (!riding.some((r) => r.id === id && r.at === at))
      setRiding([...riding.filter((r, i) => upright(r) || i >= riding.length - 2), { id, at }]);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Draws in a little on the way round, so its corner stays clear of the form.
    for (const el of [turnRef.current, machineRef.current])
      // A quick second pick lets the first one finish, so nothing jumps.
      if (!el?.getAnimations().some((a) => a.id === "draw-in"))
        el?.animate([{ scale: 1 }, { scale: 0.86 }, { scale: 1 }], { id: "draw-in", duration: 1000, easing: "ease-in-out" });
  };

  return (
    <section
      ref={ref}
      className="relative isolate overflow-clip bg-white @min-[960px]:grid @min-[960px]:min-h-svh @min-[960px]:grid-cols-[minmax(0,55fr)_minmax(0,45fr)]"
    >
      <div
        className="relative flex min-w-0 flex-col pb-[25cqw] pt-24 transition-colors duration-700 @min-[960px]:pb-10 @min-[960px]:pt-[clamp(130px,11.5cqw,190px)]"
        style={{ color: d?.light ? "#18220a" : "#ffffff" }}
      >
        {/* ── The square, placed by its lower right corner and tilted like the others.
            On wide screens this box is as wide as the tilt runs over its height, so the
            square's edge always meets the header between DIVISIONS and the logo. ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[25cqw] right-[-7cqw] -z-10 @min-[960px]:inset-y-0 @min-[960px]:left-[38.4cqw] @min-[960px]:right-auto @min-[960px]:aspect-[0.2493]"
        >
        <div data-tilt className="absolute bottom-0 right-0 aspect-square w-[max(150cqw,1100px)] origin-bottom-right -rotate-[14deg] [--lift:-190px] @min-[960px]:[--lift:0px] @min-[960px]:w-[max(95cqw,1300px)]">
          <div data-shape className="h-full w-full">
            <div
              ref={turnRef}
              className="h-full w-full transition-[rotate] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
              style={{ rotate: `${turns * -90}deg` }}
            >
              <svg viewBox="0 0 1000 1000" className="h-full w-full overflow-visible">
                {/* data-hero-card turns the header white where it crosses the square; on lime it stays navy. */}
                <rect
                  data-hero-card={d?.light ? undefined : ""}
                  width="1000"
                  height="1000"
                  rx="140"
                  fill={d?.color ?? BLUE}
                  className="transition-[fill] duration-700"
                />
              </svg>
            </div>
          </div>
        </div>
        </div>

        {/* Above the machines, which pass behind it as they turn. */}
        <div className={`relative z-10 ${GUTTER}`}>
          <h1 className={TITLE}>
            {["Let’s build", "a solution"].map((line, i) => (
              <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <span className={"line-rise block"} style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="line-rise-soft mt-5 max-w-[300px] text-pretty text-base leading-relaxed @min-[960px]:max-w-[28cqw] @min-[1300px]:text-lg" style={{ animationDelay: "0.4s" }}>
            Tell us about the job. The right division will reply with options and a quote.
          </p>
        </div>

        <div
          data-machine
          className="relative ml-[4cqw] mt-6 h-[clamp(210px,56cqw,440px)] w-[88cqw] @min-[960px]:ml-[2.4cqw] @min-[960px]:h-auto @min-[960px]:min-h-[300px] @min-[960px]:w-[41cqw] @min-[960px]:flex-1"
        >
          <div
            ref={machineRef}
            className="absolute inset-0 transition-[rotate] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
            style={{ rotate: `${turns * -90}deg`, transformOrigin: "var(--centre)" }}
          >
            {riding.map(({ id, at }) => {
              const x = CONTACT_MACHINES[id];
              const on = upright({ id, at });
              return (
                <div
                  key={`${at}-${id}`}
                  data-forward={forward}
                  aria-hidden={!on}
                  className="riding-machine absolute inset-0"
                  style={{ rotate: `${at * 90}deg`, transformOrigin: "var(--centre)", opacity: on ? 1 : 0 }}
                >
                  <Image
                    src={x.src}
                    alt={on ? x.alt : ""}
                    fill
                    priority={at === 0 && !division}
                    loading={at === 0 && !division ? undefined : "eager"}
                    sizes="(max-width: 959px) 88vw, 41vw"
                    className="object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.28)]"
                  />
                </div>
              );
            })}
          </div>
          {/* The other machines, fetched ahead so a pick never waits for its picture. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0">
            {DIVISIONS.map((x) => (
              <Image key={x.id} src={CONTACT_MACHINES[x.id].src} alt="" fill sizes="(max-width: 959px) 88vw, 41vw" className="object-contain" />
            ))}
          </div>
        </div>
      </div>

      <div className="relative min-w-0 px-5 pb-20 sm:px-8 @min-[960px]:pb-16 @min-[960px]:pl-[4.5cqw] @min-[1200px]:pl-[1cqw] @min-[960px]:pr-[3.9cqw] @min-[960px]:pt-[clamp(120px,11cqw,180px)]">
        <ContactForm division={division} onDivision={pick} product={start.product} job={start.job} />
      </div>
    </section>
  );
}
