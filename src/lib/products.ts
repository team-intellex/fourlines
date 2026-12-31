import { DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";

/**
 * Four Lines' products, from the product file the client supplied. Each entry
 * is plain data (text, a list of specs, a list of photos), one document per
 * product, so the same shape can later come from a CMS such as Sanity.
 *
 * Every page and card lays itself out from this data. Only division, slug, name
 * and summary are needed: a product with no photos yet gets a placeholder, and
 * missing specs or options simply leave their place to the rest.
 *
 * Photos are real ones only, no renders. Cut-outs are made from those photos.
 */

export interface ProductPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** The product alone on a transparent background. Otherwise the photo keeps its own background. */
  cutout?: boolean;
}

export type SpecLabel = "Type" | "Application" | "Build" | "Materials" | "Capacity" | "Tank types" | "Standards" | "Finish" | "Delivery";

export interface Product {
  division: DivisionId;
  slug: string;
  /** One of the division's categories in range.ts. */
  category: string;
  name: string;
  summary: string;
  specs: { label: SpecLabel; value: string }[];
  /** Versions it is built in. */
  options: string[];
  /** The first one stands for the product everywhere; with none, a placeholder does. */
  photos: ProductPhoto[];
}

const photo = (name: string, width: number, height: number, alt: string): ProductPhoto => ({
  src: `/images/products/${name}.webp`,
  width,
  height,
  alt,
  cutout: name.endsWith("-cutout"),
});

