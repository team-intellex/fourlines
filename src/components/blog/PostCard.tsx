import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOCUS_RING } from "@/components/home/styles";
import { contactPath } from "@/lib/contact";
import type { DivisionId } from "@/lib/divisions";
import { categoryOf, longDate, postPath, readingTime, type Post } from "@/lib/blog";

/** Category, date and reading time in one line. */
export function PostFacts({ post }: { post: Post }) {
  const category = categoryOf(post);
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-slate-500">
      <span className="inline-flex items-center gap-2 font-semibold text-[#0a1230]">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[3px]" style={{ backgroundColor: category.color }} />
        {category.name}
      </span>
      <time dateTime={post.date}>{longDate(post.date)}</time>
      <span>{readingTime(post)} min read</span>
    </p>
  );
}

/**
 * One article in a list. "feature" is the newest one, "row" has its picture
 * beside the text, "card" stands in a grid.
 */
export default function PostCard({ post, layout = "card", heading: Heading = "h2" }: { post: Post; layout?: "feature" | "row" | "card"; heading?: "h2" | "h3" }) {
  const look = {
    feature: { box: "block", image: "aspect-[16/9]", sizes: "(max-width: 1023px) 92vw, 66vw", body: "mt-6 lg:mt-7", title: "text-[26px] leading-[1.2] tracking-[-0.03em] lg:text-[clamp(28px,2.5cqw,40px)]", text: "mt-3 max-w-[62ch] text-base lg:text-lg" },
    row: { box: "grid gap-5 sm:grid-cols-[minmax(0,38%)_minmax(0,1fr)] sm:items-center sm:gap-7", image: "aspect-[3/2]", sizes: "(max-width: 639px) 92vw, 26vw", body: "", title: "text-xl leading-[1.25] tracking-[-0.02em] lg:text-2xl", text: "mt-2.5 text-base" },
    card: { box: "block", image: "aspect-[3/2]", sizes: "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw", body: "mt-5", title: "text-xl leading-[1.25] tracking-[-0.02em]", text: "mt-2.5 text-base" },
  }[layout];
  return (
    <Link href={postPath(post)} className={`group rounded-[8px] ${look.box} ${FOCUS_RING}`}>
      <span className={`relative block overflow-hidden rounded-[8px] bg-[#f2f2f3] ${look.image}`}>
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          priority={layout === "feature"}
          sizes={look.sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className={`block min-w-0 ${look.body}`}>
        <PostFacts post={post} />
        <Heading className={`mt-3 text-balance font-semibold transition-colors group-hover:text-brand ${look.title}`}>{post.title}</Heading>
        <span className={`block leading-relaxed text-slate-600 ${look.text}`}>{post.summary}</span>
        {layout !== "card" && (
          <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-brand">
            Read article
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        )}
      </span>
    </Link>
  );
}

/** Beside a list or an article: the way to the sales team. */
export function QuoteBox({ division = null }: { division?: DivisionId | null }) {
  return (
    <div className="rounded-[8px] bg-brand p-6 text-white">
      <p className="text-xl font-semibold leading-snug tracking-[-0.02em]">Planning a project?</p>
      <p className="mt-2 text-[15px] leading-relaxed text-white/90">Tell us about the job and the right team will reply with options and a quote.</p>
      <Link href={contactPath({ division })} className={`mt-5 inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-brand ${FOCUS_RING}`}>
        Request a quote
      </Link>
    </div>
  );
}

export const SampleNote = ({ children }: { children: string }) => <p className="w-fit rounded-[6px] bg-[#f1f2f4] px-3 py-1.5 text-[13px] text-slate-600">{children}</p>;
