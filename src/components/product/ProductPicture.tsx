import Image from "next/image";
import type { ProductPhoto } from "@/lib/products";

/** Stands in for a product that has no photo yet: the site's tilted square in the division colour, with the emblem. */
export function PhotoPlaceholder({ label = false }: { label?: boolean }) {
  return (
    <span className="absolute inset-0 flex items-center justify-center [container-type:size]">
      <span aria-hidden="true" className="absolute aspect-square h-[78cqh] -rotate-[14deg] rounded-[16%] bg-(--accent,#0444fd)" />
      <span aria-hidden="true" className="absolute aspect-square h-[78cqh] -rotate-[14deg] rounded-[16%] bg-white/88" />
      <span className="relative flex flex-col items-center gap-[4cqh]">
        <Image src="/fourline_emblem.png" alt="" width={376} height={279} sizes="190px" className="h-[26cqh] w-auto" />
        {label && <span className="whitespace-nowrap text-sm font-medium text-[#0b0f1a]">Photo coming soon</span>}
      </span>
    </span>
  );
}

/**
 * A product's picture on a card. A cut-out floats in the space `cutout`
 * describes; a photo with its own background fills the space `photo` describes.
 */
export default function ProductPicture({
  photo,
  sizes,
  cutout,
  full,
  alt = photo?.alt ?? "",
  className = "",
  loading,
}: {
  /** Leave out for a product without photos: a placeholder takes its place. */
  photo?: ProductPhoto;
  sizes: string;
  /** Position classes for a cut-out. */
  cutout: string;
  /** Position classes for a photo with a background. */
  full: string;
  alt?: string;
  /** For the picture itself: hover movement and the like. */
  className?: string;
  loading?: "eager" | "lazy";
}) {
  if (!photo)
    return (
      <span className={`absolute block ${cutout}`}>
        <PhotoPlaceholder />
      </span>
    );
  return (
    <span className={`absolute block ${photo.cutout ? cutout : `overflow-hidden ${full}`}`}>
      <Image
        src={photo.src}
        alt={alt}
        fill
        loading={loading}
        sizes={sizes}
        className={`${photo.cutout ? "object-contain drop-shadow-[0_10px_8px_rgba(15,23,42,0.22)]" : "object-cover"} ${className}`}
      />
    </span>
  );
}
