import "server-only";
import { cache } from "react";
import type { Certificate } from "@/lib/certifications";
import type { Post } from "@/lib/blog";
import type { GalleryPicture } from "@/lib/gallery";
import type { DivisionId } from "@/lib/divisions";
import type { Category, Product, ProductPhoto, SpecLabel } from "@/lib/products";
import { SANITY_PROJECT, fromSanity } from "@/lib/sanity";
import starter from "@/content/starter.json";

/**
 * The one source of everything the client manages: products, blog posts,
 * Gallery pictures and certificates. It comes from Sanity; until a project is connected in sanity.ts
 * it is the starter content that goes into Sanity first, in the same shape.
 */

/** The entry form's nine detail fields and what the site calls them. */
const SPECS: [key: string, label: SpecLabel][] = [
  ["type", "Type"],
  ["application", "Application"],
  ["build", "Build"],
  ["materials", "Materials"],
  ["capacity", "Capacity"],
  ["tankTypes", "Tank types"],
  ["standards", "Standards"],
  ["finish", "Finish"],
  ["delivery", "Delivery"],
];

interface RawProduct {
  id: string;
  division: DivisionId;
  category: string;
  name: string;
  slug: string | null;
  summary: string | null;
  otherNames: string[];
  specs: Record<string, string | null>;
  options: string[];
  photos: (Omit<ProductPhoto, "alt"> & { alt: string | null })[];
}

interface RawContent {
  categories: Category[];
  products: RawProduct[];
  posts: Post[];
  /** Null until the Gallery is published for the first time. */
  gallery: GalleryPicture[] | null;
  certificates: Certificate[];
}

const PHOTO = `"src": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, "cutout": asset->metadata.isOpaque == false, alt`;

const QUERY = `{
  "categories": *[_type == "category" && defined(name) && defined(division)] | order(coalesce(position, 9999) asc, name asc) {division, name, "text": coalesce(text, "")},
  "products": *[_type == "product" && defined(name) && defined(category->division)] | order(coalesce(position, 9999) asc, name asc) {
    "id": _id, "division": category->division, "category": category->name, name, "slug": slug.current, summary,
    "otherNames": coalesce(otherNames, []), "specs": coalesce(specs, {}), "options": coalesce(versions, []),
    "photos": coalesce(photos[defined(asset)] {${PHOTO}}, [])
  },
  "posts": *[_type == "post" && defined(slug.current) && defined(title) && defined(date) && defined(image.asset)] | order(date desc) {
    "id": _id, "slug": slug.current, title, "summary": coalesce(summary, ""), date, "category": coalesce(category, "company"),
    "image": image {${PHOTO}},
    "body": coalesce(body[] {..., _type == "image" => {${PHOTO}}}, [])
  },
  "gallery": *[_id == "gallery"][0].pictures[defined(asset)] {${PHOTO}, "id": _key, "caption": coalesce(caption, "Four Lines Industries"), group},
  "certificates": *[_type == "certificate" && defined(name) && defined(file.asset)] | order(coalesce(position, 9999) asc, name asc) {
    "id": _id, name, "about": coalesce(about, ""), validUntil, note, "file": file.asset->url, "picture": picture.asset->url
  }
}`;

function toProduct({ slug, summary, specs, photos, ...p }: RawProduct): Product {
  const pictures = photos.map((x) => ({ ...x, alt: x.alt || p.name }));
  const details = SPECS.flatMap(([key, label]) => (specs[key]?.trim() ? [{ label, value: specs[key].trim() }] : []));
  return {
    ...p,
    slug: slug ?? "",
    summary: summary ?? "",
    specs: details,
    photos: pictures,
    photo: pictures[0],
    path: slug && summary ? `/products/${p.division}/${slug}` : undefined,
    words: [summary ?? "", ...p.otherNames, ...p.options, ...details.map((s) => s.value)].join(" "),
  };
}

export const getContent = cache(async () => {
  const raw = SANITY_PROJECT ? await fromSanity<RawContent>(QUERY) : (starter as unknown as RawContent);
  return {
    ...raw,
    gallery: raw.gallery ?? [],
    products: raw.products.map(toProduct),
    posts: raw.posts.map((p) => ({ ...p, image: { ...p.image, alt: p.image.alt || p.title } })),
  };
});

/** Every name the enquiry form suggests, by division. */
export async function productNames(): Promise<Record<DivisionId, string[]>> {
  const names: Record<DivisionId, string[]> = { mobility: [], storage: [], enclosure: [], rental: [] };
  for (const p of (await getContent()).products) names[p.division].push(p.name, ...p.otherNames);
  for (const id of Object.keys(names) as DivisionId[]) names[id] = [...new Set(names[id])];
  return names;
}
