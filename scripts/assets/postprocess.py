"""Finish full-frame Vision cut-outs for the product grid.

    python3 postprocess.py <masks-dir> <out-dir> <deck-photos.txt>

For every entry in deck-photos.txt, reads <masks-dir>/<division>/<name>.png
(written by cutout.swift) and writes the finished cut-out to
<out-dir>/<division>/<name>.png:

1. per-image fixes (background objects Vision kept, colour casts);
2. drops specks and detached fragments (keeps pieces >= 6% of the largest);
3. softly fades any side where the product runs off the original photo,
   instead of leaving a hard straight cut;
4. crops to the content with a 2 px margin.

Needs Pillow and numpy (pip3 install pillow numpy).
"""

import os
import sys
from collections import deque

import numpy as np
from PIL import Image

# Complete products that only sit tight against the photo edge: no fade.
NO_FADE = {"storage/storage-tank", "rental/tanker"}
# Keep the single largest piece only (drop loose panels next to the product).
LARGEST_ONLY = {"enclosure/modular-unit"}


def components(mask):
    """4-connected component labels and sizes (index 0 = background)."""
    h, w = mask.shape
    labels = np.zeros((h, w), np.int32)
    sizes = [0]
    n = 0
    for y in range(h):
        for x in np.nonzero(mask[y] & (labels[y] == 0))[0]:
            if labels[y, x]:
                continue
            n += 1
            labels[y, x] = n
            queue = deque([(y, x)])
            count = 0
            while queue:
                cy, cx = queue.popleft()
                count += 1
                for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                    if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not labels[ny, nx]:
                        labels[ny, nx] = n
                        queue.append((ny, nx))
            sizes.append(count)
    return labels, np.array(sizes)


def fix(name, r, g, b, alpha):
    """Per-image corrections for things Vision gets wrong on these photos."""
    h, w = alpha.shape
    if name == "rental/tanker":
        # A white tank in the background (top left) gets masked in.
        neutral = (np.abs(r - b) < 35) & (np.abs(g - b) < 35) & (r > 100)
        region = np.zeros((h, w), bool)
        region[:405, :350] = True
        alpha[region & neutral] = 0
    if name == "storage/dnv-tank":
        # Cyan studio backdrop bleeds into the grey frame and railing.
        cyan = (b > r + 25) & (g > r + 10)
        lum = 0.3 * r + 0.59 * g + 0.11 * b
        for channel in (r, g, b):
            channel[cyan] = lum[cyan] * 0.97


def smoothstep(d, width):
    t = np.clip(d / width, 0, 1)
    return t * t * (3 - 2 * t)


def process(src, dst, name):
    a = np.asarray(Image.open(src).convert("RGBA")).astype(np.float32)
    h, w = a.shape[:2]
    r, g, b, alpha = a[..., 0], a[..., 1], a[..., 2], a[..., 3]

    fix(name, r, g, b, alpha)

    # Drop specks / detached fragments.
    labels, sizes = components(alpha > 40)
    biggest = sizes[1:].max()
    threshold = biggest if name in LARGEST_ONLY else biggest * 0.06
    keep = np.zeros(len(sizes), bool)
    keep[1:] = sizes[1:] >= threshold
    alpha[~keep[labels]] = 0

    # Which sides does the product run off the photo?
    ys, xs = np.nonzero(alpha > 40)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    bw, bh = x1 - x0 + 1, y1 - y0 + 1
    e = 3
    touch = {
        "left": x0 <= e and (alpha[:, :e] > 40).sum() > bh * 0.04,
        "right": x1 >= w - 1 - e and (alpha[:, -e:] > 40).sum() > bh * 0.04,
        "top": y0 <= e and (alpha[:e] > 40).sum() > bw * 0.04,
        "bottom": y1 >= h - 1 - e and (alpha[-e:] > 40).sum() > bw * 0.04,
    }
    if name in NO_FADE:
        touch = {k: False for k in touch}

    X = np.arange(w)[None, :].astype(np.float32)
    Y = np.arange(h)[:, None].astype(np.float32)
    fade = np.ones((h, w), np.float32)
    if touch["left"]:
        fade *= smoothstep(X - x0, bw * 0.14)
    if touch["right"]:
        fade *= smoothstep(x1 - X, bw * 0.14)
    if touch["top"]:
        fade *= smoothstep(Y - y0, bh * 0.14)
    if touch["bottom"]:
        fade *= smoothstep(y1 - Y, bh * 0.12)
    alpha *= fade

    out = np.dstack([r, g, b, alpha]).clip(0, 255).astype(np.uint8)
    ys, xs = np.nonzero(out[..., 3] > 8)
    pad = 2
    box = (max(xs.min() - pad, 0), max(ys.min() - pad, 0),
           min(xs.max() + 1 + pad, w), min(ys.max() + 1 + pad, h))
    image = Image.fromarray(out).crop(box)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    image.save(dst, optimize=True)
    faded = [k for k, v in touch.items() if v]
    print(f"{name:32s} {image.size[0]}x{image.size[1]}  fade={faded or '-'}")


def main():
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    masks, out, listing = sys.argv[1:]
    for line in open(listing):
        line = line.split("#")[0].strip()
        if not line:
            continue
        name = line.split()[1]
        process(f"{masks}/{name}.png", f"{out}/{name}.png", name)


if __name__ == "__main__":
    main()
