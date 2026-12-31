"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import ProductPicture from "@/components/product/ProductPicture";
import { FOCUS_RING } from "@/components/home/styles";
import { DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";
import type { ProductPhoto } from "@/lib/products";

export interface EnquiryProduct {
  division: DivisionId;
  name: string;
  category?: string;
  photo?: ProductPhoto;
  /** The product's own page, when it has one. */
  path?: string;
}

/** The Contact page's form in a pop-up, with the product already filled in. */
export default function EnquiryDialog({ product, onClose }: { product: EnquiryProduct; onClose: () => void }) {
  const { name, category, photo, path } = product;
  const ref = useRef<HTMLDialogElement>(null);
  const [division, setDivision] = useState(product.division);
  const titleId = useId();

  useEffect(() => {
    const page = document.documentElement;
    if (!ref.current?.open) ref.current?.showModal();
    page.style.overflow = "hidden";
    return () => {
      page.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      data-lenis-prevent
      onClose={onClose}
      // The dark area around the form belongs to the dialog itself.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="division-in m-auto max-h-[calc(100dvh-2rem)] w-[min(calc(100vw-2rem),40rem)] overflow-y-auto overscroll-contain rounded-[22px] bg-white font-tertiary text-[#0a1230] [scrollbar-width:thin] backdrop:bg-black/55"
    >
      {/* Stays in view, so the form can always be closed. */}
      <div className="sticky top-0 z-10 flex items-center gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-7">
        <span className="relative h-14 w-18 shrink-0 overflow-hidden rounded-xl bg-[#f2f2f3]" style={{ ["--accent" as string]: DIVISION_BY_ID[product.division].color }}>
          <ProductPicture photo={photo} alt="" sizes="144px" cutout="inset-1.5" full="inset-0" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id={titleId} className="text-lg font-semibold leading-tight tracking-[-0.02em] break-words">
            {name}
          </h2>
          {category && <p className="mt-0.5 text-sm text-slate-600">{category}</p>}
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
          className={`-mr-1 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f2f2f3] transition-colors hover:bg-slate-200 ${FOCUS_RING}`}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="px-5 pb-5 pt-5 sm:px-7 sm:pb-6">
        <ContactForm popup division={division} onDivision={setDivision} product={name} path={path} job={`I would like a quote for ${name}.`} />
      </div>
    </dialog>
  );
}
