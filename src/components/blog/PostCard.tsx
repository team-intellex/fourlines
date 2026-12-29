import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOCUS_RING } from "@/components/home/styles";
import { contactPath } from "@/lib/contact";
import type { DivisionId } from "@/lib/divisions";
import { categoryOf, longDate, postPath, readingTime, type Post } from "@/lib/blog";

/** Category, date and reading time in one line. "small" is for narrow cards: phones leave the reading time out. */
export function PostFacts({ post, small = false }: { post: Post; small?: boolean }) {
  const category = categoryOf(post);
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-500 ${small ? "text-xs sm:text-[13px]" : "text-[13px]"}`}>
      <span className="inline-flex items-center gap-2 font-semibold text-[#0a1230]">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[3px]" style={{ backgroundColor: category.color }} />
        {category.name}
      </span>
      <time dateTime={post.date}>{longDate(post.date)}</time>
      <span className={small ? "max-sm:hidden" : ""}>{readingTime(post)} min read</span>
    </p>
  );
}

/** The white, outlined box every part of the blog sits in. */
export const BOX = "rounded-[12px] border border-slate-200 bg-white";

/**
 * One article in its own box, with a line in its division's colour under the
 * picture. "feature" is the newest one (picture beside the text on wide
 * screens), "tile" stands two in a row on every screen, "card" is one of the
 * related articles.
 */
export default function PostCard({ post, layout = "card", heading: Heading = "h2" }: { post: Post; layout?: "feature" | "tile" | "card"; heading?: "h2" | "h3" }) {
  const look = {
    feature: { box: "xl:grid xl:grid-cols-[minmax(0,54fr)_minmax(0,46fr)]", image: "aspect-[16/10] xl:aspect-auto xl:min-h-[380px]", sizes: "(max-width: 1279px) 92vw, 38vw", body: "p-5 sm:p-7 lg:p-8", title: "text-2xl leading-[1.2] tracking-[-0.03em] lg:text-[clamp(26px,2.1cqw,36px)]", text: "mt-3 text-base lg:text-lg", foot: "flex" },
    tile: { box: "h-full", image: "aspect-[3/2]", sizes: "(max-width: 1023px) 46vw, 33vw", body: "p-3 pb-4 sm:p-6", title: "max-sm:mt-2 text-[15px] leading-[1.3] tracking-[-0.01em] sm:text-xl sm:leading-[1.25] sm:tracking-[-0.02em]", text: "mt-2.5 text-base max-sm:hidden", foot: "flex max-sm:hidden" },
    card: { box: "h-full", image: "aspect-[3/2]", sizes: "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw", body: "p-5 sm:p-6", title: "text-xl leading-[1.25] tracking-[-0.02em]", text: "mt-2.5 text-base", foot: "flex" },
  }[layout];
  return (
    <Link
      href={postPath(post)}
      className={`group flex flex-col overflow-hidden transition-[box-shadow,border-color] duration-300 hover:border-slate-300 hover:shadow-[0_18px_44px_-20px_rgba(10,18,48,0.28)] ${BOX} ${look.box} ${FOCUS_RING}`}
    >
      <span className={`relative block shrink-0 overflow-hidden bg-[#f2f2f3] ${look.image}`}>
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          priority={layout === "feature"}
          sizes={look.sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 transition-[height] duration-300 ease-out group-hover:h-2" style={{ backgroundColor: categoryOf(post).color }} />
      </span>
      <span className={`flex min-w-0 flex-1 flex-col ${look.body}`}>
        <PostFacts post={post} small={layout === "tile"} />
        <Heading className={`mt-3 text-balance font-semibold transition-colors group-hover:text-brand ${look.title}`}>{post.title}</Heading>
        <span className={`block leading-relaxed text-slate-600 ${look.text}`}>{post.summary}</span>
        <span className={`mt-auto pt-6 ${look.foot}`}>
          <span className="flex flex-1 items-center justify-between gap-4 border-t border-slate-200 pt-4 text-[15px] font-semibold">
            Read article
            <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f2f4] transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}

/** Beside a list or an article: the way to the sales team. */
export function QuoteBox({ division = null }: { division?: DivisionId | null }) {
  return (
    <div className="rounded-[12px] bg-brand p-6 text-white">
      <p className="text-xl font-semibold leading-snug tracking-[-0.02em]">Planning a project?</p>
      <p className="mt-2 text-[15px] leading-relaxed text-white/90">Tell us about the job and the right team will reply with options and a quote.</p>
      <Link href={contactPath({ division })} className={`mt-5 inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-brand ${FOCUS_RING}`}>
        Request a quote
      </Link>
    </div>
  );
}

export const SampleNote = ({ children }: { children: string }) => <p className="w-fit rounded-[6px] bg-[#f1f2f4] px-3 py-1.5 text-[13px] text-slate-600">{children}</p>;
