import { ABOUT } from "@/lib/about";
import { DIVISIONS } from "@/lib/divisions";
import { LISTED_PRODUCTS, productPath } from "@/lib/products";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** A plain-text guide to the site for AI assistants (llmstxt.org). Says only what the pages say; demo products are left out. */
export function GET() {
  const link = (name: string, path: string, note = "") => `- [${name}](${SITE_URL}${path})${note && `: ${note}`}`;
  const text = [
    `# ${SITE_NAME}`,
    `> ${ABOUT.intro}`,
    `Four divisions: ${DIVISIONS.map((d) => d.name).join(", ")}.`,
    "## Divisions",
    DIVISIONS.map((d) => link(d.name, `/divisions/${d.id}`, `${d.description} Includes ${d.products.join(", ")}.`)).join("\n"),
    ...DIVISIONS.flatMap((d) => [
      `## ${d.name} products`,
      LISTED_PRODUCTS.filter((p) => p.division === d.id).map((p) => link(p.name, productPath(p))).join("\n"),
    ]),
    "## Company",
    [link("About", "/about", "who Four Lines is, what it works by and the industries it serves"), link("All products", "/products"), link("Contact and quotes", "/contact")].join("\n"),
  ].join("\n\n");
  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
