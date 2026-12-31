import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import DivisionLines from "@/components/home/DivisionLines";
import Equipment from "@/components/home/Equipment";
import Quarry from "@/components/home/Quarry";
import BlueprintToBuilt from "@/components/home/BlueprintToBuilt";
import StartJob from "@/components/home/StartJob";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { getContent } from "@/lib/content";
import { hasPage, toCard } from "@/lib/products";
import { WEBSITE, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Four Lines Industries | Trailers, Tanks, Enclosures & Rental, UAE",
  description:
    "Four Lines Industries LLC builds trailers, storage tanks and equipment enclosures in the UAE, and rents out industrial equipment with service.",
  path: "/",
});

export default async function Home() {
  const products = (await getContent()).products.filter(hasPage).map(toCard);
  return (
    <div data-brand-cursor="" className="bg-white text-[#0a1230]">
      <JsonLd data={WEBSITE} />
      <HomeHero />
      <DivisionLines />
      <Equipment products={products} />
      <BlueprintToBuilt />
      <Quarry />
      <StartJob />
      <Footer />
    </div>
  );
}
