"use client";

import { useEffect, useRef, useState, useCallback, type CSSProperties, type Ref } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_TURN, useMotion } from "@/components/home/motion";
import { DIVISION_EVENT, DIVISION_SELECT_EVENT, isDivisionId, type DivisionId } from "@/lib/divisions";

interface HeroSlide {
  id: DivisionId;
  title: string;
  divisionName: string;
  /** True when the card colour is light enough that white labels on it fail. */
  lightCard?: boolean;
  description: string;
  themeColor: string; // The signature division color
  gradientLight: string;
  gradientDark: string;
  /** The raised letters on the card: a lighter and a darker tone of its own colour. */
  letterLight: string;
  letterShade: string;
  mainProduct: {
    image: string;
    alt: string;
    name: string;
  };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "mobility",
    title: "MOBILITY",
    divisionName: "MOBILITY",
    description: "Heavy-duty commercial trailers, tippers, and specialized transport systems engineered for GCC terrain.",
    themeColor: "#250c78", // Brand sheet: Mobility indigo
    gradientLight: "#3519a6",
    gradientDark: "#170748",
    letterLight: "#6a4be0",
    letterShade: "#12034f",
    mainProduct: {
      image: "/images/products/tipper-trucks-cutout.webp",
      alt: "Fleet of Four Lines tipper trucks with bodies raised",
      name: "Tipper & Truck Bodies",
    },
  },
  {
    id: "storage",
    title: "STORAGE",
    divisionName: "STORAGE",
    description: "Tanks, skids and process equipment engineered for safety and efficiency.",
    themeColor: "#cbe635", // Brand sheet: Storage lime
    lightCard: true,
    gradientLight: "#dcf24a",
    gradientDark: "#a9c21c",
    letterLight: "#f4ff9a",
    letterShade: "#8da400",
    mainProduct: {
      image: "/images/products/iso-tank-for-hire-cutout.webp",
      alt: "Green Four Lines ISO tank in its steel frame",
      name: "ISO Tanks",
    },
  },
  {
    id: "enclosure",
    title: "ENCLOSURE",
    divisionName: "ENCLOSURE",
    description: "High-performance acoustic enclosures and modular power plant packages built for extreme environments.",
    themeColor: "#0b7328", // Brand sheet: Enclosure green
    gradientLight: "#119636",
    gradientDark: "#064d1a",
    letterLight: "#3fc46a",
    letterShade: "#04461a",
    mainProduct: {
      image: "/images/products/acoustic-louvre-unit-cutout.webp",
      alt: "Four Lines acoustic modular power generator enclosure",
      name: "Modular Acoustic Enclosures",
    },
  },
  {
    id: "rental",
    title: "RENTAL",
    divisionName: "RENTAL",
    description: "Comprehensive fleet rental solutions, ISO tanks, and heavy equipment for immediate deployment.",
    themeColor: "#ec642a", // Brand sheet: Rental orange
    gradientLight: "#f97d3e",
    gradientDark: "#c04a16",
    letterLight: "#ffb184",
    letterShade: "#b83e0a",
    mainProduct: {
      image: "/images/products/diesel-tanker-rear-cutout.webp",
      alt: "White Four Lines diesel tanker truck for hire",
      name: "Rental Fleet & Heavy Equipment",
    },
  },
];

const AUTOPLAY_DURATION = 6500;
// SSR/initial paint values. After mount, GSAP is the only thing that writes the
// gradient stops and section background, so React must never re-write them.
// One optimized image variant per slide, shared by the stage and the thumbnails,
// so the thumbnail that grows into the stage is already the full-size picture.
const PRODUCT_SIZES = "(max-width: 768px) 95vw, (max-width: 1200px) 85vw, 1100px";

// Drop shadows of the stage and thumbnail pictures (must match the Tailwind
// classes below). Filters scale with the FLIP transform, so during a flight the
// shadow is counter-tweened to stay visually continuous.
const STAGE_SHADOW = { y: 24, blur: 38, alpha: 0.28 };
const THUMB_SHADOW = { y: 8, blur: 16, alpha: 0.35 };
const dropShadow = (y: number, blur: number, alpha: number) =>
  `drop-shadow(0px ${y}px ${blur}px rgba(0,0,0,${alpha}))`;

// The divisions form a ring in slide order. The thumbnail row shows the next
// three; picking one k steps ahead rotates the ring by k, the shape by k steps,
// and the row by k slots. Three steps forward is taken as one step back.
const SLIDE_COUNT = HERO_SLIDES.length;
const SHAPE_STEP_DEG = 360 / SLIDE_COUNT;

// The coloured shape is a large, very rounded square "card" (per the design
// mock), tilted SHAPE_TILT_DEG at rest, with its rounded top-left corner near
// the top-centre of the hero and the rest running off the right and bottom
// edges. A rounded square is symmetric under a quarter turn, so every division
// rests on exactly the same shape showing exactly the same area; the turn
// between divisions sweeps the card around its own centre.
/** The page behind the card never changes colour; only the card does. */
// A pale cool white, so the raised letters' white light can show on it; it
// clears to the page's own white at the foot, where the next section starts.
const PAGE_BG = "linear-gradient(180deg, #eaeff4 0%, #eaeff4 58%, #ffffff 96%)";

/**
 * The raised "FOUR LINES" behind the machine. The letters have no face: they are
 * the background itself, shaped only by light and shade outside their edges.
 * On the page that is one picture; on the card, light and shade are masks filled
 * with tones of the division's own colour, so they never grey it.
 * Pictures drawn from the site's font (160px of light around a 2613 x 352 word
 * at 400px type), so every browser shows them alike. --type is the type size.
 */
