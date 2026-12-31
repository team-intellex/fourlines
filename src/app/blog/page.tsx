import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PostList from "@/components/blog/PostList";
import { GUTTER } from "@/components/home/styles";
import { postPath, toSummary } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { DIVISIONS } from "@/lib/divisions";
import { breadcrumbs, pageData, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Blog: News & Engineering",
  description: "Guides and stories on trailers, tanks, enclosures and equipment rental, from the Four Lines Industries team that builds them in the UAE.",
  path: "/blog",
});

export default async function BlogPage() {
  const { posts } = await getContent();
  if (!posts.length) notFound();
  return (
    <div className="bg-white text-[#0a1230]">
      <JsonLd data={breadcrumbs([{ name: "Blog", path: "/blog" }])} />
      <JsonLd data={pageData("CollectionPage", "Blog", "/blog", posts.map((p) => ({ name: p.title, path: postPath(p) })))} />
      <header className={`pb-5 pt-24 sm:pt-28 lg:pb-9 lg:pt-[clamp(116px,9cqw,160px)] ${GUTTER}`}>
        <div className="flex items-center gap-[0.3em] font-display text-[clamp(56px,8.2cqw,150px)] leading-none">
          <h1 className="font-normal uppercase tracking-[-0.01em]">Blog</h1>
          {/* The company's name, drawn: one line for each division, cut at the site's tilt and running off the page. */}
          <div aria-hidden="true" className="-mr-5 flex h-[0.72em] min-w-0 flex-1 flex-col justify-between sm:-mr-8 lg:-mr-[3.9cqw]">
            {DIVISIONS.map((d, i) => (
              <span key={d.id} className="block h-[0.068em] [clip-path:polygon(0_0,100%_0,100%_100%,0.017em_100%)]" style={{ backgroundColor: d.color, marginLeft: `${i * 0.054}em` }} />
            ))}
          </div>
        </div>
        <p className="mt-4 text-pretty text-base leading-relaxed text-slate-600 lg:text-lg">Guides and stories on trailers, tanks and enclosures, from the team that builds them.</p>
      </header>
      <section aria-label="Articles" className={`pb-20 lg:pb-[110px] ${GUTTER}`}>
        <PostList posts={posts.map(toSummary)} />
      </section>
      <Footer />
    </div>
  );
}
