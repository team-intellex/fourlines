import type { Metadata } from "next";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PageTitle from "@/components/PageTitle";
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
      <section className={`pb-24 pt-28 lg:pb-[120px] lg:pt-[clamp(120px,10.5cqw,180px)] ${GUTTER}`}>
        <PageTitle text="Practical reading on trailers, tanks, enclosures and equipment hire, and news from the factory.">
          Our <b>blog</b>
        </PageTitle>
        {!REAL_POSTS.length && <p className="mt-6 w-fit rounded-[8px] bg-[#fff4dc] px-4 py-2.5 text-sm text-[#5c4300]">These are sample articles, to show the design. They are not listed on Google.</p>}
        <PostList posts={POSTS} />
      </section>
      <Footer />
    </div>
  );
}
