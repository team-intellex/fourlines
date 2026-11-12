# Hero thumbnail hand-off — design

Date: 2026-11-12 · Component: `src/components/HeroSection.tsx`

## Intent

Picking a division in the hero should hand the product off between the
bottom-right thumbnail row and the main stage as one continuous motion:
the chosen thumbnail lifts out of the row and grows into the main product,
while the current main product shrinks and drops into the row. The coloured
shape keeps its rotation; the title and description keep their fade.

## Goals / non-goals / anti-goals

- Goals: shared-element hand-off; a rotating **ring** in the row; the
  coloured shape makes a real quarter turn per switch (not a nudge) while
  changing colour;
  every entry point (thumbnail, left nav, chevrons, keyboard, autoplay) uses it.
- Non-goals: left nav, mobile dots, watermark, chevron placement, autoplay
  timing, and the shape's path are unchanged.
- Anti-goals: a visible snap or blank frame at the swap; a blurry product
  mid-flight; thumbnails that jump instead of sliding.

## Ring rule

The four divisions form a ring in slide order. The row always shows the next
three after the active one (MOBILITY active → STORAGE, ENCLOSURE, RENTAL).
Picking a division k steps ahead rotates the ring by k: the chosen thumbnail
flies up, the row becomes the next three after the new active slide, the
outgoing product lands in its new slot, and the two that stay slide to theirs. "Next" is one step forward, "previous" one step
back; three steps forward is taken as one step back (the shorter way). The
coloured shape turns 90° per step in the same direction, so each division
always rests at its own angle (index × 90°) however it was reached.

## Approaches considered

1. **Move the real elements (chosen).** Measure first positions, flip React
   state synchronously (`flushSync`), measure last positions, invert with
   transforms, play with GSAP. No duplicate DOM, lands pixel-exact.
2. Persistent image layer gliding between fixed slots. Cleanest model for a
   queue but a rewrite of stage and row, plus resize re-snapping.
3. Fly clones in an overlay and cross-fade the originals. Most code and the
   clones must match the originals exactly.

## Motion (≈1.1 s, one GSAP timeline)

- t=0: the coloured shape turns 90° per ring step (180° for a two-step
  pick; the shorter way is always taken), eased in/out over ~1.0 s (1.15 s for
  two steps) and tucking to 0.94 scale at mid-turn. Steps accumulate, so each
  division rests at its own angle.
  It pivots on its own visual centre (right edge, ~66% down) so it turns in
  place and the colour stays on the right while its boundary sweeps through
  the middle. Hover tilt on the stage is reset;
  title/description fade out.
- t=0: FLIP. Incoming product starts at its thumbnail rect and grows into
  the stage (power3.inOut, ~0.9 s) with a slight tilt in the direction of
  travel. Outgoing product starts at the stage rect and shrinks into its new
  row slot (power3.inOut, ~0.8 s, starts ~0.05 s earlier), also with a small
  tilt. Remaining thumbnails slide to their new slots from ~0.05 s, picture
  and label together, easing in and out (no lurch from rest) and swinging
  about ±10° with a small scale dip on the way, so the row reads as turning
  with the shape. The new thumbnail's label fades in. The outgoing picture's
  drop shadow is counter-tweened so it stays the same visual size through the
  swap; the incoming picture keeps its static stage shadow.
- t=0: the old title's characters drop out one by one from the end (fade +
  rise, ~20 ms apart) and the description fades out. t≈0.3: title/description
  copy swaps synchronously while hidden. t≈0.95 (product has arrived): the new
  title types itself in, each character fading and rising into place (~55 ms
  apart, 0.3 s each); no caret. The description fades in as the last
  characters land.
- Colours: ENCLOSURE uses a deep teal (#0e6b7c, light #148a9c, dark #06434f,
  tint #e8f4f6) so it no longer reads as the same green as STORAGE.
- t≈0.25–0.75: gradient stops and section background morph, centred on
  mid-turn.
- t≈1.05: controls unlock (flight landed) even though the title may still be
  typing. A new pick kills the running timeline and starts from whatever is
  on screen; shape angles are absolute cumulative targets, so an interrupted
  turn still lands on the 90° grid.
- Shape: per the design mock, the coloured background is a large, very
  rounded square "card" (side = 1.6 × the larger viewport dimension, corner
  radius 15% of the side), tilted −12° at rest, placed so its rounded top-left
  corner sits at 47% / 18% of the hero on landscape screens (28% / 14% on
  portrait) with the rest running off the right and bottom. A rounded square
  is symmetric under a quarter turn, so every division rests on exactly the
  same shape showing exactly the same area. The depth gradient and sheen are
  counter-rotated each frame so the lighting stays fixed to the screen.
- Rotation: 90° per ring step about the card's own centre, a plain screen-space
  rotation on every viewport (no aspect correction needed for a pixel-sized
  card). The card is laid out from the hero's size on mount and on resize.
- Small screens (< lg): the thumbnail row sits above the title block and the
  stage/watermark shift up to match; thumbnails stay small until xl; labels get
  a translucent pill because the full-width row can cross the light side.
- Performance: the shape's shadow lives on a static, blurred shadow-only SVG
  layer under the gradient SVG, so the colour morph repaints only a plain
  gradient path. Measured at 120 Hz: average frame 8.4 ms during a switch
  (idle 8.3 ms), no mid-flight frame over 20 ms.
- The stage sits above the row while in flight (z-index bumped for the
  duration, restored after).

## Builder's calls

- Thumbnails use the same `sizes` as the stage image so both share one
  optimized URL per slide (no blurry scale-up, no extra download).
- Flight transforms go on a dedicated wrapper in each thumbnail that has no
  CSS transitions; hover transitions stay on the button/img.
- The per-product scale wrapper inside the stage is measured, not animated;
  the FLIP transform goes on a wrapper around it.
- Uniform scale is computed from the *contained* image size (object-contain
  with the image's natural aspect), so the picture, not the box, matches.
- All entry points route through one `goToSlide(nextIndex)`; direction and
  step count derive from ring distance.
