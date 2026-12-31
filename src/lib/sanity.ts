/** The Sanity project the content is kept in. Not a secret: it is part of every picture's address. */
export const SANITY_PROJECT = process.env.SANITY_PROJECT_ID ?? "q9xo49i9";
const DATASET = "production";

/** Seconds until a change published in Sanity may show on the site. */
const REFRESH = 60;

/**
 * Asks Sanity for published content. If it can't be reached this throws, so the
 * site keeps showing the last good version of the page.
 */
export async function fromSanity<T>(query: string): Promise<T> {
  const url = `https://${SANITY_PROJECT}.apicdn.sanity.io/v2026-12-01/data/query/${DATASET}?perspective=published&query=${encodeURIComponent(query.replace(/\s+/g, " "))}`;
  const response = await fetch(url, { next: { revalidate: REFRESH } });
  if (!response.ok) throw new Error(`Sanity answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
  return (await response.json()).result;
}
