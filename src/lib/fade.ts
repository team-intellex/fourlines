/**
 * A gradient whose alpha eases out (smoothstep) instead of dropping in a
 * straight line, so the eye finds neither a start nor an end to it.
 * `from` and `to` are percentages down the element; `rgb` is "r g b".
 */
export function easedFade(rgb: string, alpha: number, from: number, to: number, steps = 12): string {
  const stops = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const eased = 1 - t * t * (3 - 2 * t);
    return `rgb(${rgb} / ${(alpha * eased).toFixed(4)}) ${(from + (to - from) * t).toFixed(2)}%`;
  });
  return `linear-gradient(to bottom, ${stops.join(", ")})`;
}
