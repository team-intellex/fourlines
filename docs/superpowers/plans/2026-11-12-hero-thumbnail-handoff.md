# Hero Thumbnail Hand-off Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** When a division is picked, its thumbnail grows up into the main stage while the current product shrinks down into the right end of the thumbnail row, as one continuous GSAP motion.

**Architecture:** `HeroSection` keeps a `queue` of the three inactive slide indexes. `goToSlide(nextIndex, placement)` measures the stage and thumbnail boxes (First), flips state with `flushSync` (Last), inverts the moved elements with transforms, and plays one master timeline alongside the existing shape/colour/text tweens. All four stage images stay mounted so nothing has to load mid-flight.

**Tech Stack:** Next.js 16 App Router, React 19 (`flushSync`), GSAP 3.15, Tailwind v4, `next/image`.

**Spec:** `docs/superpowers/specs/2026-11-12-hero-thumbnail-handoff-design.md`

## Global Constraints

- `"use client"` stays at the top of `HeroSection.tsx`; GSAP targets are filtered for `null` before animating; every `<Image fill>` keeps a `sizes` prop.
- No new dependencies. No test runner exists; acceptance is `pnpm exec tsc --noEmit`, `pnpm lint`, and the browser probe in Task 3.
- Left nav, mobile dots, watermark, chevrons, autoplay interval (6500 ms) and the shape path are unchanged.

## Review Focus

1. Clicking while a flight is in progress must be ignored (buttons disabled + `transitioningRef`), never start a second timeline. → Task 3 probe clicks twice in one frame.
2. "Previous" must put the outgoing product at the **left** end and bring the right-most up. → Task 3 asserts row order after `prevSlide`.
3. Hover tilt active on the stage at click time must not skew the measured rects. → Task 2 resets tilt with `gsap.set` before measuring.
4. A `fromTo` placed later than 0 in the timeline must still apply its inverted start immediately (`immediateRender: true`), or the incoming product flashes full-size for a frame. → Task 3 asserts the stage scale on the first frame after click is < 0.3.
5. The title must not show the new text while fading out. → Task 2 drives the text from a separate `textIndex` set at 0.3 s.

---

### Task 1: Queue state, stacked stage images, shared image variant

**Files:**
- Modify: `src/components/HeroSection.tsx`

**Interfaces:**
- Produces: `type Placement = "end" | "start"`; `goToSlide(nextIndex: number, placement?: Placement): void`; state `queue: number[]` (initial `[1, 2, 3]`); refs `stageLayerRef` (outer stage layer, z-index), `stageFlipRef` (flight wrapper), `stageBoxRefs: Map<string, HTMLDivElement>` (per-slide scale wrappers), `thumbBoxRefs: Map<string, HTMLDivElement>` (per-slide thumbnail image boxes); const `PRODUCT_SIZES = "(max-width: 768px) 95vw, (max-width: 1200px) 85vw, 1100px"`.

- [ ] **Step 1: Replace `activeProductImage`/`activeProductName` state with `queue` state and a `textIndex` state**
  `const [queue, setQueue] = useState<number[]>([1, 2, 3]); const [textIndex, setTextIndex] = useState(0);` Title/description render from `HERO_SLIDES[textIndex]`; everything else from `currentIndex`.
- [ ] **Step 2: Stage renders all four slides stacked**
  Inside `productContainerRef`: `<div ref={stageFlipRef} className="relative w-full h-full will-change-transform">` containing, per slide, `<div ref={set stageBoxRefs[slide.id]} className={"absolute inset-0 " + scaleClass(slide.id)} style={{ opacity: slide index === currentIndex ? 1 : 0 }}>` with `<Image fill sizes={PRODUCT_SIZES} priority={index === 0} .../>`. Drop the `transition-transform` classes. `scaleClass` returns the existing per-product scale strings.
- [ ] **Step 3: Thumbnail row renders `queue.map`, same image variant**
  Each thumbnail's image box gets `ref={set thumbBoxRefs[slide.id]}` and `will-change-transform`; its `<Image>` uses `sizes={PRODUCT_SIZES}`. The label `<span>` gets `data-thumb-label`.
- [ ] **Step 4: Route every entry point through `goToSlide(nextIndex, placement)`**
  `nextSlide = () => goToSlide(queue[0], "end")`; `prevSlide = () => goToSlide(queue[queue.length - 1], "start")`; nav list, thumbnails and mobile dots call `goToSlide(idx, "end")`. Inside `goToSlide`, compute `d = placement === "end" ? 1 : -1` and `nextQueue = placement === "end" ? [...queue.filter(i => i !== nextIndex), currentIndex] : [currentIndex, ...queue.filter(i => i !== nextIndex)]`. Keep the existing shape/colour tweens; remove the product-opacity and thumbnail-row opacity tweens; set state via `flushSync` at t=0 (`setCurrentIndex`, `setQueue`) and `setTextIndex(nextIndex)` via `tl.call` at 0.3.
