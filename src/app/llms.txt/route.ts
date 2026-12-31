import { ABOUT } from "@/lib/about";
import { postPath } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { DIVISIONS } from "@/lib/divisions";
import { hasPage } from "@/lib/products";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** A plain-text guide to the site for AI assistants (llmstxt.org). Says only what the pages say. */
export async function GET() {
  const { products, categories, posts } = await getContent();
  const link = (name: string, path: string, note = "") => `- [${name}](${SITE_URL}${path})${note && `: ${note}`}`;
  const text = [
    `# ${SITE_NAME}`,
    `> ${ABOUT.intro}`,
    `Four divisions: ${DIVISIONS.map((d) => d.name).join(", ")}.`,
    "## Divisions",
    DIVISIONS.map((d) => link(d.name, `/divisions/${d.id}`, `${d.description} Includes ${d.products.join(", ")}.`)).join("\n"),
    ...DIVISIONS.flatMap((d) => [
      `## ${d.name} products`,
      products.filter(hasPage).filter((p) => p.division === d.id).map((p) => link(p.name, p.path, p.summary)).join("\n"),
      `Full range: ${categories
        .filter((c) => c.division === d.id)
        .map((c) => ({ c, names: products.filter((p) => p.division === d.id && p.category === c.name).flatMap((p) => [p.name, ...p.otherNames]) }))
        .filter(({ names }) => names.length > 0)
        .map(({ c, names }) => `${c.name} (${[...new Set(names)].join(", ")})`)
        .join("; ")}.`,
    ]),
    ...(posts.length ? ["## Articles", posts.map((p) => link(p.title, postPath(p), p.summary)).join("\n")] : []),
    "## Company",
    [link("About", "/about", "who Four Lines is, what it works by and the industries it serves"), link("All products", "/products"), link("Gallery", "/gallery"), link("Certifications", "/certifications", ABOUT.certifications.map((c) => `${c.code} (${c.text})`).join(", ")), link("Policies", "/policies", "quality, health and safety"), ...(posts.length ? [link("Blog", "/blog", "guides and stories on trailers, tanks and enclosures")] : []), link("Contact and quotes", "/contact")].join("\n"),
  ].join("\n\n");
  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
