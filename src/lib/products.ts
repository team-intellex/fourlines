import { DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";

/**
 * What a product is, and small helpers that work on any list of them. The
 * products themselves come from content.ts.
 *
 * Every page and card lays itself out from this data. A name is enough to be
 * listed under its category; a photo gives it a picture card, and a summary a
 * page of its own.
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

export interface Category {
  division: DivisionId;
  name: string;
  text: string;
}

/** What a picture card, a list or a link needs to know about a product. */
export interface ProductCard {
  id: string;
  division: DivisionId;
  category: string;
  name: string;
  /** Its own page; without one it opens the enquiry form. */
  path?: string;
  photo?: ProductPhoto;
  /** More words the search should find it by. */
  words: string;
}

export interface Product extends ProductCard {
  slug: string;
  summary: string;
  /** Other names customers use for it. */
  otherNames: string[];
  specs: { label: SpecLabel; value: string }[];
  /** Additional details: anything short worth adding, such as the versions it is built in. */
  options: string[];
  /** The first one stands for the product everywhere; with none, a placeholder does. */
  photos: ProductPhoto[];
}

export type ProductPage = Product & { path: string };

export const hasPage = (p: Product): p is ProductPage => Boolean(p.path);
/** Shown with a picture. The others are listed by name. */
export const hasCard = (p: ProductCard) => Boolean(p.path || p.photo);

/** Leaves out the page's own details, for the parts that run in the browser. */
export const toCard = ({ id, division, category, name, path, photo, words }: Product): ProductCard => ({ id, division, category, name, path, photo, words });

/** Names repeat across divisions, so titles carry the division too when there is room for it. */
export const productTitle = (p: Product) => {
  const long = `${p.name} – ${DIVISION_BY_ID[p.division].name}`;
  return long.length <= 49 ? long : p.name;
};