- [ ] **Step 5: Verify**
  Run: `pnpm exec tsc --noEmit && pnpm lint` → both exit 0. In the browser, from MOBILITY click STORAGE → row reads ENCLOSURE, RENTAL, MOBILITY; click the left chevron → STORAGE active again, row reads MOBILITY, ENCLOSURE, RENTAL.

### Task 2: FLIP flight

**Files:**
- Modify: `src/components/HeroSection.tsx`

**Interfaces:**
- Consumes: refs and `goToSlide` from Task 1.
- Produces: module-level pure helpers `containedSize(boxW: number, boxH: number, aspect: number): { w: number; h: number }` and `flipFrom(from: DOMRect, to: DOMRect, aspect: number): { x: number; y: number; scale: number }` (transform to apply to the element now at `to` so it appears at `from`; uniform scale from contained image widths; translate from box centres).

- [ ] **Step 1: Add the two helpers above `HeroSection`**
- [ ] **Step 2: In `goToSlide`, before `flushSync`: reset tilt and measure First**
  `gsap.killTweensOf(productContainerRef.current); gsap.set(productContainerRef.current, { rotateX: 0, rotateY: 0, scale: 1 })`. Record `stageRect = stageBoxRefs.get(current.id).getBoundingClientRect()`, `outgoingAspect` from that box's `<img>` natural size (fallback: rect ratio), `thumbRects` for every id in `queue`, `incomingAspect` from the clicked thumbnail's `<img>`.
- [ ] **Step 3: After `flushSync`: measure Last and invert**
  `newStageRect = stageBoxRefs.get(next.id)`, `newThumbRects` for every id in `nextQueue`. Then, with `immediateRender: true` on every `fromTo`:
  - incoming: `tl.fromTo(stageFlipRef, flipFrom(thumbRects[next.id], newStageRect, incomingAspect), { x: 0, y: 0, scale: 1, duration: 0.9, ease: "power3.inOut" }, 0.05)`
  - outgoing: `tl.fromTo(thumbBoxRefs.get(current.id), flipFrom(stageRect, newThumbRects[current.id], outgoingAspect), { x: 0, y: 0, scale: 1, duration: 0.8, ease: "power3.inOut" }, 0)`
  - remaining (ids in both queues): `tl.fromTo(box, { x: oldRect.left - newRect.left }, { x: 0, duration: 0.5, ease: "power3.out" }, 0.15)`
  - outgoing label (`[data-thumb-label]` inside that button): `tl.fromTo(label, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.45)`
  - `gsap.set(stageLayerRef, { zIndex: 25 })` at start; `onComplete` restores `zIndex: 10`, clears `transitioningRef`, `setIsTransitioning(false)`.
- [ ] **Step 4: Keep existing text tweens but drive from `textIndex`**
  Text out at 0 (0.25 s, `power2.in`, `y: -12*d`), `tl.call(() => setTextIndex(nextIndex), [], 0.3)`, text in at 0.4 (`fromTo` `y: 18*d`, 0.55 s, `power3.out`, `immediateRender: false`).
- [ ] **Step 5: Verify**
  Run: `pnpm exec tsc --noEmit && pnpm lint` → exit 0. Visual: slow-motion screenshots show the thumbnail growing into the stage and the product shrinking into the right slot, no flash of the full-size incoming product at t=0.

### Task 3: Browser probe acceptance

**Files:**
- None in repo (probe runs via chrome-devtools `evaluate_script`).

- [ ] **Step 1: Order assertions**
  From MOBILITY: click STORAGE → wait 1.3 s → row labels `["ENCLOSURE","RENTAL","MOBILITY"]`, h1 `STORAGE`. Click left chevron → wait → row `["MOBILITY","ENCLOSURE","RENTAL"]`, h1 `MOBILITY`... (prev brings right-most up and drops current at the left: expect `["STORAGE","ENCLOSURE","RENTAL"]`, h1 `MOBILITY`).
- [ ] **Step 2: Flight assertions (sample every rAF for 1.4 s after click)**
  First sampled frame after click: `stageFlipRef` computed scale < 0.3; outgoing thumb box scale > 3. Last frame: both scales within 0.01 of 1, `x`/`y` within 0.5 px of 0. Stage image opacity never changes. Shape turns exactly 90° per switch, monotonically, with per-frame steps < 6°, and rests at scale 1.
- [ ] **Step 3: Double-click guard**
  Click STORAGE then ENCLOSURE in the same frame → only one transition runs; h1 ends `STORAGE`.
- [ ] **Step 4: Commit when the user asks** (harness rule: commit only on request).
