# Content and assets

Where the site's copy, colours and images come from. The two source PDFs are not in git (see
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

## Cut-outs

The transparent PNGs in `public/images/<division>/cutouts/` are finished
assets, committed as they are. They were cut out of the deck photos once;
there is no script to rebuild them. To replace one, drop a new transparent PNG
in with the same file name. If `pnpm dev` is running, clear its image cache
afterwards (`rm -rf .next/dev/cache/images`).
