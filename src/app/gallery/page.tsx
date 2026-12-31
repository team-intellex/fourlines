import type { Metadata } from "next";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { GUTTER } from "@/components/home/styles";
import { getContent } from "@/lib/content";
import { breadcrumbs, pageData, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Gallery: Trailers, Tanks & Enclosures",
  description: "Pictures of Four Lines Industries tankers, trailers, ISO tanks, storage tanks and enclosures, and of the factory in Ras Al Khaimah, UAE.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const { gallery } = await getContent();
  return (
    <div className="bg-white text-[#0a1230]">
      <JsonLd data={breadcrumbs([{ name: "Gallery", path: "/gallery" }])} />
      <JsonLd data={pageData("CollectionPage", "Gallery", "/gallery")} />
      <section className={`pb-24 pt-28 lg:pb-[120px] lg:pt-[clamp(120px,10.5cqw,180px)] ${GUTTER}`}>
        <GalleryGrid gallery={gallery} />
      </section>
      <Footer />
    </div>
  );
}
