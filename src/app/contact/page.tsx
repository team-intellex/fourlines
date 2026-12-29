import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ContactDirect from "@/components/contact/ContactDirect";
import ContactHero from "@/components/contact/ContactHero";
import { CATALOGUE } from "@/lib/catalogue";
import { isDivisionId } from "@/lib/divisions";
import { findProduct } from "@/lib/products";
import { RANGE } from "@/lib/range";
import { breadcrumbs, pageData, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Contact & Quotes",
  description: "Tell Four Lines Industries about the job, for trailers, tanks, enclosures or rental equipment in the UAE, and ask for a quote.",
  path: "/contact",
});

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ContactPage({ searchParams }: Props) {
  const query = await searchParams;
  const read = (key: string) => {
    const value = query[key];
    return typeof value === "string" ? value.slice(0, 60) : "";
  };
  const division = read("division");
  const start = {
    division: isDivisionId(division) ? division : null,
    // A product page by its slug, or any name in the client's list or on All Products.
    product:
      findProduct(division, read("product"))?.name ??
      Object.values(RANGE).flat().flatMap((c) => c.items).find((i) => i.name === read("product"))?.name ??
      Object.values(CATALOGUE).flat().find((c) => c.name === read("product"))?.name ??
      "",
    job: (["need", "quantity", "timing"] as const)
      .filter((key) => read(key))
      .map((key) => `${key[0].toUpperCase()}${key.slice(1)}: ${read(key)}`)
      .join("\n"),
  };

  return (
    <div className="bg-white text-[#0a1230]">
      <JsonLd data={breadcrumbs([{ name: "Contact", path: "/contact" }])} />
      <JsonLd data={pageData("ContactPage", "Contact Four Lines Industries", "/contact")} />
      <ContactHero key={JSON.stringify(start)} start={start} />
      <ContactDirect />
      <Footer />
    </div>
  );
}
