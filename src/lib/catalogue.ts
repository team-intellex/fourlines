import type { DivisionId } from "@/lib/divisions";
import { contactPath } from "@/lib/contact";
import { findProduct, productPath, type ProductPhoto } from "@/lib/products";

/**
 * One picture card. The All Products page and the division pages both show this
 * list, so a product added to it (later: from the CMS) appears in both places.
 */
export interface CatalogueCard {
  name: string;
  /** One of the division's categories in range.ts, for the filter. */
  category: string;
  href: string;
  /** False: the card opens the contact form instead. */
  hasPage: boolean;
  photo?: ProductPhoto;
  /** More words the search should find it by. */
  words: string;
  /** The names in range.ts that this card stands for. */
  covers: string[];
}

/** A product with its own page: name, picture and category come from products.ts. */
const page = (slug: string) => ({ slug });

/** A product with a photo but no page yet: its card opens the contact form with the name filled in. */
const photo = (name: string, category: string, file: string, width: number, height: number, covers: string[] = []) => ({ name, category, file, width, height, covers });

/** In the order they are shown. Give a product a page in products.ts, then swap its line here for `page(slug)`. */
const CARDS: Record<DivisionId, (ReturnType<typeof page> | ReturnType<typeof photo>)[]> = {
  mobility: [
    photo("Helipad Trailer", "Semi Trailer", "range/helipad-trailer", 979, 382),
    photo("Low Bed Trailer", "Semi Trailer", "range/low-bed-trailer", 806, 255, ["Lowbed"]),
    page("cement-bulk-carriers"),
    page("tipper-truck-bodies"),
    page("a-frame-trailers"),
    photo("Frac Tank", "Semi Trailer", "range/frac-tank-red", 1000, 608, ["Frac Tank Trailer"]),
    photo("Armored Vehicles", "Armored & Specialty Vehicles", "range/armored-vehicle", 912, 651),
    photo("Special Trailers", "Semi Trailer", "range/special-trailer", 493, 300),
    page("fuel-water-tankers"),
    photo("Oilfield Trailers", "Semi Trailer", "range/oilfield-trailer", 760, 399),
    photo("Trailer with Porta Cabin", "Mobile Units", "range/porta-cabin-trailer", 905, 509),
    photo("Fuel Tanker Systems", "Vehicle Mounted Body", "products/tanker-rear-cutout", 1556, 1429, ["Fuel Tanker Body"]),
    photo("Caravans", "Mobile Units", "products/office-cabin-cutout", 1564, 934),
    photo("Flatbed Trailer", "Semi Trailer", "range/flatbed-trailer", 1000, 480, ["Flatbed"]),
  ],
  storage: [
    page("iso-tanks"),
    photo("Diesel Storage Tanks", "Storage Tanks", "range/diesel-storage-tank", 1000, 531),
    photo("UL Tanks", "Storage Tanks", "range/ul-tank", 630, 563),
    photo("DNV Type Tanks", "Storage Tanks", "products/offshore-acid-tank-cutout", 856, 845),
    page("containerised-fuel-storage"),
    page("storage-tanks"),
    photo("Glycol Tanks", "Process Tanks", "range/glycol-tanks", 1000, 601),
    page("mixing-acid-tanks"),
    photo("Special Tanks", "Storage Tanks", "range/large-storage-tank", 793, 459),
    photo("ISO Tank Trailers", "ISO Tanks", "range/iso-tank-trailer", 1000, 377),
  ],
  enclosure: [
    page("generator-housings"),
    photo("Power Units", "Enclosures & Shelters", "range/power-unit", 706, 800),
    photo("Porta Cabins", "Enclosures & Shelters", "range/porta-cabins", 944, 395),
    photo("Modular Units", "Enclosures & Shelters", "range/modular-unit", 816, 800),
    photo("Structures", "Structural & Fabricated Systems", "range/steel-structure", 1000, 683),
    photo("Skip Bins", "Structural & Fabricated Systems", "range/skip-bins", 968, 508),
    page("e-houses-power-shelters"),
    page("site-offices-porta-cabins"),
  ],
  rental: [
    photo("Trailers", "General Equipment", "range/low-bed-hire", 893, 364),
    page("iso-frac-tank-leasing"),
    photo("Tankers", "General Equipment", "range/blue-tanker", 874, 800),
    page("tanker-trailer-hire"),
    photo("Offshore Equipment", "General Equipment", "range/offshore-baskets", 1000, 557),
    photo("Frac Tanks", "Storage Tanks (Rental Fleet)", "products/frac-tank-trailer-cutout", 1543, 592),
  ],
};

const build = (division: DivisionId): CatalogueCard[] =>
  CARDS[division].flatMap((c): CatalogueCard[] => {
    if ("slug" in c) {
      const p = findProduct(division, c.slug);
      if (!p) return [];
      return [{ name: p.name, category: p.category, href: productPath(p), hasPage: true, photo: p.photos[0], words: [p.summary, ...p.options, ...p.specs.map((s) => s.value)].join(" "), covers: [] }];
    }
    return [
      {
        name: c.name,
        category: c.category,
        href: contactPath({ division, product: c.name }),
        hasPage: false,
        photo: { src: `/images/${c.file}.webp`, width: c.width, height: c.height, alt: c.name, cutout: true },
        words: "",
        covers: c.covers,
      },
    ];
  });

export const CATALOGUE: Record<DivisionId, CatalogueCard[]> = {
  mobility: build("mobility"),
  storage: build("storage"),
  enclosure: build("enclosure"),
  rental: build("rental"),
};
