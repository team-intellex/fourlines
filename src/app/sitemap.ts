import type { MetadataRoute } from "next";
import { REAL_POSTS, postPath } from "@/lib/blog";
import { DIVISIONS } from "@/lib/divisions";
import { PRODUCTS, productPath } from "@/lib/products";
import { GALLERY } from "@/lib/gallery";
import { SITE_URL } from "@/lib/seo";

/** Photos for image search: each product's own, and the gallery's (without its computer-drawn pictures). */
const IMAGES: Record<string, string[]> = {
  ...Object.fromEntries(PRODUCTS.map((p) => [productPath(p), p.photos.map((x) => x.src)])),
  "/gallery": GALLERY.filter((p) => !p.design).map((p) => p.src),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...DIVISIONS.map((d) => `/divisions/${d.id}`), "/products", ...PRODUCTS.map(productPath), "/gallery", "/certifications", "/policies", ...(REAL_POSTS.length ? ["/blog", ...REAL_POSTS.map(postPath)] : []), "/about", "/contact"].map((path) => {
    const images = IMAGES[path];
    return { url: `${SITE_URL}${path}`, ...(images?.length && { images: images.map((src) => `${SITE_URL}${src}`) }) };
  });
}
