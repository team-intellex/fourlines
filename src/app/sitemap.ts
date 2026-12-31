import type { MetadataRoute } from "next";
import { postPath } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { DIVISIONS } from "@/lib/divisions";
import { hasPage } from "@/lib/products";
import { GALLERY } from "@/lib/gallery";
import { SITE_URL, absolute } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, posts } = await getContent();
  const pages = products.filter(hasPage);
  /** Photos for image search: each product's own, and the gallery's (without its computer-drawn pictures). */
  const pictures: Record<string, string[]> = {
    ...Object.fromEntries(pages.map((p) => [p.path, p.photos.map((x) => x.src)])),
    ...Object.fromEntries(posts.map((p) => [postPath(p), [p.image.src]])),
    "/gallery": GALLERY.map((p) => p.src),
  };
  return ["", ...DIVISIONS.map((d) => `/divisions/${d.id}`), "/products", ...pages.map((p) => p.path), "/gallery", "/certifications", "/policies", ...(posts.length ? ["/blog", ...posts.map(postPath)] : []), "/about", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
    ...(pictures[path]?.length && { images: pictures[path].map(absolute) }),
  }));
}
