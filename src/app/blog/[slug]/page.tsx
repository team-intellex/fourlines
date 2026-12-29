import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PostCard, { PostFacts, SampleNote } from "@/components/blog/PostCard";
import { DISPLAY, FOCUS_RING, GUTTER } from "@/components/home/styles";
import { POSTS, categoryOf, postPath, relatedPosts } from "@/lib/blog";
import { contactPath } from "@/lib/contact";
import { SITE_URL, breadcrumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));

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
      <article className={`pb-20 pt-28 lg:pb-[110px] lg:pt-[clamp(120px,10.5cqw,180px)] ${GUTTER}`}>
        <header className="mx-auto max-w-[860px]">
          <Link href="/blog" className={`inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0a1230] ${FOCUS_RING}`}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All articles
          </Link>
          <h1 className="mb-6 mt-4 text-balance text-[clamp(34px,4.2cqw,60px)] font-semibold leading-[1.08] tracking-[-0.045em]">{post.title}</h1>
          <PostFacts post={post} />
          {post.sample && (
            <div className="mt-5">
              <SampleNote />
            </div>
          )}
        </header>
        <div className="relative mx-auto mt-9 aspect-[16/9] max-w-[1100px] overflow-hidden rounded-[10px] bg-[#f2f2f3] lg:mt-12">
          <Image src={post.image.src} alt={post.image.alt} fill priority sizes="(max-width: 1180px) 92vw, 1100px" className="object-cover" />
        </div>
        <div className="mx-auto mt-10 max-w-[680px] text-lg leading-[1.75] text-slate-700 lg:mt-14">
          <p className="text-xl font-medium leading-relaxed text-[#0a1230] lg:text-[22px]">{post.summary}</p>
          {post.body.map((part, i) => (
            <section key={i} className="mt-9 space-y-5">
              {part.heading && <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.03em] text-[#0a1230]">{part.heading}</h2>}
              {part.text?.map((t) => <p key={t}>{t}</p>)}
              {part.list && (
                <ul className="space-y-2.5">
                  {part.list.map((item) => (
                    <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                      <span aria-hidden="true" className="mt-[0.82em] h-1 w-4 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {part.image && (
                <div className="relative aspect-[3/2] overflow-hidden rounded-[10px] bg-[#f2f2f3]">
                  <Image src={part.image.src} alt={part.image.alt} fill sizes="(max-width: 740px) 92vw, 680px" className="object-cover" />
                </div>
              )}
            </section>
          ))}
          <div className="mt-14 flex flex-col items-start gap-5 rounded-[14px] bg-[#f1f2f4] p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
            <p className="text-xl font-semibold leading-snug tracking-[-0.02em] text-[#0a1230]">Planning something like this?</p>
            <Link href={contactPath({ division: post.category === "company" ? null : post.category })} className={`inline-flex h-12 shrink-0 items-center rounded-full bg-brand px-6 text-[15px] font-medium text-white ${FOCUS_RING}`}>
              Request a quote
            </Link>
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className={`border-t border-slate-200 py-16 lg:py-24 ${GUTTER}`}>
          <h2 className={DISPLAY}>
            Read <b>next</b>
          </h2>
          <ul className="mt-8 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug} className="min-w-0 sm:max-lg:last:hidden">
                <PostCard post={p} heading="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
      <Footer />
    </div>
  );
}