export const PRODUCTS: Product[] = [
  {
    division: "mobility",
    slug: "fuel-water-tankers",
    category: "Semi Trailer",
    name: "Fuel & Water Tankers",
    summary: "Semi-trailer and truck-mounted tankers for fuel, water and liquid products, built for long hauls on GCC roads.",
    specs: [
      { label: "Type", value: "Semi-trailer or truck-mounted" },
      { label: "Application", value: "Fuel, water, liquid chemicals" },
      { label: "Build", value: "Single or multi-compartment" },
      { label: "Materials", value: "Carbon steel, stainless 304 or 316L, aluminium" },
      { label: "Capacity", value: "Under 2,500 L to over 250,000 L" },
      { label: "Standards", value: "Built to client specification" },
      { label: "Finish", value: "Custom livery and branding" },
      { label: "Delivery", value: "Single units or fleets" },
    ],
    options: ["Semi-trailer", "Truck-mounted", "Multi-compartment"],
    photos: [
      photo("white-tanker-cutout", 2188, 1214, "White tanker semi-trailer behind a tractor unit"),
      photo("fuel-tanker-desert", 1600, 1067, "Yellow fuel tanker semi-trailer"),
      photo("fuel-tanker-pump-rear", 1600, 1066, "Yellow tanker semi-trailer from behind, with its pump"),
      photo("fuel-tankers-white", 1200, 800, "White fuel tankers seen from behind in the yard"),
      photo("tanker-mountain-road", 1600, 1066, "Tanker on a mountain road"),
      photo("tanker-blue-stripe", 768, 432, "White tanker truck with a blue stripe at the factory"),
    ],
  },
  {
    division: "mobility",
    slug: "tipper-truck-bodies",
    category: "Vehicle Mounted Body",
    name: "Tipper & Truck Bodies",
    summary: "Heavy-duty tipper bodies and truck bodies for quarry, construction and bulk haulage.",
    specs: [
      { label: "Type", value: "Tipper, box and skip bodies" },
      { label: "Application", value: "Quarry, aggregate, construction" },
      { label: "Build", value: "Mounted on the chassis you choose" },
      { label: "Standards", value: "Built to client specification" },
      { label: "Finish", value: "Custom colours and branding" },
      { label: "Delivery", value: "Single units or fleets" },
    ],
    options: ["Tipper body", "Box body", "Skip body"],
    photos: [
      photo("tipper-trucks-cutout", 2239, 1169, "Fleet of six Four Lines tipper trucks with bodies raised"),
      photo("tipper-fleet", 1600, 1200, "Six Four Lines tipper trucks lined up with bodies raised"),
      photo("tipper-trucks-jac", 640, 426, "Tipper trucks with a raised body outside the factory"),
      photo("tipper-body-red", 558, 447, "Red Four Lines high-sided body on a trailer"),
      photo("factory-yard-flag", 768, 432, "Red high-sided trailer leaving the Four Lines yard"),
    ],
  },
  {
    division: "mobility",
    slug: "a-frame-trailers",
    category: "Semi Trailer",
    name: "A-Frame Trailers",
    summary: "A-frame rack trailers for flat and fragile loads, built in batches at our Al Ghail factory.",
    specs: [
      { label: "Type", value: "A-frame rack semi-trailer" },
      { label: "Application", value: "Flat, upright and fragile loads" },
      { label: "Build", value: "Steel A-frame with tie-down points" },
      { label: "Standards", value: "Built to client specification" },
      { label: "Finish", value: "Painted to order" },
      { label: "Delivery", value: "Batch production" },
    ],
    options: ["Single A-frame", "Double A-frame"],
    photos: [
      photo("a-frame-trailers-cutout", 2210, 698, "White Four Lines A-frame trailers"),
      photo("a-frame-trailer-rear", 1600, 1066, "White Four Lines A-frame trailer from behind at the factory"),
      photo("glass-rack-trailer", 1600, 1067, "A-frame trailer behind a tractor unit"),
      photo("glass-rack-fleet", 1600, 1067, "Batch of white Four Lines A-frame trailers"),
      photo("glass-racks-rows", 1600, 901, "Rows of A-frame trailers from above"),
    ],
  },
  {
    division: "mobility",
    slug: "cement-bulk-carriers",
    category: "Semi Trailer",
    name: "Cement Bulk Carriers",
    summary: "Pneumatic bulk carrier trailers for cement and dry powders, with tri-axle running gear.",
    specs: [
      { label: "Type", value: "Bulk carrier semi-trailer" },
      { label: "Application", value: "Cement, fly ash, dry powders" },
      { label: "Build", value: "Tri-axle, pneumatic discharge" },
      { label: "Standards", value: "Built to client specification" },
      { label: "Finish", value: "Custom colours and branding" },
      { label: "Delivery", value: "Single units or fleets" },
    ],
    options: ["V-shape tank", "W-shape tank"],
    // The client's design picture: they have no photo of a finished one yet.
    photos: [
      photo("cement-bulker-blue-cutout", 1453, 506, "Blue Four Lines cement bulk carrier, design picture"),
    ],
  },
  {
    division: "storage",
    slug: "iso-tanks",
    category: "ISO Tanks",
    name: "ISO Tanks",
    summary: "ISO tank containers and offshore tank units in standard frames, for transport and on-site storage.",
    specs: [
      { label: "Type", value: "ISO and offshore tank units" },
      { label: "Application", value: "Fuel, chemicals, offshore service" },
      { label: "Build", value: "Framed tank, access platform option" },
      { label: "Tank types", value: "UN portable tanks, T1 to T23" },
      { label: "Standards", value: "ISO, DNV 2.7-1, IMDG" },
      { label: "Finish", value: "Coated to client colours" },
      { label: "Delivery", value: "Also available to lease" },
    ],
    options: ["Standard frame", "With access platform", "Offshore (DNV)"],
    photos: [
      photo("green-iso-tank-cutout", 1219, 748, "Green Four Lines ISO tank container"),
      photo("iso-tank-green", 1024, 682, "Green Four Lines ISO tank in the yard"),
      photo("offshore-acid-tank-cutout", 856, 845, "Offshore tank in a steel frame with an access platform"),
      photo("iso-tanks-orange", 708, 615, "ISO tanks in orange frames"),
    ],
  },
  {
    division: "storage",
    slug: "containerised-fuel-storage",
    category: "Storage Tanks",
    name: "Containerised Fuel Storage",
    summary: "Containerised fuel storage and dispensing systems that ship as a unit and connect on site.",
    specs: [
      { label: "Type", value: "Tank in container frame" },
      { label: "Application", value: "Site fuel storage and dispensing" },
      { label: "Build", value: "Integrated dispensing kit" },
      { label: "Materials", value: "Carbon steel, stainless 304 or 316L, aluminium" },
      { label: "Capacity", value: "Under 2,500 L to over 250,000 L" },
      { label: "Standards", value: "UL 142" },
      { label: "Finish", value: "Branded white finish" },
      { label: "Delivery", value: "Ships as one unit" },
    ],
    options: ["Single tank", "Twin tank", "With remote fill"],
    // The client's design pictures: they have no photo of a finished one yet.
    photos: [
      photo("containerised-fuel-storage-cutout", 2186, 1067, "White Four Lines containerised fuel storage unit with two tanks, design picture"),
    ],
  },
  {
    division: "storage",
    slug: "storage-tanks",
    category: "Storage Tanks",
    name: "Storage Tanks",
    summary: "Above-ground and underground steel tanks for fuel and process liquids, from compact units to large-capacity storage.",
    specs: [
      { label: "Type", value: "Horizontal, vertical, underground" },
      { label: "Application", value: "Fuel, water, process liquids" },
      { label: "Build", value: "Steel, single or double wall" },
      { label: "Materials", value: "Carbon steel, stainless 304 or 316L, aluminium" },
      { label: "Capacity", value: "Under 2,500 L to over 250,000 L" },
      { label: "Standards", value: "UL 142, UL 58, ASME" },
      { label: "Finish", value: "Coated to client colours" },
      { label: "Delivery", value: "Dismantlable options" },
    ],
    options: ["Above ground", "Underground", "Portable"],
    photos: [
      photo("jet-fuel-storage-tanks-cutout", 1651, 728, "Row of horizontal steel fuel storage tanks"),
      photo("horizontal-storage-tanks", 896, 504, "Horizontal jet fuel storage tanks"),
      photo("portable-fuel-tank", 680, 340, "Red portable diesel tank"),
    ],
  },
  {
    division: "storage",
    slug: "mixing-acid-tanks",
    category: "Process Tanks",
    name: "Mixing & Acid Tanks",
    summary: "Acid storage and mixing tanks and mud recirculation tanks for oilfield service.",
    specs: [
      { label: "Type", value: "Acid, mixing, mud recirculation" },
      { label: "Application", value: "Oilfield and process service" },
      { label: "Build", value: "Skid-mounted with lifting points" },
      { label: "Materials", value: "Carbon steel, stainless 304 or 316L, aluminium" },
      { label: "Capacity", value: "Under 2,500 L to over 250,000 L" },
      { label: "Standards", value: "Built to client specification" },
      { label: "Finish", value: "Colour coded by duty" },
      { label: "Delivery", value: "Also available to lease" },
    ],
    options: ["Acid storage", "Mixing", "Mud recirculation"],
    photos: [
      photo("blue-mud-tanks-cutout", 1593, 1248, "Blue mud recirculation tanks"),
      photo("mixing-tanks", 1200, 800, "Yellow and blue framed glycol and chemical tanks"),
      photo("mud-recirculation-tanks", 1200, 800, "Blue mud recirculation tanks at the Four Lines factory"),
    ],
  },
  {
    division: "enclosure",
    slug: "generator-housings",
    category: "Enclosures & Shelters",
    name: "Generator Housings",
    summary: "Acoustic and weatherproof containerised housings for generators and power equipment.",
    specs: [
      { label: "Type", value: "Containerised housing" },
      { label: "Application", value: "Gensets, power packs, compressors" },
      { label: "Build", value: "Container frame, louvres, access doors" },
      { label: "Standards", value: "CSC, DNV" },
      { label: "Finish", value: "Designed for GCC heat and dust" },
      { label: "Delivery", value: "Turnkey" },
    ],
    options: ["Standard", "Acoustic", "Stacked louvres"],
    photos: [
      photo("generator-container-cutout", 1619, 845, "Containerised generator housing with louvres and access doors"),
      photo("genset-container", 1024, 682, "Generator container at the Four Lines factory"),
      photo("genset-enclosure-louvres", 1247, 1349, "Generator housing with stacked louvres"),
    ],
  },
  {
    division: "enclosure",
    slug: "e-houses-power-shelters",
    category: "Enclosures & Shelters",
    name: "E-Houses & Power Shelters",
    summary: "Prefabricated electrical houses, control rooms and power shelters delivered fitted out and ready to connect.",
    specs: [
      { label: "Type", value: "E-houses, control rooms" },
      { label: "Application", value: "Power, substations, process plants" },
      { label: "Build", value: "HVAC, lighting, cable trays" },
      { label: "Standards", value: "DNV, CSC, EX rated options" },
      { label: "Finish", value: "Fitted out to your layout" },
      { label: "Delivery", value: "Turnkey" },
    ],
    options: ["E-house", "Control room", "Technical room"],
    photos: [
      photo("acoustic-louvre-unit-cutout", 2251, 2569, "Power shelter with stacked louvres"),
      photo("control-room-interior", 545, 456, "Inside a fitted-out Four Lines control room"),
    ],
  },
  {
    division: "enclosure",
    slug: "site-offices-porta-cabins",
    category: "Enclosures & Shelters",
    name: "Site Offices & Porta Cabins",
    summary: "Site offices, porta cabins and instrument cabins, skid or trailer mounted.",
    specs: [
      { label: "Type", value: "Offices, porta and instrument cabins" },
      { label: "Application", value: "Construction and oilfield sites" },
      { label: "Build", value: "Air conditioning, electrics, furniture" },
      { label: "Standards", value: "Built to client specification" },
      { label: "Finish", value: "Branded to order" },
      { label: "Delivery", value: "Also available to hire" },
    ],
    options: ["Skid mounted", "Trailer mounted"],
    photos: [
      photo("mobile-office-cabin-cutout", 1532, 1020, "Trailer-mounted white site office cabin"),
      photo("site-office-cabin", 1600, 1066, "Trailer-mounted site office at the factory"),
      photo("porta-cabin", 507, 366, "Porta cabin shells being built"),
    ],
  },
  {
    division: "rental",
    slug: "tanker-trailer-hire",
    category: "Field & Site Services",
    name: "Tanker & Trailer Hire",
    summary: "Tankers and trailers on hire for projects and peak demand, backed by our own workshop.",
    specs: [
      { label: "Type", value: "Tankers, trailers, bulk carriers" },
      { label: "Application", value: "Projects and peak demand" },
      { label: "Build", value: "Maintained in our workshop" },
      { label: "Standards", value: "Inspected before every hire" },
      { label: "Finish", value: "Field maintenance included" },
      { label: "Delivery", value: "Rapid, across the UAE" },
    ],
    options: ["Short term", "Long term"],
    photos: [
      photo("diesel-tanker-rear-cutout", 1947, 1807, "White Four Lines diesel tanker truck for hire"),
      photo("fuel-tankers-white", 1200, 800, "White fuel tankers ready in the yard"),
      photo("tanker-workshop", 1200, 800, "Tanker in the Four Lines workshop"),
      photo("tanker-blue-stripe", 768, 432, "White tanker truck with a blue stripe at the factory"),
      photo("tanker-trailer-blue", 1210, 681, "Blue tanker trailer in the yard"),
      photo("lowbed-trailer", 544, 306, "Four Lines lowbed trailer seen from behind"),
    ],
  },
  {
    division: "rental",
    slug: "iso-frac-tank-leasing",
    category: "ISO Tanks (Rental Fleet)",
    name: "ISO & Frac Tank Leasing",
    summary: "ISO tanks, frac tanks and mixing tanks on lease for oilfield and industrial sites.",
    specs: [
      { label: "Type", value: "ISO, frac and mixing tanks" },
      { label: "Application", value: "Oilfield and industrial sites" },
      { label: "Build", value: "Inspected and serviced" },
      { label: "Standards", value: "ISO, DNV" },
      { label: "Finish", value: "Flexible lease periods" },
      { label: "Delivery", value: "Delivered to site" },
    ],
    options: ["ISO tank", "Frac tank", "Mixing tank"],
    photos: [
      photo("iso-tank-for-hire-cutout", 1161, 869, "Green ISO tank container for lease"),
      photo("frac-tank-trailer-cutout", 1543, 592, "Red Four Lines frac tank on a tractor unit"),
      photo("frac-tank-road", 1800, 1200, "Red Four Lines frac tank on the road"),
      photo("iso-tanks-orange", 708, 615, "ISO tanks in orange frames"),
      photo("mixing-tanks", 1200, 800, "Yellow and blue framed glycol and chemical tanks"),
    ],
  },
];

export const productPath = (p: Product) => `/products/${p.division}/${p.slug}`;

/** Names repeat across divisions, so titles carry the division too when there is room for it. */
export const productTitle = (p: Product) => {
  const long = `${p.name} – ${DIVISION_BY_ID[p.division].name}`;
  return long.length <= 49 ? long : p.name;
};

export const productsIn = (division: DivisionId) => PRODUCTS.filter((p) => p.division === division);

export function findProduct(division: string | undefined, slug: string | undefined) {
  return PRODUCTS.find((p) => p.division === division && p.slug === slug);
}
