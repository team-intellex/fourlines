"use client";

import { useState, type ComponentProps } from "react";
import EnquiryDialog, { type EnquiryProduct } from "@/components/contact/EnquiryDialog";
import SiteLink from "@/components/SiteLink";
import { contactPath } from "@/lib/contact";

/** Opens the small enquiry form for one product. It is still a link to the contact page, for a new tab. */
export default function EnquiryLink({ product, ...props }: { product: EnquiryProduct } & Omit<ComponentProps<typeof SiteLink>, "href" | "onGo">) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <SiteLink {...props} href={contactPath({ division: product.division, product: product.name })} prefetch={false} aria-haspopup="dialog" onGo={() => setOpen(true)} />
      {open && <EnquiryDialog product={product} onClose={() => setOpen(false)} />}
    </>
  );
}
