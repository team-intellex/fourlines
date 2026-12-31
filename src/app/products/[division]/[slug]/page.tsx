import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPath from "@/components/product/ProductPath";
import ProductScreen from "@/components/product/ProductScreen";
import { stepsFor } from "@/components/product/steps";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, fitDescription, pageMeta } from "@/lib/seo";
import { DIVISION_BY_ID } from "@/lib/divisions";
import { getContent } from "@/lib/content";
import { hasPage, productTitle, toCard } from "@/lib/products";

type Props = { params: Promise<{ division: string; slug: string }> };

export async function generateStaticParams() {
  return (await getContent()).products.filter(hasPage).map(({ division, slug }) => ({ division, slug }));
}

const find = async (params: Props["params"]) => {
  const { division, slug } = await params;
  return (await getContent()).products.filter(hasPage).find((p) => p.division === division && p.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await find(params);
  if (!product) return {};
  return pageMeta({
    title: productTitle(product),
    description: fitDescription(product.summary, "Four Lines Industries, UAE.", "Ask for a quote."),
    path: product.path,
  });
}

export default async function ProductPage({ params }: Props) {
  const product = await find(params);
  if (!product) notFound();
  const { products, categories } = await getContent();
  const pages = products.filter(hasPage).map((p) => ({ ...toCard(p), path: p.path }));
  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: DIVISION_BY_ID[product.division].name, path: `/divisions/${product.division}` },
          { name: product.name, path: product.path },
        ])}
      />
      <ProductScreen product={product} siblings={pages.filter((p) => p.division === product.division)} path={<ProductPath steps={stepsFor(product, pages, categories)} />} />
      <Footer />
    </>
  );
}
