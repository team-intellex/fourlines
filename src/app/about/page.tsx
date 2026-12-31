import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import AboutPlace from "@/components/about/AboutPlace";
import AboutStandards from "@/components/about/AboutStandards";
import AboutDivisions from "@/components/about/AboutDivisions";
import StartJob from "@/components/home/StartJob";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageData, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Us: Engineering in the UAE",
  description:
    "Four Lines Industries LLC designs and builds trailers, tanks and enclosures in the UAE, with rental and field service. Meet the four divisions.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-white text-[#0a1230]">
      <JsonLd data={breadcrumbs([{ name: "About", path: "/about" }])} />
      <JsonLd data={pageData("AboutPage", "About Four Lines Industries", "/about")} />
      <AboutHero />
      <AboutStory />
      <AboutPlace />
      <AboutStandards />
      {/* Phones and tablets close with the home page's division bars instead. */}
      <div className="max-lg:hidden">
        <AboutDivisions />
      </div>
      <div className="lg:hidden">
        <StartJob />
      </div>
      <Footer />
    </div>
  );
}
