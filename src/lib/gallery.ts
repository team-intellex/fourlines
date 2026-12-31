import type { DivisionId } from "@/lib/divisions";

/** A picture on the Gallery page. The pictures themselves come from content.ts. */
export interface GalleryPicture {
  id: string;
  src: string;
  width: number;
  height: number;
  /** Shown under the picture, and read out for it. */
  caption: string;
  /** "company" is the factory and sites. Without one it is shown under "All" only. */
  group: DivisionId | "company" | null;
  /** The product alone, without a scene behind it: phones show it whole. */
  cutout: boolean;
}
