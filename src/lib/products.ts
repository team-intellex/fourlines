import { DIVISIONS, DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";
import { DIVISION_CONTENT } from "@/lib/divisionContent";

/**
 * Every product shown on the site, built from the division grids in
 * divisionContent.ts.
 *
 * `details` only name things that can be seen in the product's own photo.
 * Real dimensions, capacities and ratings have not been supplied, so the
 * spec rows say "On request" instead of giving figures.
 */

export interface ProductDetail {
  label: string;
  /** Centre of the detail, as fractions of the photo. */
  x: number;
  y: number;
  zoom: number;
}

export interface Product {
  division: DivisionId;
  slug: string;
  name: string;
  src: string;
  /** Pixel size of the photo. */
  width: number;
  height: number;
  details: ProductDetail[];
  /** A stand-in until the real product is supplied: shown on the site, kept out of search engines. */
  demo: boolean;
}

const SIZES: Record<DivisionId, Record<string, [number, number]>> = {
  mobility: {
    "helipad-trailer": [489, 190],
    "low-bed-trailer": [500, 130],
    "cement-bulker": [404, 129],
    tippers: [410, 329],
    "a-frame-trailer": [1105, 332],
    "frac-tank": [765, 468],
    "armored-vehicle": [457, 327],
    "special-trailer": [493, 300],
    "acid-tanker": [563, 303],
    "oilfield-trailer": [434, 200],
    "tipper-trailer": [1752, 897],
    "porta-cabin-trailer": [453, 257],
    "fuel-system": [650, 595],
    "airport-trailer": [1083, 352],
    caravan: [782, 467],
    flatbed: [913, 431],
  },
  storage: {
    "iso-tank": [633, 476],
    "storage-tank": [581, 312],
    "ul-tank": [321, 287],
    "dnv-tank": [382, 377],
    "mobile-fuel-storage": [372, 182],
    "offshore-tanks": [529, 289],
    "acid-mixers": [1166, 512],
    "mud-tanks": [803, 620],
    "ul-certified-tanks": [686, 257],
    "special-tank": [451, 287],
    "skid-mounted-tank": [984, 898],
    "iso-tank-trailer": [427, 221],
  },
  enclosure: {
    "power-shelter": [1205, 1306],
    "site-office": [453, 257],
    enclosure: [666, 347],
    "power-unit": [459, 527],
    "porta-cabin": [477, 204],
    "modular-unit": [608, 599],
    structures: [722, 498],
    "skip-bins": [488, 266],
  },
  rental: {
    "mud-recirculation-tank": [803, 620],
    "portable-fuel-tank": [372, 182],
    trailer: [451, 232],
    "tank-leasing": [540, 343],
    "iso-tank-enclosure": [588, 435],
    tanker: [788, 638],
    "offshore-equipment": [832, 465],
    "frac-tank": [776, 307],
  },
};

/** Larger photos that replace the grid cut-out on the product page. */
const LARGE_PHOTO: Record<string, string> = {
  "mobility/tipper-trailer": "/images/equipment_original.png",
};

const DETAILS: Record<string, ProductDetail[]> = {
  "mobility/tipper-trailer": [
    { label: "Three axles", x: 0.4, y: 0.83, zoom: 2.5 },
    { label: "Ribbed steel body", x: 0.24, y: 0.44, zoom: 2.2 },
    { label: "Side access ladder", x: 0.545, y: 0.37, zoom: 2.4 },
    { label: "High-visibility markings", x: 0.75, y: 0.79, zoom: 2.4 },
  ],
  "mobility/frac-tank": [
    { label: "Access stairs", x: 0.29, y: 0.47, zoom: 1.9 },
    { label: "Top guard rails", x: 0.47, y: 0.12, zoom: 1.9 },
    { label: "Control box", x: 0.37, y: 0.67, zoom: 2.2 },
    { label: "Pipe connections", x: 0.19, y: 0.8, zoom: 2.2 },
  ],
  "mobility/caravan": [
    { label: "Air conditioning", x: 0.24, y: 0.26, zoom: 2.1 },
    { label: "Roof ladder", x: 0.68, y: 0.45, zoom: 1.9 },
    { label: "Twin axles", x: 0.85, y: 0.89, zoom: 2.1 },
  ],
  "storage/iso-tank": [
    { label: "Steel frame", x: 0.68, y: 0.55, zoom: 1.8 },
    { label: "Hazard placards", x: 0.42, y: 0.41, zoom: 2.2 },
    { label: "Corner castings", x: 0.93, y: 0.94, zoom: 2.2 },
  ],
  "enclosure/enclosure": [
    { label: "Double access doors", x: 0.3, y: 0.48, zoom: 1.9 },
    { label: "Ventilation louvres", x: 0.9, y: 0.45, zoom: 2 },
    { label: "Service door", x: 0.09, y: 0.6, zoom: 2.1 },
  ],
  "rental/tanker": [
    { label: "Top walkway", x: 0.45, y: 0.29, zoom: 1.8 },
    { label: "Landing legs", x: 0.35, y: 0.86, zoom: 2 },
    { label: "Tank body", x: 0.62, y: 0.42, zoom: 1.7 },
  ],
};

export const PRODUCTS: Product[] = DIVISIONS.flatMap(({ id }) =>
  DIVISION_CONTENT[id].solutions.items.map((item) => {
    const key = `${id}/${item.image}`;
    const [width, height] = SIZES[id][item.image];
    return {
      division: id,
      slug: item.image,
      name: item.name,
      src: item.demo ?? LARGE_PHOTO[key] ?? `/images/${id}/cutouts/${item.image}.png`,
      width,
      height,
      details: DETAILS[key] ?? [],
      demo: Boolean(item.demo),
    };
  })
);

export const DEFAULT_PRODUCT_PATH = "/products/mobility/tipper-trailer";

export const productPath = (p: Product) => `/products/${p.division}/${p.slug}`;

/** Names repeat across divisions, so titles carry the division too. */
export const productTitle = (p: Product) => `${p.name} – ${DIVISION_BY_ID[p.division].name}`;

/** Products that are real and may be shown to search engines; demo ones are left out. */
export const LISTED_PRODUCTS = PRODUCTS.filter((p) => !p.demo);

export const productsIn = (division: DivisionId) => PRODUCTS.filter((p) => p.division === division);

export function findProduct(division: string | undefined, slug: string | undefined) {
  return PRODUCTS.find((p) => p.division === division && p.slug === slug);
}

/** Spec rows. The wording comes from each division's own claims in divisions.ts. */
export const DIVISION_SPECS: Record<DivisionId, { label: string; value: string }[]> = {
  mobility: [
    { label: "Build", value: "Custom" },
    { label: "Terrain", value: "GCC tested" },
    { label: "Dimensions", value: "On request" },
    { label: "Payload", value: "On request" },
  ],
  storage: [
    { label: "Build", value: "Custom" },
    { label: "Standards", value: "Global" },
    { label: "Dimensions", value: "On request" },
    { label: "Capacity", value: "On request" },
  ],
  enclosure: [
    { label: "Fit-out", value: "Turnkey" },
    { label: "Climate", value: "Extreme" },
    { label: "Dimensions", value: "On request" },
    { label: "Power", value: "On request" },
  ],
  rental: [
    { label: "Supply", value: "For hire" },
    { label: "Terms", value: "Flexible" },
    { label: "Deployment", value: "Rapid" },
    { label: "Availability", value: "On request" },
  ],
};
