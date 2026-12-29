import type { Metadata } from "next";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SampleNote } from "@/components/blog/PostCard";
import PostList from "@/components/blog/PostList";
import { GUTTER } from "@/components/home/styles";
import { POSTS, REAL_POSTS, postPath } from "@/lib/blog";
import { breadcrumbs, pageData, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Blog: News & Engineering",
  description: "News from the Four Lines Industries factory in the UAE, and practical reading on trailers, tanks, enclosures and equipment rental.",
  path: "/blog",
  index: REAL_POSTS.length > 0,
});

export default function BlogPage() {
  return (
    <div className="bg-white text-[#0a1230]">
      <JsonLd data={breadcrumbs([{ name: "Blog", path: "/blog" }])} />
      <JsonLd data={pageData("CollectionPage", "Blog", "/blog", REAL_POSTS.length ? REAL_POSTS.map((p) => ({ name: p.title, path: postPath(p) })) : undefined)} />
      <header className={`bg-[#f1f2f4] pb-10 pt-28 lg:pb-14 lg:pt-[clamp(116px,9cqw,150px)] ${GUTTER}`}>
        <h1 className="font-display text-[clamp(32px,3.6cqw,60px)] uppercase leading-[1.05]">Blog</h1>
        <p className="mt-4 max-w-[60ch] text-pretty text-base leading-relaxed text-slate-600 lg:text-lg">
          Practical reading on trailers, tanks, enclosures and equipment hire, and news from the factory.
        </p>
      </header>
      <section aria-label="Articles" className={`pb-20 pt-4 lg:pb-[110px] lg:pt-14 ${GUTTER}`}>
        <PostList posts={POSTS} />
        {!REAL_POSTS.length && (
          <div className="mt-12">
            <SampleNote>Sample articles, to show the design. They are not listed on Google.</SampleNote>
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
}
