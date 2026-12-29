"use client";

import { useState } from "react";
import PostCard, { QuoteBox } from "@/components/blog/PostCard";
import { FOCUS_RING } from "@/components/home/styles";
import { categoryOf, type Post } from "@/lib/blog";

/** The newest article, the others under it, and the topics beside them (above them on phones). */
export default function PostList({ posts }: { posts: Post[] }) {
  const [category, setCategory] = useState<Post["category"] | null>(null);
  const topics = [...new Map(posts.map((p) => [p.category, categoryOf(p)]))];
  const [first, ...rest] = posts.filter((p) => !category || p.category === category);
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-[5cqw]">
      <aside className="min-w-0 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:self-start">
        <h2 className="text-base font-semibold max-lg:sr-only">Topics</h2>
        <div role="group" aria-label="Filter by topic" className="-mx-5 flex gap-6 overflow-x-auto border-b border-slate-200 px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:mt-3 lg:flex-col lg:gap-0 lg:border-b-0 lg:border-t">
          {[[null, { name: "All articles" }] as const, ...topics].map(([id, { name }]) => {
            const on = category === id;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                onClick={() => setCategory(id)}
                className={`-mb-px flex h-12 shrink-0 cursor-pointer items-center justify-between gap-3 whitespace-nowrap border-b-2 text-[15px] transition-colors lg:mb-0 lg:border-b lg:border-slate-200 ${FOCUS_RING} ${on ? "border-brand font-semibold text-brand" : "border-transparent text-slate-600 hover:text-[#0a1230]"}`}
              >
                {name}
                <span className="text-[13px] font-normal text-slate-500 max-lg:hidden">{id ? posts.filter((p) => p.category === id).length : posts.length}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-8 max-lg:hidden">
          <QuoteBox />
        </div>
      </aside>

      <div key={category ?? "all"} className="division-in min-w-0 lg:col-start-1 lg:row-start-1">
        <PostCard post={first} layout="feature" />
        {rest.length > 0 && (
          <ul className="mt-10 border-t border-slate-200 lg:mt-12">
            {rest.map((p) => (
              <li key={p.slug} className="border-b border-slate-200 py-8 last:border-b-0 last:pb-0 lg:py-9">
                <PostCard post={p} layout="row" />
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="lg:hidden">
        <QuoteBox />
      </div>
    </div>
  );
}
