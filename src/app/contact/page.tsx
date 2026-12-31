import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ContactDirect from "@/components/contact/ContactDirect";
import ContactHero from "@/components/contact/ContactHero";
import { isDivisionId } from "@/lib/divisions";
import { getContent } from "@/lib/content";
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
    return typeof value === "string" ? value.slice(0, 100) : "";
  };
  const division = read("division");
  const asked = read("product");
  const { products } = await getContent();
  const start = {
    division: isDivisionId(division) ? division : null,
    // Only products the site knows, by the last part of their address or by any of their names.
    product: products.some((p) => p.name === asked || p.otherNames.includes(asked)) ? asked : (products.find((p) => p.division === division && p.slug === asked)?.name ?? ""),
    job: read("need") ? `Need: ${read("need")}` : "",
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
