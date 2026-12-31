import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import EnquiryLink from "@/components/contact/EnquiryLink";
import { FOCUS_RING } from "@/components/home/styles";
import type { DivisionId } from "@/lib/divisions";
import { findProduct, productPath } from "@/lib/products";
import type { RangeItem } from "@/lib/range";

const CHIP = `inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 py-1.5 text-left font-tertiary text-sm leading-tight transition-colors lg:min-h-9 lg:px-3.5 ${FOCUS_RING}`;

/**
 * The products of one category by name. A name with its own page opens it; the
 * others open the enquiry form with that product filled in.
 */
export default function CategoryItems({ division, category, items }: { division: DivisionId; category: string; items: RangeItem[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(({ name, page }) => {
        const product = findProduct(division, page);
        return (
          <li key={name}>
            {product ? (
              <Link href={productPath(product)} prefetch={false} className={`${CHIP} border-[#15233f] font-medium text-[#15233f] hover:bg-[#15233f] hover:text-white`}>
                {name}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            ) : (
              <EnquiryLink product={{ division, name, category }} title={`Ask about ${name}`} className={`${CHIP} border-slate-200 text-slate-600 hover:border-slate-400 hover:text-[#15233f]`}>
                {name}
              </EnquiryLink>
            )}
          </li>
        );
      })}
    </ul>
  );
}
