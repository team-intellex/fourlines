import EnquiryLink from "@/components/contact/EnquiryLink";
import { FOCUS_RING } from "@/components/home/styles";
import type { ProductCard } from "@/lib/products";

/** Products without a picture yet, by name. Each opens the enquiry form with that product filled in. */
export default function CategoryItems({ items }: { items: ProductCard[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((p) => (
        <li key={p.id}>
          <EnquiryLink
            product={p}
            title={`Ask about ${p.name}`}
            className={`inline-flex min-h-10 items-center rounded-full border border-slate-200 px-4 py-1.5 text-left font-tertiary text-sm leading-tight text-slate-600 transition-colors hover:border-slate-400 hover:text-[#15233f] lg:min-h-9 lg:px-3.5 ${FOCUS_RING}`}
          >
            {p.name}
          </EnquiryLink>
        </li>
      ))}
    </ul>
  );
}
