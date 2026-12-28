import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import DivisionSections from "@/components/division/DivisionSections";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, fitDescription, pageData, pageMeta } from "@/lib/seo";
import { LISTED_PRODUCTS, productPath } from "@/lib/products";
import { DIVISIONS, DIVISION_BY_ID, divisionTitle, isDivisionId } from "@/lib/divisions";

type Props = { params: Promise<{ division: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return DIVISIONS.map((d) => ({ division: d.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division } = await params;
  if (!isDivisionId(division)) return {};
  const d = DIVISION_BY_ID[division];
  return pageMeta({
    title: divisionTitle(division),
    description: fitDescription(d.description, `${d.products.slice(0, 3).join(", ")} and more.`, "Built in the UAE."),
    path: `/divisions/${division}`,
  });
}

export default async function DivisionPage({ params }: Props) {
  const { division } = await params;
  if (!isDivisionId(division)) notFound();
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: DIVISION_BY_ID[division].name, path: `/divisions/${division}` }])} />
      <JsonLd
        data={pageData(
          "CollectionPage",
          DIVISION_BY_ID[division].name,
          `/divisions/${division}`,
          LISTED_PRODUCTS.filter((p) => p.division === division).map((p) => ({ name: p.name, path: productPath(p) }))
        )}
      />
      <HeroSection initialDivision={division} />
      <DivisionSections initialDivision={division} />
      <Footer />
    </>
  );
}
