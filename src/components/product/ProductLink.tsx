import type { ComponentProps } from "react";
import Link from "next/link";
import EnquiryLink from "@/components/contact/EnquiryLink";
import type { CatalogueCard } from "@/lib/catalogue";
import type { DivisionId } from "@/lib/divisions";

/** A product card's link: to the product's page, or to the enquiry form when it has none yet. */
export default function ProductLink({ division, card, ...props }: { division: DivisionId; card: CatalogueCard } & Omit<ComponentProps<typeof Link>, "href">) {
  if (card.path) return <Link href={card.path} prefetch={false} {...props} />;
  return <EnquiryLink product={{ division, name: card.name, category: card.category, photo: card.photo }} {...props} />;
}
