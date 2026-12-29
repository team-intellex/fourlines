/**
 * Where the site stands, worked out in next.config.ts. On the client's own
 * domain (LIVE) every sample and placeholder disappears and search engines may
 * list the site; on any test address they stay and the site is kept out of search.
 */
export const SITE_URL = process.env.SITE_ADDRESS as string;
export const LIVE = process.env.SITE_LIVE === "yes";
