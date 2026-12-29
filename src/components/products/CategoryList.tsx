import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contactPath } from "@/lib/contact";
import type { DivisionId } from "@/lib/divisions";
import { findProduct, productPath } from "@/lib/products";
import type { RangeItem } from "@/lib/range";

const RING = "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand";

/**
 * The products of one category by name. A name with its own page opens it; the
 * others open the contact form with that product filled in.
 */
export default function CategoryItems({ division, items }: { division: DivisionId; items: RangeItem[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(({ name, page }) => {
        const product = findProduct(division, page);
        return (
          <li key={name}>
            <Link
              href={product ? productPath(product) : contactPath({ division, product: name })}
              title={product ? undefined : `Ask about ${name}`}
              prefetch={false}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 py-1.5 font-tertiary text-sm leading-tight transition-colors lg:min-h-9 lg:px-3.5 ${RING} ${
                product ? "border-[#15233f] font-medium text-[#15233f] hover:bg-[#15233f] hover:text-white" : "border-slate-200 text-slate-600 hover:border-slate-400 hover:text-[#15233f]"
              }`}
            >
              {name}
              {product && <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
