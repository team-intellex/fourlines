import type { ComponentProps } from "react";
import Link from "next/link";
import EnquiryLink from "@/components/contact/EnquiryLink";
import type { ProductCard } from "@/lib/products";

/** A product card's link: to the product's page, or to the enquiry form when it has none yet. */
export default function ProductLink({ card, ...props }: { card: ProductCard } & Omit<ComponentProps<typeof Link>, "href">) {
  if (card.path) return <Link href={card.path} prefetch={false} {...props} />;
  return <EnquiryLink product={card} {...props} />;
}
