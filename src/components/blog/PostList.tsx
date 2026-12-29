"use client";

import { useState } from "react";
import PostCard from "@/components/blog/PostCard";
import { FOCUS_RING } from "@/components/home/styles";
import { categoryOf, type Post } from "@/lib/blog";

/** The newest article large, the others in a grid, with a choice of category above. */
export default function PostList({ posts }: { posts: Post[] }) {
  const [category, setCategory] = useState<Post["category"] | null>(null);
  const categories = [...new Map(posts.map((p) => [p.category, categoryOf(p).name]))];
  const [first, ...rest] = posts.filter((p) => !category || p.category === category);
  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter by category" className="-mx-5 mt-9 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:mt-12">
          {[[null, "All articles"] as const, ...categories].map(([id, name]) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
              className={`h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-5 text-sm font-medium transition-colors ${FOCUS_RING} ${category === id ? "border-brand bg-brand text-white" : "border-slate-200 hover:border-slate-400"}`}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <div key={category ?? "all"} className="division-in">
        <div className="mt-8 lg:mt-10">
          <PostCard post={first} large />
        </div>
        {rest.length > 0 && (
          <ul className="mt-14 grid gap-x-5 gap-y-12 border-t border-slate-200 pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:pt-14">
            {rest.map((p) => (
              <li key={p.slug} className="min-w-0">
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
