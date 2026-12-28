import type { Metadata } from "next";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import { LISTED_PRODUCTS, productPath } from "@/lib/products";
import { breadcrumbs, pageData, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "All Products: Trailers, Tanks & Enclosures",
  description:
    "Browse every Four Lines Industries product by division: trailers and tankers, storage and ISO tanks, enclosures and porta cabins, and rental equipment.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="bg-white text-[#0a1230]">
      <JsonLd data={breadcrumbs([{ name: "Products", path: "/products" }])} />
      <JsonLd data={pageData("CollectionPage", "All products", "/products", LISTED_PRODUCTS.map((p) => ({ name: p.name, path: productPath(p) })))} />
      <ProductCatalogue />
      <Footer />
    </div>
  );
}
