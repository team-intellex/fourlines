import { DIVISIONS, DIVISION_BY_ID } from "@/lib/divisions";
import type { Category, ProductCard } from "@/lib/products";

type Page = ProductCard & { path: string };

interface Choice {
  name: string;
  href: string;
  on: boolean;
  note?: string;
  color?: string;
  product?: ProductCard;
}

export interface Step {
  label: string;
  value: string;
  choices: Choice[];
}

/** Division, category, product: the choices at each step, all leading to a product page. */
export function stepsFor(product: Page, pages: Page[], categories: Category[]): Step[] {
  const inDivision = pages.filter((p) => p.division === product.division);
  const count = (n: number) => `${n} product${n === 1 ? "" : "s"}`;
  return [
    {
      label: "Division",
      value: DIVISION_BY_ID[product.division].name,
      choices: DIVISIONS.flatMap((d) => {
        const own = pages.filter((p) => p.division === d.id);
        return own.length ? [{ name: d.name, note: count(own.length), color: d.color, on: d.id === product.division, href: own[0].path }] : [];
      }),
    },
    {
      label: "Category",
      value: product.category,
      choices: categories.flatMap((c) => {
        const own = c.division === product.division ? inDivision.filter((p) => p.category === c.name) : [];
        return own.length ? [{ name: c.name, note: count(own.length), on: c.name === product.category, href: own[0].path }] : [];
      }),
    },
    {
      label: "Product",
      value: product.name,
      choices: inDivision.filter((p) => p.category === product.category).map((p) => ({ name: p.name, on: p.id === product.id, href: p.path, product: p })),
    },
  ];
}