function Wordmark({ onCard = false, boxRef }: { onCard?: boolean; boxRef?: Ref<HTMLDivElement> }) {
  const layers: CSSProperties[] = onCard
    ? [letterMask("shade"), letterMask("light")]
    : [{ background: "url(/images/wordmark-page.webp) 0 0 / 100% 100%" }];
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-start justify-center pointer-events-none select-none pt-[22svh] lg:pt-[17svh]"
    >
      <div
        ref={boxRef}
        className="relative shrink-0 [--type:14cqw] md:[--type:12cqw] lg:[--type:14.47cqw]"
        style={{
          width: "calc(var(--type) * 7.3325)",
          height: "calc(var(--type) * 1.68)",
          marginTop: "calc(var(--type) * -0.4)",
        }}
      >
        {layers.map((style, i) => (
          <span key={i} className="absolute inset-0" style={style} />
        ))}
      </div>
    </div>
  );
}

function letterMask(name: "light" | "shade"): CSSProperties {
  const mask = `url(/images/wordmark-${name}.webp) 0 0 / 100% 100% no-repeat`;
  // The colours are set on the card, and change together with it.
  return { backgroundColor: `var(--letter-${name})`, mask, WebkitMask: mask };
}

const SHAPE_TILT_DEG = -12; // resting tilt (counter-clockwise), as in the mock
const SHAPE_SIDE_FACTOR = 1.6; // card side = 1.6 × the larger viewport dimension
const SHAPE_CORNER_RX = 150; // corner radius in a 0–1000 viewBox (15% of the side)
// Where the card's top-left corner sits, as fractions of the hero's size.
const SHAPE_CORNER_LANDSCAPE = { x: 0.47, y: 0.18 };
const SHAPE_CORNER_PORTRAIT = { x: 0.5, y: 0.12 }; // phones/tablets: keep the bottom-left text column off the card

// Phones and tablets get the card drawn on a canvas the size of the hero. As a
// page element it is over 4000 pixels wide on a phone, and Safari repaints
// something that big in pieces while it turns, which flickers.
const DRAWN = "(max-width: 1023px), (pointer: coarse)";

interface CardLook {
  stops: string[];
  shade: string;
  light: string;
}

/** One letter picture filled with one colour, at the size it is drawn. */
function tinted(img: HTMLImageElement, colour: string, w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  const ctx = c.getContext("2d");
  if (!ctx) return c;
  ctx.drawImage(img, 0, 0, c.width, c.height);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = colour;
  ctx.fillRect(0, 0, c.width, c.height);
  return c;
}

// Thumbnail row for a given active slide: the next three in ring order.
function ringAfter(index: number) {
  return Array.from({ length: SLIDE_COUNT - 1 }, (_, k) => (index + k + 1) % SLIDE_COUNT);
}

// Signed number of ring steps from `from` to `to`, taking the shorter way.
function ringSteps(from: number, to: number) {
  const forward = (to - from + SLIDE_COUNT) % SLIDE_COUNT;
  return forward > SLIDE_COUNT / 2 ? forward - SLIDE_COUNT : forward;
}

// Per-product scale so the four pictures carry similar visual weight on stage.
function stageScaleClass(id: string) {
  switch (id) {
    case "storage":
      return "lg:scale-[1.18]";
    case "enclosure":
      return "";
    case "rental":
      return "lg:scale-[1.16]";
    default:
      return "scale-100";
  }
}

// Rendered size of an object-contain image inside a box, given the image aspect (w/h).
function containedSize(boxW: number, boxH: number, aspect: number) {
  return boxW / boxH > aspect ? { w: boxH * aspect, h: boxH } : { w: boxW, h: boxW / aspect };
}

// Transform for the element now occupying `to` so that it appears where `from` was:
// uniform scale from the contained image widths, translation between box centres.
function flipFrom(from: DOMRect, to: DOMRect, aspect: number) {
  const a = containedSize(from.width, from.height, aspect);
  const b = containedSize(to.width, to.height, aspect);
  return {
    x: from.left + from.width / 2 - (to.left + to.width / 2),
    y: from.top + from.height / 2 - (to.top + to.height / 2),
    scale: a.w / b.w,
  };
}

function imageAspect(box: HTMLElement | undefined, fallback: DOMRect) {
  const img = box?.querySelector("img");
  return img && img.naturalWidth > 0 ? img.naturalWidth / img.naturalHeight : fallback.width / fallback.height;
}

