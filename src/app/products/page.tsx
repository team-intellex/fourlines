import type { Metadata } from "next";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import { getContent } from "@/lib/content";
import { hasPage, toCard } from "@/lib/products";
import { breadcrumbs, pageData, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "All Products: Trailers, Tanks & Enclosures",
  description:
    "Browse every Four Lines Industries product by division: trailers and tankers, storage and ISO tanks, enclosures and porta cabins, and rental equipment.",
  path: "/products",
});

export default async function ProductsPage() {
  const { products, categories } = await getContent();
  return (
    <div className="bg-white text-[#0a1230]">
      <JsonLd data={breadcrumbs([{ name: "Products", path: "/products" }])} />
      <JsonLd data={pageData("CollectionPage", "All products", "/products", products.filter(hasPage))} />
      <ProductCatalogue products={products.map(toCard)} categories={categories} />
      <Footer />
    </div>
  );
}
