import Image from "next/image";
import Link from "next/link";
import { FOCUS_RING } from "@/components/home/styles";
import { categoryOf, longDate, postPath, readingTime, type Post } from "@/lib/blog";

/** Category, date and reading time in one line. */
export function PostFacts({ post }: { post: Post }) {
  const category = categoryOf(post);
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
      <span className="inline-flex items-center gap-2 font-medium text-[#0a1230]">
        <span aria-hidden="true" className="h-1 w-5 rounded-full" style={{ backgroundColor: category.color }} />
        {category.name}
      </span>
      <time dateTime={post.date}>{longDate(post.date)}</time>
      <span>{readingTime(post)} min read</span>
    </p>
  );
}

/** One article in a list. `large` is the newest one, across the full width. */
export default function PostCard({ post, large = false, heading: Heading = "h2" }: { post: Post; large?: boolean; heading?: "h2" | "h3" }) {
  return (
    <Link href={postPath(post)} className={`group rounded-[10px] ${FOCUS_RING} ${large ? "grid items-center gap-6 lg:grid-cols-[minmax(0,58%)_minmax(0,1fr)] lg:gap-[4cqw]" : "block"}`}>
      <span className={`relative block overflow-hidden rounded-[10px] bg-[#f2f2f3] ${large ? "aspect-[16/10]" : "aspect-[3/2]"}`}>
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          priority={large}
          sizes={large ? "(max-width: 1023px) 92vw, 54vw" : "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className={`block min-w-0 ${large ? "" : "mt-5"}`}>
        <PostFacts post={post} />
        <Heading className={`text-balance font-semibold group-hover:text-brand ${large ? "mt-4 text-[clamp(28px,3.1cqw,50px)] leading-[1.1] tracking-[-0.04em]" : "mt-3 text-[22px] leading-[1.2] tracking-[-0.03em]"}`}>{post.title}</Heading>
        <span className={`block leading-relaxed text-slate-600 ${large ? "mt-4 max-w-[52ch] text-lg" : "mt-2.5 text-base"}`}>{post.summary}</span>
        {large && <span className="mt-6 inline-flex h-12 items-center rounded-full bg-brand px-6 text-[15px] font-medium text-white">Read the article</span>}
      </span>
    </Link>
  );
}

export const SampleNote = () => (
  <p className="w-fit rounded-[8px] bg-[#fff4dc] px-4 py-2.5 text-sm text-[#5c4300]">Sample article, to show the design. It is not listed on Google.</p>
);
