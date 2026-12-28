import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductStudio from "@/components/product/ProductStudio";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, fitDescription, pageMeta } from "@/lib/seo";
import { DIVISION_BY_ID } from "@/lib/divisions";
import { PRODUCTS, findProduct, productPath, productTitle } from "@/lib/products";

type Props = { params: Promise<{ division: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map(({ division, slug }) => ({ division, slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division, slug } = await params;
  const product = findProduct(division, slug);
  if (!product) return {};
  const d = DIVISION_BY_ID[product.division];
  return pageMeta({
    title: productTitle(product),
    description: fitDescription(`${product.name} by Four Lines Industries, UAE.`, d.description, "Ask for a quote."),
    path: productPath(product),
    index: !product.demo,
  });
}

export default async function ProductPage({ params }: Props) {
  const { division, slug } = await params;
  const product = findProduct(division, slug);
  if (!product) notFound();
  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: DIVISION_BY_ID[product.division].name, path: `/divisions/${product.division}` },
          { name: product.name, path: productPath(product) },
        ])}
      />
      <ProductStudio initial={product} />
      <Footer />
    </>
  );
}
