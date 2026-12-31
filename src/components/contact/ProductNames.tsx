"use client";

import { createContext } from "react";
import type { DivisionId } from "@/lib/divisions";

/** Every product name by division, which the enquiry form suggests. Set in the layout, because the form can open on any page. */
export const ProductNames = createContext<Record<DivisionId, string[]>>({ mobility: [], storage: [], enclosure: [], rental: [] });

export default function ProductNamesProvider({ names, children }: { names: Record<DivisionId, string[]>; children: React.ReactNode }) {
  return <ProductNames value={names}>{children}</ProductNames>;
}
