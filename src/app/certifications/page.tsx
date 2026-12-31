import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PageTitle from "@/components/PageTitle";
import { DISPLAY, FOCUS_RING, GUTTER } from "@/components/home/styles";
import { POLICIES, UL_NOTICE, certificateNote } from "@/lib/certifications";
import { contactPath } from "@/lib/contact";
import { getContent } from "@/lib/content";
import { breadcrumbs, pageData, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Certifications: UL, DNV & ISO",
  description:
    "The UL, DNV and ISO standards behind Four Lines Industries tanks, offshore containers and factory in the UAE, with our quality, safety and environment policies.",
  path: "/certifications",
});

const ARROW = "h-4 w-4 transition-transform duration-300 group-hover:rotate-45";

export default async function CertificationsPage() {
  const { certificates } = await getContent();
  return (
    <div className="bg-white text-[#0a1230]">
      <JsonLd data={breadcrumbs([{ name: "Certifications", path: "/certifications" }])} />
      <JsonLd data={pageData("CollectionPage", "Certifications", "/certifications")} />

      <section className={`pb-20 pt-28 lg:pb-[120px] lg:pt-[clamp(120px,10.5cqw,180px)] ${GUTTER}`}>
        <PageTitle text="The certificates behind our tanks, containers and factory. Open one to read it, or download the PDF.">
          Our <b>certifications</b>
        </PageTitle>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {certificates.map((c, i) => (
            <li key={c.id} className="flex min-w-0 flex-col items-center rounded-[14px] border border-slate-200 bg-white px-6 pb-8 pt-8 text-center transition-shadow duration-300 hover:shadow-[0_18px_44px_-20px_rgba(10,18,48,0.28)] lg:pt-10">
              <a href={c.file} target="_blank" rel="noopener" aria-label={`Open the ${c.name} certificate`} className={`relative block aspect-[1000/1414] w-full max-w-[270px] overflow-hidden border border-slate-200 ${FOCUS_RING}`}>
                {c.picture ? (
                  <Image src={c.picture} alt={`${c.name} certificate of Four Lines Industries${c.about && `: ${c.about}`}`} fill priority={i < 3} sizes="270px" className="object-cover object-top" />
                ) : (
                  <span className="flex h-full items-center justify-center bg-[#f1f2f4]">
                    <FileText className="h-12 w-12 text-slate-400" strokeWidth={1.25} aria-hidden="true" />
                  </span>
                )}
              </a>
              <h2 className="mt-7 text-2xl font-semibold tracking-[-0.03em]">{c.name}</h2>
              <p className="mt-1.5 text-[15px] text-slate-600">{certificateNote(c)}</p>
              <a href={c.file} download aria-label={`Download the ${c.name} certificate`} className={`mt-5 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#0a1230] px-6 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-brand ${FOCUS_RING}`}>
                <Download className="h-[18px] w-[18px]" aria-hidden="true" />
                Download
              </a>
            </li>
          ))}
        </ul>
        {certificates.some((c) => c.name.startsWith("UL")) && <p className="mt-6 text-sm text-slate-500">{UL_NOTICE}</p>}
      </section>

      <section className={`bg-[#f1f2f4] py-20 lg:py-[120px] ${GUTTER}`}>
        <h2 className={DISPLAY}>
          What we <b>commit to</b>
        </h2>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {POLICIES.map((p) => (
            <div key={p.title} className="min-w-0 border-t border-[#0a1230] pt-5">
              <h3 className="text-xl font-semibold tracking-[-0.02em] lg:text-2xl">{p.title}</h3>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-slate-600">
                {p.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={`flex flex-col items-start justify-between gap-8 bg-brand py-16 text-white lg:flex-row lg:items-center lg:py-24 ${GUTTER}`}>
        <h2 className={DISPLAY}>
          Need a certificate <b>for your project?</b>
        </h2>
        <Link
          href={contactPath({ need: "Current certificates" })}
          className="group inline-flex h-14 shrink-0 items-center gap-3 rounded-full bg-white px-7 text-base font-semibold text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
        >
          Ask for our certificates
          <ArrowUpRight className={ARROW} aria-hidden="true" />
        </Link>
      </section>
      <Footer />
    </div>
  );
}
