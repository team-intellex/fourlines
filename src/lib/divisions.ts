/**
 * The four Four Lines divisions, shared by the navbar, the hero and the
 * division-specific sections below the hero.
 *
 * Copy and product lists come from the company profile deck; colours from the
 * branding sheet (fourlines demo.pdf, last page).
 */

export type DivisionId = "mobility" | "storage" | "enclosure" | "rental";

/** The hero dispatches this (detail: DivisionId) whenever its active division changes. */
export const DIVISION_EVENT = "fourlines:division";
/** Anything may dispatch this (detail: DivisionId) to ask the hero to show a division. */
export const DIVISION_SELECT_EVENT = "fourlines:select-division";

export function selectDivision(id: DivisionId) {
  window.dispatchEvent(new CustomEvent<DivisionId>(DIVISION_SELECT_EVENT, { detail: id }));
}

export interface Division {
  id: DivisionId;
  /** Short uppercase name used by the navbar label and hero title. */
  shortName: string;
  /** Full display name. */
  name: string;
  /** Title split into lines for the tall divisions panel. */
  panelLines: string[];
  color: string;
  /** The same colour, dark enough to read as text on white and to carry white text. */
  ink: string;
  /** True when the colour is light enough that white text on it fails. */
  light?: boolean;
  tagline: string;
  /** One-liner shown in the navbar menu. */
  menuDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  stats: { value?: string; label: string }[];
  products: string[];
}

export const DIVISIONS: Division[] = [
  {
    id: "mobility",
    shortName: "MOBILITY",
    name: "Mobility",
    panelLines: ["MOBILITY"],
    color: "#250c78",
    ink: "#250c78",
    tagline: "Navigate performance. Drive reliability.",
    menuDescription: "Tank trailers, tippers & heavy transport",
    description:
      "From highways to heavy-duty haulage, our engineering keeps industries on the move.",
    image: "/images/products/tipper-trucks-clear-cutout.webp",
    imageAlt: "Fleet of Four Lines tipper trucks with bodies raised",
    stats: [
      { value: "17+", label: "Vehicle types" },
      { label: "GCC terrain tested" },
      { label: "Custom builds" },
    ],
    products: [
      "Trailers",
      "Truck / Vehicle Bodies",
      "Tankers",
      "Armored Vehicles",
      "Lowbeds",
      "Flatbeds",
      "Drawbars",
      "Camper Vans",
      "Cement Bulk Carriers",
      "Frac Tanks",
      "Trailers with Towers",
      "Special Purpose Vehicles",
    ],
  },
  {
    id: "storage",
    shortName: "STORAGE",
    name: "Storage & Process",
    panelLines: ["STORAGE &", "PROCESS"],
    color: "#cbe635",
    ink: "#5f6f0a",
    light: true,
    tagline: "Store. Process. Perform.",
    menuDescription: "Custom tanks, fuel stations & skids",
    description: "Engineered storage and process solutions for a safer, more efficient tomorrow.",
    image: "/images/products/containerised-fuel-storage-cutout.webp",
    imageAlt: "White Four Lines fuel storage unit with two tanks",
    stats: [
      { value: "50+", label: "Tank types" },
      { label: "Global standards" },
      { label: "Custom solutions" },
    ],
    products: [
      "Storage Tanks",
      "Pressure Vessels",
      "Modular Skids",
      "ISO Tanks",
      "UL Tanks",
      "DNV Tanks",
      "Silos",
      "Oilfield Equipment",
      "Mud Recirculation Tanks",
      "Acid Storage & Mixing Tanks",
      "Remote Filling Stations",
      "Dismantlable Fuel Storage Systems",
    ],
  },
  {
    id: "enclosure",
    shortName: "ENCLOSURE",
    name: "Enclosure & Systems",
    panelLines: ["ENCLOSURE", "& SYSTEMS"],
    color: "#0b7328",
    ink: "#0b7328",
    tagline: "We shield what powers progress.",
    menuDescription: "Acoustic modular generator enclosures",
    description: "Protecting technology, power, and people through smart enclosure solutions.",
    image: "/images/products/mobile-office-cabin-cutout.webp",
    imageAlt: "White trailer-mounted site office cabin",
    stats: [
      { value: "12", label: "Product lines" },
      { label: "Extreme climates" },
      { label: "Turnkey fit-out" },
    ],
    products: [
      "Enclosures",
      "Control Rooms",
      "Steel Structures",
      "Modular Units",
      "E-Houses",
      "Power Shelters",
      "Porta Cabins",
      "Technical Rooms",
      "Equipment Containers",
      "Generator Housings",
      "Site Offices",
      "Instrument Cabins",
    ],
  },
  {
    id: "rental",
    shortName: "RENTAL",
    name: "Rental & Service",
    panelLines: ["RENTAL &", "SERVICE"],
    color: "#ec642a",
    ink: "#c64a14",
    tagline: "Serve on demand. Always, all ways.",
    menuDescription: "ISO tanks, fleet rental & equipment",
    description:
      "Ready, reliable, and responsive solutions that perform whenever and wherever you need them.",
    image: "/images/products/diesel-tanker-rear-cutout.webp",
    imageAlt: "White Four Lines diesel tanker truck for hire",
    stats: [
      { value: "12", label: "Service lines" },
      { label: "Rapid deployment" },
      { label: "Flexible terms" },
    ],
    products: [
      "Equipment Rentals",
      "Generator & Tanker Rentals",
      "Temporary Power Units",
      "Mud Recirculation Tanks",
      "Trailer Hire",
      "Field Maintenance",
      "Site Office Cabins",
      "Acid Storage & Mixing Tanks",
      "Tank Leasing",
      "Turnkey Support Services",
      "Mobile Workshops",
      "Portable Fuel, Water & Chemical Tanks",
    ],
  },
];

export const DIVISION_BY_ID = Object.fromEntries(DIVISIONS.map((d) => [d.id, d])) as Record<
  DivisionId,
  Division
>;

export function isDivisionId(value: unknown): value is DivisionId {
  return typeof value === "string" && Object.hasOwn(DIVISION_BY_ID, value);
}

const TITLES: Record<DivisionId, string> = {
  mobility: "Mobility: Trailers, Tankers & Truck Bodies",
  storage: "Storage & Process: Tanks, Vessels & Skids",
  enclosure: "Enclosure & Systems: Cabins & Modular Units",
  rental: "Rental & Service: Tanks & Trailers",
};
/** The division page's title in the browser tab and in search results. */
export const divisionTitle = (id: DivisionId) => TITLES[id];

/**
 * Style for a shared part (menu, footer) on a page at `pathname`: on a division's
 * pages its accents take the division's colour, elsewhere they stay logo blue.
 */
export function pageAccent(pathname: string): React.CSSProperties | undefined {
  const [, section, id] = pathname.split("/");
  if ((section !== "divisions" && section !== "products") || !isDivisionId(id)) return undefined;
  return { ["--color-brand" as string]: DIVISION_BY_ID[id].ink };
}
