import { DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";
import type { ProductPhoto } from "@/lib/products";

/** A piece of text in an article; `marks` are "strong", "em" or the key of a link. */
export interface Span {
  _key: string;
  text: string;
  marks?: string[];
}

export interface TextBlock {
  _type: "block";
  _key: string;
  style?: string;
  listItem?: string;
  markDefs?: { _key: string; href?: string }[];
  children: Span[];
}

/** An article's body, in the form Sanity's text editor saves it. */
export type BodyBlock = TextBlock | ({ _type: "image"; _key: string } & Partial<ProductPhoto>);

/** A blog post. The posts themselves come from content.ts, newest first. */
export interface Post {
  id: string;
  slug: string;
  title: string;
  /** One or two sentences, for the list and for search results. */
  summary: string;
  /** Year-month-day. */
  date: string;
  /** "company" is news about Four Lines itself. */
  category: DivisionId | "company";
  image: { src: string; alt: string };
  body: BodyBlock[];
}

/** What the lists show; the body stays on the article's own page. */
export type PostSummary = Omit<Post, "body"> & { minutes: number };

export const postPath = (post: { slug: string }) => `/blog/${post.slug}`;

export const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const categoryOf = ({ category }: { category: Post["category"] }) =>
  category === "company" ? { name: "Company news", color: "var(--color-brand)" } : { name: DIVISION_BY_ID[category].name, color: DIVISION_BY_ID[category].color };

export const plainText = (block: BodyBlock) => (block._type === "block" ? block.children.map((c) => c.text).join("") : "");

/** With the reading time in whole minutes, at 200 words a minute. */
export const toSummary = ({ body, ...post }: Post): PostSummary => ({
  ...post,
  minutes: Math.max(1, Math.round(body.map(plainText).join(" ").split(/\s+/).length / 200)),
});

/** Three others to read next: the same category first, then the newest. */
export const relatedPosts = (post: Post, posts: Post[]) => {
  const others = posts.filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);
};
