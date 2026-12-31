"use client";

import { useEffect, useState } from "react";
import { DIVISION_EVENT, divisionTitle, isDivisionId, type DivisionId } from "@/lib/divisions";
import type { ProductCard } from "@/lib/products";
import DivisionIntro from "@/components/division/DivisionIntro";
import DivisionSolutions from "@/components/division/DivisionSolutions";
import DivisionsPanel from "@/components/division/DivisionsPanel";

/**
 * Everything between the hero and the footer. Follows the division on stage
 * in the hero (picked from the navbar, the hero thumbnails or the divisions
 * panel), so scrolling down always shows that division's sections.
 *
 * Every division uses the same designed sections (first built for Mobility),
 * filled from DIVISION_CONTENT.
 */
export default function DivisionSections({ initialDivision = "mobility", products }: { initialDivision?: DivisionId; products: ProductCard[] }) {
  const [division, setDivision] = useState<DivisionId>(initialDivision);

  useEffect(() => {
    const onDivision = (e: Event) => {
      const id = (e as CustomEvent<unknown>).detail;
      if (!isDivisionId(id)) return;
      setDivision(id);
      // Keep the address in step, so a division can be shared or reloaded.
      const url = `/divisions/${id}`;
      if (window.location.pathname !== url) window.history.replaceState(null, "", url);
      document.title = `${divisionTitle(id)} | Four Lines Industries`;
    };
    window.addEventListener(DIVISION_EVENT, onDivision);
    return () => window.removeEventListener(DIVISION_EVENT, onDivision);
  }, []);

  return (
    <>
      {/* keyed so a division change remounts and fades the new sections in */}
      <div key={division} className="division-in">
        <DivisionIntro division={division} />
        <DivisionSolutions division={division} items={products.filter((p) => p.division === division)} />
      </div>
      <DivisionsPanel key={`panel-${division}`} current={division} />
    </>
  );
}
