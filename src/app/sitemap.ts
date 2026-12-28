import type { MetadataRoute } from "next";
import { DIVISIONS } from "@/lib/divisions";
import { LISTED_PRODUCTS, productPath } from "@/lib/products";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...DIVISIONS.map((d) => `/divisions/${d.id}`), "/products", ...LISTED_PRODUCTS.map(productPath), "/about", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
