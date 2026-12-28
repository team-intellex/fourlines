import type { Metadata } from "next";
import { CONTACT } from "@/lib/contact";

/** The site's public address. Set NEXT_PUBLIC_SITE_URL to the real domain when it goes live. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fourlines-henna.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Four Lines Industries LLC";

const SHARE_IMAGE = { url: "/opengraph-image.png", alt: SITE_NAME };

/**
 * Everything search engines and link previews need for one page. `path` is its
 * one official address; `index: false` keeps a page that isn't real yet out of search results.
 */
export function pageMeta({ title, description, path, index = true }: { title: string; description: string; path: string; index?: boolean }): Metadata {
  const full = path === "/" ? title : `${title} | Four Lines Industries`;
  return {
    title: { absolute: full },
    description,
    ...(!index && { robots: { index: false } }),
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en", title: full, description, url: path, images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: full, description, images: [SHARE_IMAGE] },
  };
}

/** Who runs the site. Only what is known: phone, email and address join once they are filled in in contact.ts. */
export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "Four Lines",
  url: SITE_URL,
  logo: `${SITE_URL}/icons/icon-512.png`,
  ...(CONTACT.phone && { telephone: CONTACT.phone }),
  ...(CONTACT.email && { email: CONTACT.email }),
  address: {
    "@type": "PostalAddress",
    ...(CONTACT.address && { streetAddress: CONTACT.address }),
    addressCountry: "AE",
  },
};

/** The page's place in the site, from the home page down. */
export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});
