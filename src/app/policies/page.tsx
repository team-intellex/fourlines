import type { Metadata } from "next";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PageTitle from "@/components/PageTitle";
import { DISPLAY, GUTTER } from "@/components/home/styles";
import { POLICY_CLOSING, POLICY_PAGE } from "@/lib/policies";
import { breadcrumbs, pageData, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Quality, Health & Safety Policies",
  description: "The quality policy and the health and safety policy of Four Lines Industries LLC, maker of trailers, tanks and enclosures in Ras Al Khaimah, UAE.",
  path: "/policies",
});

export default function PoliciesPage() {
  return (
    <div className="bg-white text-[#0a1230]">
      <JsonLd data={breadcrumbs([{ name: "Policies", path: "/policies" }])} />
      <JsonLd data={pageData("CollectionPage", "Policies", "/policies")} />
      <section className={`pb-20 pt-28 lg:pb-[120px] lg:pt-[clamp(120px,10.5cqw,180px)] ${GUTTER}`}>
        <PageTitle text="How Four Lines works on quality, health and safety.">Our policies</PageTitle>
        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {POLICY_PAGE.map((p) => (
            <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="grid gap-6 border-t border-[#0a1230] pt-6 lg:grid-cols-[minmax(0,36%)_minmax(0,1fr)] lg:gap-[5cqw] lg:pt-8">
              <h2 id={`${p.id}-title`} className={DISPLAY}>
                {p.title}
              </h2>
              <div className="min-w-0 max-w-[760px]">
                <p className="text-lg leading-relaxed lg:text-xl">{p.intro}</p>
                <ul className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                  {p.points.map((point) => (
                    <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-4 text-base leading-relaxed text-slate-600 lg:text-lg">
                      <span aria-hidden="true" className="mt-[0.6em] h-2 w-2 rounded-[2px] bg-brand" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
        <p className="mt-16 rounded-[10px] bg-[#f1f2f4] p-6 text-base leading-relaxed text-slate-700 lg:mt-24 lg:p-10 lg:text-lg">{POLICY_CLOSING}</p>
      </section>
      <Footer />
    </div>
  );
}
