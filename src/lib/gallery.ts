import type { DivisionId } from "@/lib/divisions";

export interface GalleryPicture {
  src: string;
  width: number;
  height: number;
  /** Shown under the picture, and read out for it. */
  caption: string;
  /** "company" is the factory and sites. */
  group: DivisionId | "company";
  /** The product alone, without a scene behind it: phones show it whole. */
  cutout?: boolean;
}

/** The photos from the client's product file, with their captions. */
export const GALLERY: GalleryPicture[] = [
  { src: "/images/products/fuel-tanker-desert.webp", width: 1600, height: 1067, caption: "Fuel tanker semi-trailer", group: "mobility" },
  { src: "/images/products/glass-rack-trailer.webp", width: 1600, height: 1067, caption: "A-frame trailer with JAC tractor", group: "mobility" },
  { src: "/images/gallery/al-ghail-factory.webp", width: 1440, height: 810, caption: "The Four Lines factory in Al Ghail from the air", group: "company" },
  { src: "/images/products/iso-tank-green.webp", width: 1024, height: 682, caption: "ISO tank at the Al Ghail yard", group: "storage" },
  { src: "/images/products/genset-enclosure-louvres.webp", width: 1247, height: 1349, caption: "Generator housing with stacked louvres", group: "enclosure" },
  { src: "/images/products/tipper-fleet.webp", width: 1600, height: 1200, caption: "Tipper fleet ready for delivery", group: "mobility" },
  { src: "/images/products/tanker-mountain-road.webp", width: 1600, height: 1066, caption: "Tanker on a mountain road", group: "mobility" },
  { src: "/images/products/glass-rack-fleet.webp", width: 1600, height: 1067, caption: "A-frame trailer batch", group: "mobility" },
  { src: "/images/products/genset-container.webp", width: 1024, height: 682, caption: "Generator container at the factory", group: "enclosure" },
  { src: "/images/gallery/tanker-white.webp", width: 1600, height: 1067, caption: "Tanker truck", group: "mobility" },
  { src: "/images/products/a-frame-trailer-rear.webp", width: 1600, height: 1066, caption: "A-frame trailer at the factory", group: "mobility" },
  { src: "/images/products/iso-tanks-orange.webp", width: 708, height: 615, caption: "ISO tanks ready for lease", group: "rental", cutout: true },
  { src: "/images/gallery/iso-tank-platform.webp", width: 509, height: 491, caption: "Offshore tank with access platform", group: "storage", cutout: true },
  { src: "/images/products/fuel-tankers-white.webp", width: 1200, height: 800, caption: "Fuel tankers", group: "rental" },
  { src: "/images/products/control-room-interior.webp", width: 545, height: 456, caption: "Control room fit-out", group: "enclosure" },
  { src: "/images/products/horizontal-storage-tanks.webp", width: 896, height: 504, caption: "Horizontal storage tanks", group: "storage" },
  { src: "/images/products/site-office-cabin.webp", width: 1600, height: 1066, caption: "Trailer-mounted site office", group: "rental" },
  { src: "/images/products/fuel-tanker-pump-rear.webp", width: 1600, height: 1066, caption: "Tanker semi-trailer from behind, with its pump", group: "mobility" },
  { src: "/images/products/mixing-tanks.webp", width: 1200, height: 800, caption: "Mixing tanks for oilfield service", group: "rental" },
  { src: "/images/products/tanker-workshop.webp", width: 1200, height: 800, caption: "Tanker in the workshop", group: "rental" },
  { src: "/images/products/glass-racks-rows.webp", width: 1600, height: 901, caption: "A-frame trailers in the yard", group: "mobility" },
  { src: "/images/products/portable-fuel-tank.webp", width: 680, height: 340, caption: "Portable fuel tank", group: "rental" },
  { src: "/images/products/factory-yard-flag.webp", width: 768, height: 432, caption: "Factory yard", group: "company" },
  { src: "/images/products/tanker-blue-stripe.webp", width: 768, height: 432, caption: "Tanker with blue livery", group: "mobility" },
  { src: "/images/products/tipper-body-red.webp", width: 558, height: 447, caption: "Red Four Lines body on a tractor unit", group: "mobility", cutout: true },
  { src: "/images/gallery/port-aerial.webp", width: 1600, height: 899, caption: "Port and tank terminal from the air", group: "company" },
  { src: "/images/gallery/cement-bulk-carrier.webp", width: 1378, height: 701, caption: "Cement bulk carrier", group: "mobility" },
];
