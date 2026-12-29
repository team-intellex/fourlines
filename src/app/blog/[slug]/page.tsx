import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PostCard, { PostFacts, BOX, QuoteBox, SampleNote } from "@/components/blog/PostCard";
import { FOCUS_RING, GUTTER } from "@/components/home/styles";
import { POSTS, categoryOf, postPath, relatedPosts } from "@/lib/blog";
import { SITE_URL, breadcrumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));

/** A heading's address within the page. */
const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return POSTS.find((p) => p.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  return post ? pageMeta({ title: post.title, description: post.summary, path: postPath(post), index: !post.sample }) : {};
}

export default async function PostPage({ params }: Props) {
  const post = await find(params);
  if (!post) notFound();
  const related = relatedPosts(post);
  const headings = post.body.flatMap((part) => part.heading ?? []);
  return (
    <div className="bg-white text-[#0a1230]">
      <JsonLd data={breadcrumbs([{ name: "Blog", path: "/blog" }, { name: post.title, path: postPath(post) }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.date,
          url: `${SITE_URL}${postPath(post)}`,
          image: `${SITE_URL}${post.image.src}`,
          articleSection: categoryOf(post).name,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <article className={`pb-20 pt-28 lg:pb-[110px] lg:pt-[clamp(116px,9cqw,150px)] ${GUTTER}`}>
        <div className="mx-auto max-w-[1120px]">
          <header className="max-w-[860px]">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
              <Link href="/blog" className={`inline-flex min-h-11 items-center font-medium hover:text-[#0a1230] ${FOCUS_RING}`}>
                Blog
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{categoryOf(post).name}</span>
            </nav>
            <h1 className="mt-3 text-balance font-display text-[clamp(27px,3.2cqw,48px)] leading-[1.16]">{post.title}</h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-600 lg:text-xl">{post.summary}</p>
          </header>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <PostFacts post={post} />
            {post.sample && <SampleNote>Sample article, not listed on Google</SampleNote>}
          </div>
          <div className="relative mt-6 aspect-[3/2] overflow-hidden rounded-[12px] bg-[#f2f2f3] sm:aspect-[2/1]">
            <Image src={post.image.src} alt={post.image.alt} fill priority sizes="(max-width: 1180px) 92vw, 1120px" className="object-cover" />
          </div>

          <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[minmax(0,700px)_280px] lg:justify-between">
            <div className="min-w-0 space-y-10 text-[17px] leading-[1.75] text-slate-700 lg:text-lg">
              {post.body.map((part, i) => (
                <section key={i} className="space-y-5">
                  {part.heading && (
                    <h2 id={anchor(part.heading)} className="scroll-mt-6 text-2xl font-semibold leading-tight tracking-[-0.025em] text-[#0a1230] lg:text-[28px]">
                      {part.heading}
                    </h2>
                  )}
                  {part.text?.map((t) => <p key={t}>{t}</p>)}
                  {part.list && (
                    <ul className="list-disc space-y-2 pl-5 marker:text-brand">
                      {part.list.map((item) => (
                        <li key={item} className="pl-2">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {part.image && (
                    <div className="relative aspect-[3/2] overflow-hidden rounded-[8px] bg-[#f2f2f3]">
                      <Image src={part.image.src} alt={part.image.alt} fill sizes="(max-width: 740px) 92vw, 700px" className="object-cover" />
                    </div>
                  )}
                </section>
              ))}
            </div>
            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              {headings.length > 1 && (
                <nav aria-labelledby="in-this-article" className={`p-6 max-lg:hidden ${BOX}`}>
                  <h2 id="in-this-article" className="text-base font-semibold">
                    In this article
                  </h2>
                  <ul className="mt-3 border-l border-slate-200">
                    {headings.map((h) => (
                      <li key={h}>
                        <a href={`#${anchor(h)}`} className={`-ml-px block border-l-2 border-transparent py-2 pl-4 text-[15px] leading-snug text-slate-600 transition-colors hover:border-brand hover:text-brand ${FOCUS_RING}`}>
                          {h}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              <QuoteBox division={post.category === "company" ? null : post.category} />
            </aside>
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className={`border-t border-slate-200 py-14 lg:py-20 ${GUTTER}`}>
          <div className="mx-auto max-w-[1120px]">
            <h2 className="font-display text-[clamp(22px,2.1cqw,34px)] uppercase leading-tight">Related articles</h2>
            <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:mt-9 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug} className="min-w-0 sm:max-lg:last:hidden">
                  <PostCard post={p} heading="h3" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
}
