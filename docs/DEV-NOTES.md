# Dev notes

Practical knowledge from working on this repo: problems that cost time once,
and how to check work.

## Dev server issues

**Old images after replacing a file in `public/images`.** `next dev` caches
optimized images in `.next/dev/cache/images` by URL and keeps serving the old
version (sometimes only for some widths, so one viewport looks different).
Fix: `rm -rf .next/dev/cache/images`. Production builds are not affected.

**Image optimizer deadlock (Next 16.3.6 dev).** All uncached `/_next/image`
requests hang forever at 0% CPU while static files still load. Symptoms:
product images with an empty `currentSrc`, `document.readyState` stuck at
`interactive`. Fix: restart `pnpm dev`. Check with
`curl -H "Accept: image/webp" "http://localhost:3000/_next/image?url=%2Fimages%2Fenclosure.png&w=1200&q=75"`
(should answer in ~0.5 s).

**Port in use.** A dev server is often already running; `pnpm dev` then fails
with `EADDRINUSE`. Reuse it (`lsof -iTCP -sTCP:LISTEN -P | grep node`).

**`AGENTS.md` header.** `next dev` re-adds the "This is NOT the Next.js you
know" block at the top of `AGENTS.md`. Keep it committed.

## Checking changes

Always: `pnpm exec tsc --noEmit && pnpm lint`, and `pnpm build` before deploying.

The page is driven by the hero's active division. To show a division from a
script or the browser console:

```js
window.dispatchEvent(new CustomEvent("fourlines:select-division", { detail: "storage" }));
// ids: mobility | storage | enclosure | rental
```

The hero answers with a `fourlines:division` event, and `DivisionSections`
swaps the sections below. Section anchors: `#overview` (intro), `#products` (grid).

**Headless screenshots** (when the browser MCP tools are busy): install
`playwright-core` in a temp folder and point it at the installed Chrome
(`executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`).
Dispatch the event above, wait ~2.5 s for the transition, scroll to
`#overview` / `#products`, screenshot the element. Hover a card to see its
highlighted (coloured) state.

## Hero transition probing

`HeroSection.tsx` uses a FLIP hand-off (thumbnail ↔ stage) on a 4-slot ring
with 90° shape steps. To measure it frame by frame:

- GSAP is not on `window`. To slow the transition, load the page with an init
  script that wraps `Date.now` (GSAP's ticker captures it at load) and scales it
  by `window.__slow`.
- With the chrome-devtools MCP, long awaits (> ~2 s) hit the protocol timeout:
  start a probe that writes to `window.__probeResult`, read it in a second call.
  `evaluate_script` can't load source files from outside the workspace.
- Useful checks: first-frame inverted scale on the stage (< 0.3) and on the
  outgoing thumbnail (> 3); label `getBoundingClientRect().left` continuity for
  the two remaining thumbnails; shape rotation unwrapped and summed (±90 per
  step, monotonic).
- Autoplay (6.5 s) races any probe that waits: run probes within ~5 s of a
  reload or a click.

## Performance lessons

- A CSS `drop-shadow` on the full-viewport shape SVG plus per-frame gradient
  repaint gave 58 ms frames; animating `filter` on the stage-sized image gave
  25 ms frames. Keep blurred shadows on static layers; never tween filters on
  big elements.
- Measure with an in-page `requestAnimationFrame` delta probe (idle is 8.3 ms
  on a 120 Hz display).

## Design decisions worth knowing

- All four divisions share one layout (`DivisionIntro` + `DivisionSolutions`),
  first designed for Mobility; only `divisionContent.ts` differs.
- Grids with 6 products use 3 columns so there is no half-empty row.
- The hero watermark ("FOUR LINES") has a soft dark shade only: a white
  top-left light was removed because it showed as a white haze over the
  coloured card.
- The desktop side menu pushes the hero and navbar aside instead of covering
  them (`html[data-menu-push]`, see `globals.css`); phones and tablets keep the
  overlay.