export default function HeroSection({ initialDivision = "mobility" }: { initialDivision?: DivisionId }) {
  const initialIndex = Math.max(0, HERO_SLIDES.findIndex((s) => s.id === initialDivision));
  const initialSlide = HERO_SLIDES[initialIndex];
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  // Title/description lag the swap so the old text can fade out first.
  const [textIndex, setTextIndex] = useState(initialIndex);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  // Autoplay stops for good once a visitor picks a division (from the navbar,
  // a thumbnail or the arrows), and holds while the hero is scrolled away, so
  // the division-specific sections below never change under the reader.
  const [autoplayLocked, setAutoplayLocked] = useState(true);
  const [heroInView, setHeroInView] = useState(true);

  // Animation refs
  const sectionRef = useRef<HTMLDivElement>(null);
  const shapeContainerRef = useRef<HTMLDivElement>(null);
  const shapeCardRef = useRef<HTMLDivElement>(null);
  const cardLettersRef = useRef<HTMLDivElement>(null);
  const themeGradRef = useRef<SVGLinearGradientElement>(null);
  const sheenGradRef = useRef<SVGLinearGradientElement>(null);
  const gradStopLightRef = useRef<SVGStopElement>(null);
  const gradStopMidRef = useRef<SVGStopElement>(null);
  const gradStopDarkRef = useRef<SVGStopElement>(null);
  const stageLayerRef = useRef<HTMLDivElement>(null);
  const productContainerRef = useRef<HTMLDivElement>(null);
  const stageFlipRef = useRef<HTMLDivElement>(null);
  const stageBoxRefs = useRef(new Map<string, HTMLDivElement>());
  const thumbBoxRefs = useRef(new Map<string, HTMLDivElement>());
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const transitioningRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  // Cumulative target angle of the coloured shape. Absolute targets mean an
  // interrupted turn can never leave the shape off the 90° grid.
  const shapeAngleRef = useRef(0);
  // Live angle/scale of the shape; the DOM transform is derived from these.
  const shapeStateRef = useRef({ angle: 0, scale: 1 });
  // The extra turn and growth from scrolling the hero away.
  const scrollTurnRef = useRef({ turn: 0, grow: 1 });
  // Phones and tablets: the drawn card and what it needs.
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const placeRef = useRef({ W: 0, H: 0, cx: 0, cy: 0, side: 0 });
  const lookRef = useRef<CardLook | null>(null);
  const letterImages = useRef<{ shade?: HTMLImageElement; light?: HTMLImageElement }>({});
  const letterCache = useRef(new Map<string, { key: string; picture: HTMLCanvasElement }>());

  /** Draws the card and the letters on it, exactly as the page elements show them on desktop. */
  const drawCard = useCallback(() => {
    const canvas = canvasRef.current;
    const { W, H, cx, cy, side } = placeRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !W || !window.matchMedia(DRAWN).matches) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.round(W * dpr);
    const h = Math.round(H * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    // The colours only change while the hero moves to another division.
    if (!lookRef.current || transitioningRef.current) {
      const stop = (el: SVGStopElement | null) => (el ? getComputedStyle(el).stopColor : "#000");
      const letters = cardLettersRef.current;
      const tone = letters ? getComputedStyle(letters) : null;
      lookRef.current = {
        stops: [stop(gradStopLightRef.current), stop(gradStopMidRef.current), stop(gradStopDarkRef.current)],
        shade: tone?.getPropertyValue("--letter-shade").trim() || "#000",
        light: tone?.getPropertyValue("--letter-light").trim() || "#fff",
      };
    }
    const look = lookRef.current;

    const rad = Math.PI / 180;
    const { angle, scale } = shapeStateRef.current;
    const { turn, grow } = scrollTurnRef.current;
    const half = side / 2;
    const rest = (SHAPE_TILT_DEG + angle) * rad;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);
    ctx.setTransform(dpr, 0, 0, dpr, cx * dpr, cy * dpr);
    ctx.rotate(turn * rad + rest);
    ctx.scale(grow * scale, grow * scale);

    const r = (SHAPE_CORNER_RX / 1000) * side;
    ctx.beginPath();
    ctx.moveTo(-half + r, -half);
    ctx.arcTo(half, -half, half, half, r);
    ctx.arcTo(half, half, -half, half, r);
    ctx.arcTo(-half, half, -half, -half, r);
    ctx.arcTo(-half, -half, half, -half, r);
    ctx.closePath();

    // The lighting does not turn with the division, only the card does.
    const line = (x: number, y: number) => {
      const px = x * Math.cos(rest) + y * Math.sin(rest);
      const py = -x * Math.sin(rest) + y * Math.cos(rest);
      return ctx.createLinearGradient(-px, -py, px, py);
    };
    const theme = line(half, half);
    look.stops.forEach((colour, i) => theme.addColorStop(i / 2, colour));
    ctx.fillStyle = theme;
    ctx.fill();
    const sheen = line(half * 0.8, half);
    sheen.addColorStop(0, "rgba(255,255,255,0.08)");
    sheen.addColorStop(0.5, "rgba(255,255,255,0.01)");
    sheen.addColorStop(1, "rgba(0,0,0,0.18)");
    ctx.fillStyle = sheen;
    ctx.fill();

    // The raised letters stand still, and show only where the card is.
    const word = wordRef.current;
    if (!word) return;
    const box = [word.offsetLeft * dpr, word.offsetTop * dpr, word.offsetWidth * dpr, word.offsetHeight * dpr] as const;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-atop";
    for (const name of ["shade", "light"] as const) {
      const img = letterImages.current[name];
      if (!img) continue;
      const key = `${look[name]} ${box[2]} ${box[3]}`;
      let entry = letterCache.current.get(name);
      if (entry?.key !== key) {
        entry = { key, picture: tinted(img, look[name], box[2], box[3]) };
        letterCache.current.set(name, entry);
      }
      ctx.drawImage(entry.picture, ...box);
    }
  }, []);

  useEffect(() => {
    if (!window.matchMedia(DRAWN).matches) return;
    for (const name of ["shade", "light"] as const) {
      const img = new window.Image();
      img.onload = () => {
        letterImages.current[name] = img;
        drawCard();
      };
      img.src = `/images/wordmark-${name}.webp`;
    }
  }, [drawCard]);

  // Lays the card out from the hero's current size and applies its rotation.
  // The card is a square of side S placed so that, at the resting tilt, its
  // top-left corner lands on SHAPE_CORNER_*; it then rotates about its own
  // centre by the accumulated angle. Pure rotation of a square card is the
  // same on every viewport, so no aspect correction is needed.
  const applyShapeTransform = useCallback(() => {
    const host = shapeContainerRef.current;
    const card = shapeCardRef.current;
    if (!host || !card) return;
    const W = host.clientWidth;
    const H = host.clientHeight;
    if (!W || !H) return;
    const { angle, scale } = shapeStateRef.current;
    const corner = W < H ? SHAPE_CORNER_PORTRAIT : SHAPE_CORNER_LANDSCAPE;
    const side = SHAPE_SIDE_FACTOR * Math.max(W, H);
    const h = side / 2;
    const t0 = (SHAPE_TILT_DEG * Math.PI) / 180;
    // Centre such that the rotated (-h,-h) corner sits at the target point.
    const cx = corner.x * W + h * (Math.cos(t0) - Math.sin(t0));
    const cy = corner.y * H + h * (Math.sin(t0) + Math.cos(t0));
    card.style.left = `${cx - h}px`;
    card.style.top = `${cy - h}px`;
    card.style.width = `${side}px`;
    card.style.height = `${side}px`;
    card.style.transform = `rotate(${SHAPE_TILT_DEG + angle}deg) scale(${scale})`;
    // The letters on the card stand still, exactly over those on the page: their
    // box is the hero's, and it undoes the card's turn about the same centre.
    const letters = cardLettersRef.current;
    if (letters) {
      letters.style.transform = `rotate(${-(SHAPE_TILT_DEG + angle)}deg) scale(${1 / scale})`;
      const hero = letters.firstElementChild as HTMLElement;
      hero.style.left = `${h - cx}px`;
      hero.style.top = `${h - cy}px`;
      hero.style.width = `${W}px`;
      hero.style.height = `${H}px`;
    }
    // The card turns, but its lighting must not: counter-rotate the gradients
    // about the card's centre so every resting state is lit identically.
    const counter = `rotate(${-(SHAPE_TILT_DEG + angle)} 0.5 0.5)`;
    themeGradRef.current?.setAttribute("gradientTransform", counter);
    sheenGradRef.current?.setAttribute("gradientTransform", counter);
    placeRef.current = { W, H, cx, cy, side };
    drawCard();
  }, [drawCard]);

  // Lay the card out on mount and whenever the viewport changes.
  // Tell the navbar which division is on stage so its label can follow.
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent<DivisionId>(DIVISION_EVENT, { detail: HERO_SLIDES[currentIndex].id })
    );
  }, [currentIndex]);

  // Follows the hero's own box rather than the window: the hero also narrows
  // when the desktop side menu opens beside it.
  useEffect(() => {
    applyShapeTransform();
    const host = shapeContainerRef.current;
    if (!host) return;
    const observer = new ResizeObserver(applyShapeTransform);
    observer.observe(host);
    return () => observer.disconnect();
  }, [applyShapeTransform]);

  // Scrolling away turns and grows the card, exactly like the home hero's
  // square. It drives variables read by the card's own `rotate`/`scale`
  // properties, so it adds to the division turn above instead of fighting it.
  useMotion(sectionRef, (root) => {
    const state = scrollTurnRef.current;
    gsap.fromTo(
      state,
      { turn: 0, grow: 1 },
      {
        turn: HERO_TURN.rotate,
        grow: HERO_TURN.scale,
        ease: "none",
        onUpdate: () => {
          const card = shapeCardRef.current;
          card?.style.setProperty("--turn", `${state.turn}`);
          card?.style.setProperty("--grow", `${state.grow}`);
          drawCard();
        },
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      }
    );
  });

  const textSlide = HERO_SLIDES[textIndex];
  // The three inactive slides, left → right, as shown in the thumbnail row.
  const queue = ringAfter(currentIndex);

  // ── SLIDE TRANSITION ─────────────────────────────────────────────
  // One master timeline. The React swap happens synchronously at t=0 so the
  // stage and thumbnail row can be measured before and after it; everything
  // else (shape, colours, text) rides on the same timeline.
  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (transitioningRef.current || nextIndex === currentIndex) return;
      if (nextIndex < 0 || nextIndex >= SLIDE_COUNT) return;

      const shapeEl = shapeContainerRef.current;
      const productEl = productContainerRef.current;
      const titleEl = titleRef.current;
      const descEl = descRef.current;
      const titleChars = () =>
        titleEl ? Array.from(titleEl.querySelectorAll<HTMLElement>("[data-title-char]")) : [];
      const stopLight = gradStopLightRef.current;
      const stopMid = gradStopMidRef.current;
      const stopDark = gradStopDarkRef.current;
      const next = HERO_SLIDES[nextIndex];
      const steps = ringSteps(currentIndex, nextIndex); // ±1 or ±2
      const d = steps > 0 ? 1 : -1;
      const queue = ringAfter(currentIndex);
      const nextQueue = ringAfter(nextIndex);
      const rest = queue.filter((i) => i !== nextIndex);

      transitioningRef.current = true;
      setIsTransitioning(true);

      // Stop any hover-tilt tween so it can't fight the timeline.
      if (productEl) {
        gsap.killTweensOf(productEl);
        gsap.set(productEl, { rotateX: 0, rotateY: 0, scale: 1 });
      }
      tlRef.current?.kill();

      // FIRST: where everything is now (tilt already reset, so the rects are clean).
      const current = HERO_SLIDES[currentIndex];
      const stageBoxBefore = stageBoxRefs.current.get(current.id);
      const stageRect = stageBoxBefore?.getBoundingClientRect();
      const outgoingAspect = stageRect ? imageAspect(stageBoxBefore, stageRect) : 1;
      const thumbRects = new Map<string, DOMRect>();
      let incomingAspect = 1;
      for (const i of queue) {
        const id = HERO_SLIDES[i].id;
        const box = thumbBoxRefs.current.get(id);
        if (!box) continue;
        const r = box.getBoundingClientRect();
        thumbRects.set(id, r);
        if (i === nextIndex) incomingAspect = imageAspect(box, r);
      }

      // Swap the stage and the row now; the timeline animates from the old layout.
      flushSync(() => {
        setCurrentIndex(nextIndex);
      });

      // LAST: where everything is after the swap.
      const newStageRect = stageBoxRefs.current.get(next.id)?.getBoundingClientRect();
      const newThumbRects = new Map<string, DOMRect>();
      for (const i of nextQueue) {
        const id = HERO_SLIDES[i].id;
        const box = thumbBoxRefs.current.get(id);
        if (box) newThumbRects.set(id, box.getBoundingClientRect());
      }

      const SPIN = 1.0 + 0.15 * (Math.abs(steps) - 1); // seconds — a little longer for a half turn
      const UNLOCK_AT = 1.05; // seconds — flight has landed; clicks are accepted again
      const TYPE_AT = 0.95; // seconds — the title starts typing once the product has arrived
      const CHAR_EVERY = 0.055; // seconds per typed character

      const tl = gsap.timeline({
        onComplete: () => {
          if (stageLayerRef.current) gsap.set(stageLayerRef.current, { zIndex: 10 });
          transitioningRef.current = false;
          setIsTransitioning(false);
        },
      });
      tlRef.current = tl;

      // Unlock as soon as the flight has landed; the title may still be typing.
      // A new pick kills this timeline and starts from whatever is on screen.
      tl.call(
        () => {
          if (stageLayerRef.current) gsap.set(stageLayerRef.current, { zIndex: 10 });
          transitioningRef.current = false;
          setIsTransitioning(false);
        },
        [],
        UNLOCK_AT
      );

      // ── Hand-off: thumbnail grows into the stage, product shrinks into the row ──
      // Every fromTo here uses immediateRender so the inverted start is painted
      // on this very frame; otherwise the incoming product flashes full-size.
      const stageFlip = stageFlipRef.current;
      const thumbFrom = thumbRects.get(next.id);
      if (stageLayerRef.current) gsap.set(stageLayerRef.current, { zIndex: 25 }); // above the row in flight
      if (stageFlip && thumbFrom && newStageRect) {
        const inv = flipFrom(thumbFrom, newStageRect, incomingAspect);
        tl.fromTo(
          stageFlip,
          inv,
          { x: 0, y: 0, scale: 1, duration: 0.9, ease: "power3.inOut", immediateRender: true },
          0.05
        );
        // A slight tilt on the way up, in the direction of travel.
        tl.to(
          stageFlip,
          { keyframes: [{ rotation: 4 * d, duration: 0.4, ease: "sine.in" }, { rotation: 0, duration: 0.5, ease: "sine.out" }] },
          0.05
        );
        // The incoming picture keeps its static stage shadow: animating a filter
        // on a stage-sized image re-rasterises it every frame (measured 25 ms
        // frames), and at thumbnail scale the difference is a few pixels.
      }
      const outgoingBox = thumbBoxRefs.current.get(current.id);
      const outgoingTo = newThumbRects.get(current.id);
      if (outgoingBox && stageRect && outgoingTo) {
        const inv = flipFrom(stageRect, outgoingTo, outgoingAspect);
        tl.fromTo(
          outgoingBox,
          inv,
          { x: 0, y: 0, scale: 1, duration: 0.8, ease: "power3.inOut", immediateRender: true },
          0
        );
        tl.to(
          outgoingBox,
          { keyframes: [{ rotation: -6 * d, duration: 0.35, ease: "sine.in" }, { rotation: 0, duration: 0.45, ease: "sine.out" }] },
          0
        );
        // Start with the stage's shadow (pre-scaled), end with the thumbnail's own.
        const outImg = outgoingBox.querySelector("img");
        if (outImg) {
          tl.fromTo(
            outImg,
            { filter: dropShadow(STAGE_SHADOW.y / inv.scale, STAGE_SHADOW.blur / inv.scale, STAGE_SHADOW.alpha) },
            {
              filter: dropShadow(THUMB_SHADOW.y, THUMB_SHADOW.blur, THUMB_SHADOW.alpha),
              duration: 0.8,
              ease: "power3.inOut",
              immediateRender: true,
              clearProps: "filter",
            },
            0
          );
        }
        const label = outgoingBox.parentElement?.querySelector<HTMLElement>("[data-thumb-label]");
        if (label) {
          tl.fromTo(
            label,
            { opacity: 0 },
            { opacity: 0.9, duration: 0.4, immediateRender: true, clearProps: "opacity" },
            0.45
          );
        }
      }
      // The two thumbnails that stay slide across to their new slots — picture
      // and label together, since the button itself was re-ordered at the swap.
      for (const i of rest) {
        const id = HERO_SLIDES[i].id;
        const box = thumbBoxRefs.current.get(id);
        const before = thumbRects.get(id);
        const after = newThumbRects.get(id);
        if (!box || !before || !after) continue;
        const dx = before.left - after.left;
        if (Math.abs(dx) < 0.5) continue;
        const label = box.parentElement?.querySelector<HTMLElement>("[data-thumb-label]");
        // Ease in and out so they start from rest (no lurch) and settle softly,
        // and swing a little on the way, like a wheel turning with the shape.
        tl.fromTo(
          [box, label].filter(Boolean),
          { x: dx },
          { x: 0, duration: 0.65, ease: "power2.inOut", immediateRender: true },
          0.05
        );
        tl.to(
          box,
          {
            keyframes: [
              { rotation: dx > 0 ? -10 : 10, scale: 0.94, duration: 0.32, ease: "sine.in" },
              { rotation: 0, scale: 1, duration: 0.33, ease: "sine.out" },
            ],
          },
          0.05
        );
      }

      // ── Shape: a quarter turn per ring step — clockwise going forward,
      //    counter-clockwise going back — so every division rests at its own
      //    angle (index × 90°) however it was reached. The target is absolute and
      //    cumulative, so an interrupted turn still lands on the grid.
      shapeAngleRef.current += steps * SHAPE_STEP_DEG;
      if (shapeEl) {
        const shapeState = shapeStateRef.current;
        tl.to(
          shapeState,
          { angle: shapeAngleRef.current, duration: SPIN, ease: "power2.inOut", onUpdate: applyShapeTransform },
          0
        );
        tl.to(shapeState, { scale: 0.94, duration: SPIN / 2, ease: "sine.inOut", onUpdate: applyShapeTransform }, 0);
        tl.to(
          shapeState,
          { scale: 1, duration: SPIN / 2, ease: "sine.inOut", onUpdate: applyShapeTransform },
          SPIN / 2
        );
      }

      // ── Colour morph — centred on mid-spin, when the shape is furthest from home
      const colour = { duration: 0.5, ease: "power2.inOut" } as const;
      if (stopLight) tl.to(stopLight, { stopColor: next.gradientLight, ...colour }, 0.25);
      if (stopMid) tl.to(stopMid, { stopColor: next.themeColor, ...colour }, 0.25);
      if (stopDark) tl.to(stopDark, { stopColor: next.gradientDark, ...colour }, 0.25);
      if (cardLettersRef.current) {
        tl.to(
          cardLettersRef.current,
          { "--letter-light": next.letterLight, "--letter-shade": next.letterShade, ...colour },
          0.25
        );
      }

      // ── Text: the old title's characters drop out one by one from the end, the
      //    copy swaps while hidden, then the new title types itself in over the
      //    arrived product (each character rises in); description follows.
      const oldChars = titleChars();
      if (oldChars.length) {
        tl.to(
          oldChars,
          { opacity: 0, y: -14, duration: 0.22, stagger: { each: 0.02, from: "end" }, ease: "power2.in" },
          0
        );
      }
      if (descEl) tl.to(descEl, { opacity: 0, y: -10 * d, duration: 0.25, ease: "power2.in" }, 0);
      tl.call(
        () => {
          // Commit synchronously, then hide the new characters before this frame paints.
          flushSync(() => setTextIndex(nextIndex));
          const chars = titleChars();
          gsap.set(chars, { opacity: 0, y: 16 });
          if (descEl) gsap.set(descEl, { opacity: 0, y: 12 });
          const CHAR_IN = 0.3;
          if (chars.length) {
            tl.to(chars, { opacity: 1, y: 0, duration: CHAR_IN, stagger: CHAR_EVERY, ease: "power3.out" }, TYPE_AT);
          }
          const typeEnd = TYPE_AT + chars.length * CHAR_EVERY + CHAR_IN;
          if (descEl) tl.to(descEl, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, typeEnd - 0.25);
        },
        [],
        0.3
      );
    },
    [currentIndex, applyShapeTransform]
  );

  // "Next" takes the left-most thumbnail; the current product joins the right end.
  const nextSlide = useCallback(() => goToSlide((currentIndex + 1) % SLIDE_COUNT), [currentIndex, goToSlide]);
  // "Previous" brings the right-most back up; the current product joins the left end.
  const prevSlide = useCallback(
    () => goToSlide((currentIndex - 1 + SLIDE_COUNT) % SLIDE_COUNT),
    [currentIndex, goToSlide]
  );

  // Pause autoplay while the hero is off screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setHeroInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Division picked elsewhere (navbar, divisions panel): jump to it. A pick
  // that lands mid-transition is retried once the transition has finished.
  const goToSlideRef = useRef(goToSlide);
  useEffect(() => {
    goToSlideRef.current = goToSlide;
  }, [goToSlide]);
  useEffect(() => {
    let retry: ReturnType<typeof setTimeout> | undefined;
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<unknown>).detail;
      if (!isDivisionId(id)) return;
      const index = HERO_SLIDES.findIndex((s) => s.id === id);
      setAutoplayLocked(true);
      clearTimeout(retry);
      const attempt = (tries: number) => {
        if (transitioningRef.current && tries > 0) {
          retry = setTimeout(() => attempt(tries - 1), 120);
          return;
        }
        goToSlideRef.current(index);
      };
      attempt(20);
    };
    window.addEventListener(DIVISION_SELECT_EVENT, onSelect);
    return () => {
      window.removeEventListener(DIVISION_SELECT_EVENT, onSelect);
      clearTimeout(retry);
    };
  }, []);

  /** A slide chosen by the visitor: go there and stop autoplay. */
  const pickSlide = (index: number) => {
    setAutoplayLocked(true);
    goToSlide(index);
  };

  // Autoplay loop
  useEffect(() => {
    if (isPaused || autoplayLocked || !heroInView) return;
    const timer = setInterval(() => {
      nextSlide();
    }, AUTOPLAY_DURATION);
    return () => clearInterval(timer);
  }, [isPaused, autoplayLocked, heroInView, nextSlide]);

  // Kill an in-flight transition on unmount (or Fast Refresh) so its callbacks
  // can't fire, and release the guard so the carousel isn't left disabled.
  useEffect(() => {
    const stageLayer = stageLayerRef.current;
    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
      transitioningRef.current = false;
      if (stageLayer) gsap.set(stageLayer, { zIndex: 10 });
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    // Only while the hero is on screen, so arrow keys can't swap the
    // division sections someone is reading further down the page.
    if (!heroInView) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [heroInView, nextSlide, prevSlide]);

  // Mobile Touch Swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    if (!start) return;
    const diff = start.x - e.changedTouches[0].clientX;
    // Sideways only: scrolling the page with a slanting thumb must not change the division.
    if (Math.abs(diff) > 50 && Math.abs(diff) > 1.5 * Math.abs(start.y - e.changedTouches[0].clientY)) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStart.current = null;
  };

  // Interactive subtle cursor tilt on the product stage
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Phones send a mouse move after every tap, which would leave the product tilted.
    if (!window.matchMedia("(hover: hover)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPercent = (e.clientX - rect.left) / rect.width - 0.5;
    const yPercent = (e.clientY - rect.top) / rect.height - 0.5;

    if (!transitioningRef.current && productContainerRef.current) {
      gsap.to(productContainerRef.current, {
        rotateY: xPercent * 10,
        rotateX: -yPercent * 8,
        scale: 1.015,
        duration: 0.45,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    if (!transitioningRef.current && productContainerRef.current) {
      gsap.to(productContainerRef.current, {
        rotateY: 0,
        rotateX: 0,
        scale: 1,
        duration: 0.7,
        ease: "power2.out",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Four Lines Four Divisions Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="@container relative w-full h-svh min-h-[600px] lg:min-h-[640px] overflow-hidden select-none isolate"
      style={{ background: PAGE_BG }}
    >
      <Wordmark boxRef={wordRef} />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full will-change-transform drawn:block" />

      {/* ─────────────────────────────────────────────────────────────
          1. EXACT FULL ORGANIC ROUNDED PEBBLE SHAPE (User Reference Spec)
             - Fully traced from the design specification mockup
             - Top-left rounded apex starting at x~49.5%, y~21%
             - Smooth diagonal curve sweeping down-right across center to x~56.8% at bottom
             - Full organic bleed across top-right (x~102%, y~-4.5%), rightmost apex (x~128%, y~80%), and bottom apex (x~78%, y~131.5%)
             - Clipped cleanly by the hero overflow-hidden container
             - Dynamic division gradient interpolation (no drop shadow)
          ───────────────────────────────────────────────────────────── */}
      <div
        ref={shapeContainerRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      >
        {/* The card: positioned and rotated by applyShapeTransform. */}
        <div
          ref={shapeCardRef}
          className="absolute will-change-transform drawn:invisible drawn:will-change-auto"
          style={{ transformOrigin: "50% 50%", rotate: "calc(var(--turn, 0) * 1deg)", scale: "var(--grow, 1)" }}
        >
          {/* No drop shadow: the card sits flat on the page (design request). */}
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            <defs>
              {/* Dynamic theme gradient with depth stops */}
              <linearGradient ref={themeGradRef} id="themeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop ref={gradStopLightRef} offset="0%" stopColor={initialSlide.gradientLight} />
                <stop ref={gradStopMidRef} offset="50%" stopColor={initialSlide.themeColor} />
                <stop ref={gradStopDarkRef} offset="100%" stopColor={initialSlide.gradientDark} />
              </linearGradient>

              {/* Subtle glossy satin surface sheen overlay */}
              <linearGradient ref={sheenGradRef} id="surfaceSheen" x1="10%" y1="0%" x2="90%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.01" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            {/* data-hero-card: the navbar hit-tests this to colour links over the card */}
            <rect data-hero-card="sized" x="0" y="0" width="1000" height="1000" rx={SHAPE_CORNER_RX} fill="url(#themeGradient)" />
            <rect x="0" y="0" width="1000" height="1000" rx={SHAPE_CORNER_RX} fill="url(#surfaceSheen)" />
          </svg>
          {/* The part of "FOUR LINES" that lies on the card, clipped to it. */}
          <div className="absolute inset-0 overflow-hidden rounded-[15%]">
            <div
              ref={cardLettersRef}
              className="absolute inset-0"
              style={
                {
                  rotate: "calc(var(--turn, 0) * -1deg)",
                  scale: "calc(1 / var(--grow, 1))",
                  "--letter-light": initialSlide.letterLight,
                  "--letter-shade": initialSlide.letterShade,
                } as CSSProperties
              }
            >
              <div className="absolute">
                <Wordmark onCard />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4. MAIN CENTRAL 3D PRODUCT STAGE (Spanning Center)
             - All four products stay mounted (stacked); only the active one is visible,
               so the picture that flies up from the row is already decoded
             - stageFlipRef carries the flight transform; each slide box carries its
               own visual-weight scale and is what gets measured
          ───────────────────────────────────────────────────────────── */}
      <div
        ref={stageLayerRef}
        className="absolute inset-x-0 bottom-[262px] top-[84px] flex items-center justify-center pointer-events-none sm:bottom-[320px] sm:top-24 lg:inset-0 lg:pb-8 lg:pt-4"
        style={{ zIndex: 10 }}
      >
        <div
          ref={productContainerRef}
          className="relative w-[86cqw] max-w-[940px] h-full lg:h-[54svh] max-h-[540px] transform-gpu will-change-transform"
          style={{ perspective: 1200, transformStyle: "preserve-3d" }}
        >
          <div ref={stageFlipRef} className="relative w-full h-full will-change-transform">
            {HERO_SLIDES.map((slide, sIdx) => {
              const isActive = sIdx === currentIndex;
              return (
                <div
                  key={slide.id}
                  ref={(el) => {
                    if (el) stageBoxRefs.current.set(slide.id, el);
                    else stageBoxRefs.current.delete(slide.id);
                  }}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 ${stageScaleClass(slide.id)}`}
                  style={{ opacity: isActive ? 1 : 0 }}
                >
                  {/* Phones and tablets: a plain soft shade instead of a shadow filter, which
                      Safari redraws on every step of a scroll. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[6%] inset-y-[12%] hidden translate-y-[8%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.26),rgba(0,0,0,0.12)_55%,transparent)] drawn:block"
                  />
                  <Image
                    src={slide.mainProduct.image}
                    alt={isActive ? slide.mainProduct.name : ""}
                    fill
                    priority={sIdx === initialIndex}
                    sizes={PRODUCT_SIZES}
                    className="object-contain object-center drop-shadow-[0_24px_38px_rgba(0,0,0,0.28)] drawn:filter-none"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          5. BOTTOM-LEFT TITLE & DESCRIPTION
             - Positioned completely on the pure white side
             - Guaranteed generous white margin with no clipping
          ───────────────────────────────────────────────────────────── */}
      <div className="absolute bottom-10 sm:bottom-14 lg:bottom-16 left-8 sm:left-14 lg:left-24 z-20 max-w-[360px] sm:max-w-md lg:max-w-[480px] pointer-events-auto">
        <h1
          ref={titleRef}
          aria-label={textSlide.title}
          className="font-display text-[min(2.6rem,10.7cqw)] sm:text-6xl lg:text-7xl xl:text-[86px] font-normal uppercase tracking-[-0.01em] text-[#0a0a0a] leading-none select-none drop-shadow-sm drawn:filter-none whitespace-nowrap"
        >
          {/* One span per character so the title can type itself in; keyed by
              slide so a swap mounts fresh nodes that are hidden before paint. */}
          {textSlide.title.split("").map((ch, i) => (
            <span key={`${textSlide.id}-${i}`} data-title-char aria-hidden="true" className="inline-block">
              {ch}
            </span>
          ))}
        </h1>

        <p
          ref={descRef}
          className="font-tertiary text-xs sm:text-sm lg:text-base xl:text-[17px] text-gray-400 font-semibold max-w-[min(270px,68cqw)] sm:max-w-sm lg:max-w-[440px] mt-3 leading-snug select-none"
        >
          {textSlide.description}
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          6. BOTTOM-RIGHT THUMBNAIL RING (the 3 inactive divisions)
             - Ring order: the next three divisions after the active one
             - The image box (thumbBoxRefs) carries the flight transform and has no
               CSS transitions of its own; hover effects stay on the button and img
          ───────────────────────────────────────────────────────────── */}
      <div className="absolute z-20 flex items-end pointer-events-auto bottom-40 right-4 gap-5 sm:bottom-52 sm:right-8 lg:bottom-16 lg:right-[6cqw] lg:gap-[1.6cqw] max-lg:gap-0 max-lg:w-[min(100%_-_2rem,420px)]">
        {queue.map((qIdx, slot) => {
          const otherSlide = HERO_SLIDES[qIdx];
          return (
            <button
              key={otherSlide.id}
              onClick={() => pickSlide(qIdx)}
              disabled={isTransitioning}
              aria-label={`Switch to ${otherSlide.divisionName} division`}
              className="flex flex-col items-center p-1.5 cursor-pointer group max-lg:flex-1 max-lg:min-w-0 max-lg:p-1"
            >
              <div
                ref={(el) => {
                  if (el) thumbBoxRefs.current.set(otherSlide.id, el);
                  else thumbBoxRefs.current.delete(otherSlide.id);
                }}
                className="relative w-20 h-14 lg:w-[clamp(76px,9.6cqw,160px)] lg:h-auto lg:aspect-[14/9] will-change-transform"
              >
                <Image
                  src={otherSlide.mainProduct.image}
                  alt={otherSlide.mainProduct.name}
                  fill
                  sizes={PRODUCT_SIZES}
                  className="object-contain object-center drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)] drawn:filter-none transition-transform duration-300 group-hover:scale-110 group-active:scale-95"
                />
              </div>
              <span
                data-thumb-label
                className={`font-tertiary text-[11px] lg:text-[clamp(11px,0.95cqw,14px)] font-bold uppercase tracking-wider mt-2 text-center truncate max-w-[120px] xl:max-w-[150px] max-lg:max-w-full opacity-90 group-hover:opacity-100 max-lg:opacity-100 transition-colors duration-500 ${
                  // On phones only the last one lies on the coloured card.
                  slot < 2 ? "max-sm:text-slate-900! max-sm:drop-shadow-none! max-sm:[text-shadow:none]!" : ""
                } ${
                  HERO_SLIDES[currentIndex].lightCard
                    ? "text-slate-900 max-lg:[text-shadow:0_1px_2px_rgba(255,255,255,0.6)]"
                    : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] drawn:filter-none max-lg:[text-shadow:0_1px_2px_rgba(0,0,0,0.75),0_0_8px_rgba(0,0,0,0.45)]"
                }`}
              >
                {otherSlide.divisionName}
              </span>
            </button>
          );
        })}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          7. CHEVRON NAVIGATION ARROWS (Left & Right Edges)
             - Positioned at outer borders to completely avoid colliding with sidebar
          ───────────────────────────────────────────────────────────── */}
      {/* Left Arrow Button */}
      <button
        onClick={() => { setAutoplayLocked(true); prevSlide(); }}
        disabled={isTransitioning}
        aria-label="Previous division slide"
        className="absolute left-2 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-gray-500 hover:text-black hover:scale-110 active:scale-95 transition-all cursor-pointer rounded-full hover:bg-black/5"
      >
        <ChevronLeft size={32} strokeWidth={2.5} />
      </button>

      {/* Right Arrow Button */}
      <button
        onClick={() => { setAutoplayLocked(true); nextSlide(); }}
        disabled={isTransitioning}
        aria-label="Next division slide"
        className="absolute right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-white/80 hover:text-white hover:scale-110 active:scale-95 transition-all cursor-pointer rounded-full hover:bg-white/10"
      >
        <ChevronRight size={32} strokeWidth={2.5} />
      </button>

      {/* Mobile Horizontal Division Bar */}
      <div className="lg:hidden absolute bottom-2 inset-x-0 z-20 flex items-center justify-center gap-2 px-4 pointer-events-auto">
        {HERO_SLIDES.map((slide, sIdx) => {
          const isCurrent = sIdx === currentIndex;
          return (
            <button
              key={slide.id}
              onClick={() => pickSlide(sIdx)}
              disabled={isTransitioning}
              aria-label={`Go to ${slide.divisionName}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${isCurrent ? "w-8" : "w-2.5 opacity-40"
                }`}
              style={{ backgroundColor: isCurrent ? slide.themeColor : "#94a3b8" }}
            />
          );
        })}
      </div>
    </section>
  );
}
