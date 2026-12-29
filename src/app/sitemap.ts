import type { MetadataRoute } from "next";
import { REAL_POSTS, postPath } from "@/lib/blog";
import { DIVISIONS } from "@/lib/divisions";
import { PRODUCTS, productPath } from "@/lib/products";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...DIVISIONS.map((d) => `/divisions/${d.id}`), "/products", ...PRODUCTS.map(productPath), "/gallery", "/certifications", "/policies", ...(REAL_POSTS.length ? ["/blog", ...REAL_POSTS.map(postPath)] : []), "/about", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
