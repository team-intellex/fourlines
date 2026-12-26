# Content and assets

Where the site's copy, colours and images come from, and how the product
cut-outs are made. The two source PDFs are not in git (see
[new-mac-setup.md](new-mac-setup.md)); keep them in `docs/`.

## Source files

### `Four Lines (1).pdf`: company profile deck (21 pages, 16:9)

| Page | Content |
| --- | --- |
| 1 | Cover, "FUTURE is here" |
| 2 | About Us (same text as the site's About copy) + "About Our Company" |
| 3 | Certifications: ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, UL 142, UL 58, DNV 2.7-1, DNV-ST-E273 2.7-3 |
| 4 | "Only publicly identifiable GCC ISO tank manufacturer", Al Ghail Industrial Zone |
| 5 | DNV type-approval certificates (2.7-4, 2.7-1) |
| 6 | Divisions org chart, one tagline per division |
| 7–10 | Mobility Division: "Navigate performance. Drive reliability.", 12 product categories, 18 photos |
| 11–13 | Storage & Process: "Enstore with confidence.", 12 categories, 12 photos |
| 14–15 | Enclosure & Systems: "WeShield what powers progress.", 12 categories, 6 photos |
| 16–17 | Rental & Service: "ServeOn demand. Always, all ways", 12 categories, 6 photos |
| 18 | Fuel storage tanks feature |
| 19 | "The Perfect Tanks" selling points |
| 20 | OEM customer logos (DP World, Dubai Petroleum, KOC, ADASI, Tristar, Sharjah Municipality, Al Rostamani, …) |
| 21 | Forward plan |

The deck's own division colours (blue / green / grey / yellow) are **not** the
site's: use the branding sheet below. Page 11 repeats Enclosure's description
under Storage (a deck error); the site uses its own Storage line.

### `fourlines demo.pdf`: design mock-ups (5 pages)

- Page 3: full Mobility page mock (hero → "Your Cargo. Our Mobility." intro →
  solutions grid → four-colour divisions accordion → light footer with a giant
  FOUR LINES wordmark). The photos in its middle section are a screenshot of an
  unrelated reference site: don't reuse them.
- Last page: **branding sheet**, the authoritative palette.

| Token | Colour |
| --- | --- |
| Brand blue | `#066cf4` (site UI uses `#1d4ed8`) |
| Mobility | `#250c78` indigo |
| Storage & Process | `#cbe635` lime (too light for text on white: use `#5f6f0a`) |
| Enclosure & Systems | `#0b7328` green |
| Rental & Service | `#ec642a` orange (text on white: `#c64a14`) |

## Where content lives in code

| File | Holds |
| --- | --- |
| `src/lib/divisions.ts` | Per division: names, colour, tagline, menu text, hero image, stats, product-category list |
| `src/lib/divisionContent.ts` | Per division: the sections under the hero (intro headline, lede, highlight pills, intro image, product grid items) and accent theme |
| `src/components/HeroSection.tsx` | Hero slides (product image, title, blurb per division) |

**Placeholder copy awaiting client approval:** in `divisionContent.ts`, the
intro headlines for Storage, Enclosure and Rental ("Your Fuel. Our Storage…",
"Your Power. Our Shield…", "Your Site. Our Service…"), the highlight pills and
the intro body paragraphs were written for the site, following the Mobility
pattern; they are not in the deck.

## Product images

| Folder | Contents |
| --- | --- |
| `public/images/mobility/` | Mobility photos (deck pp. 8–10) and `cutouts/` (transparent PNGs used by the grid) |
| `public/images/storage/`, `enclosure/`, `rental/` | Original photos extracted from the deck (pp. 12–13, 15, 17) and `cutouts/` |

Grid cards load `/images/<division>/cutouts/<image>.png`; the `image` names are
in `divisionContent.ts`.

Known limits of the deck photos (better originals from the client would fix
these): most are only 500–1200 px wide; UL Tanks and the orange 5000 IG Storage
Tank are soft; the Power Units photo cuts off the container top; Tank Leasing
(Rental) and Special Tanks (Storage) are the same photo.

## Rebuilding the cut-outs

Storage, Enclosure and Rental cut-outs are reproducible with one command
(macOS 14+, `swift`, `python3` with Pillow and numpy):

```bash
scripts/assets/build-cutouts.sh "docs/Four Lines (1).pdf"
rm -rf .next/dev/cache/images   # if pnpm dev is running (it caches old images)
```

What it does (`scripts/assets/`):

1. `extract-images.swift`: pulls the original embedded photos out of deck
   pages 12, 13, 15, 17. The deck shows them cropped in rounded frames; the
   originals are whole, so trucks and tanks aren't cut off.
2. Pre-crop where `deck-photos.txt` gives a box (Enclosures: to drop the factory
   wall behind the container).
3. `cutout.swift`: macOS Vision foreground mask
   (`VNGenerateForegroundInstanceMaskRequest`), full frame, transparent background.
4. `postprocess.py`: per-image fixes (the white background tank in Tankers,
   the cyan cast on the DNV tank), removes specks and loose fragments (Modular
   Units keeps only the cabin), softly fades sides where the product runs off
   the photo, crops to content.
5. Copies cut-outs to `public/images/<division>/cutouts/` and the originals
   (as JPEG) to `public/images/<division>/`.

`deck-photos.txt` maps each embedded photo (`p12-X11.jpg`, …) to its output name.
To add a photo: extract, find its file, add a line, re-run. For a new
background problem add a case to `fix()` in `postprocess.py`.

`render-pages.swift` renders whole PDF pages to PNG (useful for reading the
deck: `swift scripts/assets/render-pages.swift "docs/Four Lines (1).pdf" /tmp/pages 11,12 2`).
There is no poppler on these machines; these scripts use CoreGraphics instead.

The Mobility cut-outs were made earlier with the same Vision mask from the
deck photos in `public/images/mobility/`; they have no rebuild script.
