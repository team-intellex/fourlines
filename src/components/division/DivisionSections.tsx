"use client";

import { useEffect, useState } from "react";
import { DIVISION_BY_ID, DIVISION_EVENT, isDivisionId, type DivisionId } from "@/lib/divisions";
import MobilityIntro from "@/components/division/MobilityIntro";
import MobilitySolutions from "@/components/division/MobilitySolutions";
import DivisionIntro from "@/components/division/DivisionIntro";
import DivisionsPanel from "@/components/division/DivisionsPanel";

/**
 * Everything between the hero and the footer. Follows the division on stage
 * in the hero (picked from the navbar, the hero thumbnails or the divisions
 * panel), so scrolling down always shows that division's sections.
 *
 * Mobility has its own designed sections; the other divisions fall back to a
 * data-driven intro until theirs are built.
 */
export default function DivisionSections() {
  const [division, setDivision] = useState<DivisionId>("mobility");

  useEffect(() => {
    const onDivision = (e: Event) => {
      const id = (e as CustomEvent<unknown>).detail;
      if (isDivisionId(id)) setDivision(id);
    };
    window.addEventListener(DIVISION_EVENT, onDivision);
    return () => window.removeEventListener(DIVISION_EVENT, onDivision);
  }, []);

  return (
    <>
      {/* keyed so a division change remounts and fades the new sections in */}
      <div key={division} className="division-in">
        {division === "mobility" ? (
          <>
            <MobilityIntro />
            <MobilitySolutions />
          </>
        ) : (
          <DivisionIntro division={DIVISION_BY_ID[division]} />
        )}
      </div>
      <DivisionsPanel key={`panel-${division}`} current={division} />
    </>
  );
}
