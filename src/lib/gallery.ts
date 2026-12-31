import type { DivisionId } from "@/lib/divisions";

export interface GalleryPicture {
  src: string;
  width: number;
  height: number;
  /** Shown under the picture, and read out for it. */
  caption: string;
  /** "company" is the factory and sites. */
  group: DivisionId | "company";
  /** Drawn on a computer, not a photo. Said under the enlarged picture only. */
  design?: boolean;
  /** The product alone, without a scene behind it: phones show it whole. */
  cutout?: boolean;
}

/** Every picture in the client's product file, with its captions. Photos first, then design images. */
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
  { src: "/images/gallery/tipper-quarry.webp", width: 1248, height: 744, caption: "Tipper truck on quarry duty", group: "mobility", design: true },
  { src: "/images/gallery/tanker-render.webp", width: 1191, height: 736, caption: "Tanker trailer", group: "mobility", design: true },
  { src: "/images/gallery/containerised-fuel-storage.webp", width: 1344, height: 674, caption: "Containerised fuel storage", group: "storage", design: true },
  { src: "/images/gallery/enclosures-sunset.webp", width: 1536, height: 1024, caption: "Enclosures on site at sunset", group: "enclosure", design: true },
  { src: "/images/gallery/tanker-render-side.webp", width: 1262, height: 736, caption: "Tanker trailer from the side", group: "mobility", design: true },
  { src: "/images/gallery/storage-tanks-render.webp", width: 1184, height: 766, caption: "Storage tank range", group: "storage", design: true },
  { src: "/images/gallery/cement-bulk-carrier.webp", width: 1378, height: 701, caption: "Cement bulk carrier", group: "mobility", design: true },
  { src: "/images/gallery/tipper-tanker-sunset.webp", width: 1184, height: 764, caption: "Tipper and tanker at dusk", group: "mobility", design: true },
  { src: "/images/gallery/containerised-fuel-tank.webp", width: 648, height: 542, caption: "Containerised fuel tank", group: "storage", design: true, cutout: true },
  { src: "/images/gallery/new-office.webp", width: 696, height: 583, caption: "New office building", group: "company", design: true },
  { src: "/images/gallery/aerial-facility-future.webp", width: 1055, height: 1491, caption: "Fuel storage and tanker facility from the air", group: "company", design: true },
  { src: "/images/gallery/cement-bulk-blue.webp", width: 732, height: 341, caption: "Blue cement bulk carrier", group: "mobility", design: true, cutout: true },
];
