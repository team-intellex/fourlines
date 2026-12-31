"use client";

import { useState } from "react";
import PostCard, { BOX, QuoteBox } from "@/components/blog/PostCard";
import { FOCUS_RING } from "@/components/home/styles";
import { categoryOf, type PostSummary } from "@/lib/blog";

/**
 * The articles two in a row, and the topics beside them (above them on phones).
 * With an odd number the newest one leads across the full width, so every row
 * is full however many the CMS holds.
 */
export default function PostList({ posts }: { posts: PostSummary[] }) {
  const [category, setCategory] = useState<PostSummary["category"] | null>(null);
  const topics = [...new Map(posts.map((p) => [p.category, categoryOf(p)]))];
  const shown = posts.filter((p) => !category || p.category === category);
  const lead = shown.length % 2 ? shown[0] : null;
  const grid = lead ? shown.slice(1) : shown;
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-8">
      <aside className="min-w-0 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:self-start">
        <div className={`max-lg:rounded-none max-lg:border-0 lg:px-6 lg:pb-3 lg:pt-6 ${BOX}`}>
        <h2 className="text-base font-semibold max-lg:sr-only">Topics</h2>
        <div role="group" aria-label="Filter by topic" className="-mx-5 flex gap-6 overflow-x-auto border-b border-slate-200 px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:mt-3 lg:flex-col lg:gap-0 lg:border-b-0">
          {[[null, { name: "All articles" }] as const, ...topics].map(([id, { name }]) => {
            const on = category === id;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                onClick={() => setCategory(id)}
                className={`-mb-px flex h-12 shrink-0 cursor-pointer items-center justify-between gap-3 whitespace-nowrap border-b-2 text-[15px] transition-colors lg:mb-0 lg:border-b-0 lg:border-t lg:border-slate-200 ${FOCUS_RING} ${on ? "border-brand font-semibold text-brand" : "border-transparent text-slate-600 hover:text-[#0a1230]"}`}
              >
                {name}
                <span className="text-[13px] font-normal text-slate-500 max-lg:hidden">{id ? posts.filter((p) => p.category === id).length : posts.length}</span>
              </button>
            );
          })}
        </div>
        </div>
        <div className="mt-6 max-lg:hidden">
          <QuoteBox />
        </div>
      </aside>

      <div key={category ?? "all"} className="division-in min-w-0 lg:col-start-1 lg:row-start-1">
        {lead && <PostCard post={lead} layout="feature" />}
        {grid.length > 0 && (
          <ul className={`grid grid-cols-2 gap-3 sm:gap-6 ${lead ? "mt-3 sm:mt-6" : ""}`}>
            {grid.map((p) => (
              <li key={p.slug} className="min-w-0">
                <PostCard post={p} layout="tile" />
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
