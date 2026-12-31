import type { DivisionId } from "@/lib/divisions";

/**
 * Four Lines' own contact details. Empty means "not supplied yet": the contact
 * page then says so instead of showing an invented number or address.
 */
export const CONTACT = {
  /** As it should read, e.g. with spaces; the call link is made from it. */
  phone: "+971 54 353 1444",
  /** The office line. */
  phone2: "+971 7 222 0035",
  /** The WhatsApp number for enquiries: country code first, digits only. */
  whatsapp: "971543531444",
  /** Where enquiries go. */
  email: "info@fourlinesuae.com",
  /** Street, area, city. */
  address: "Al Ghail Industrial Area, Ras Al Khaimah",
  country: "United Arab Emirates",
  /** Google Maps "Embed a map" address (the src of the iframe). */
  mapEmbed: "",
};

/** Answers already given elsewhere on the site, carried to the contact form in its address. */
export interface EnquiryStart {
  division?: DivisionId | null;
  product?: string;
  need?: string;
}

export function contactPath(start: EnquiryStart = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(start)) if (value) query.set(key, value);
  const text = query.toString();
  return text ? `/contact?${text}` : "/contact";
}

/** Links that open the visitor's own app with the message filled in. */
export const mailLink = (subject: string, text: string) => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
export const whatsappLink = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

/** The machine each division shows on the Contact page's square. Different from the home page's. */
export const CONTACT_MACHINES: Record<DivisionId, { src: string; alt: string }> = {
  mobility: { src: "/images/contact/yellow-tanker-cutout.webp", alt: "Yellow tanker semi-trailer behind its tractor unit" },
  storage: { src: "/images/products/iso-tank-for-hire-cutout.webp", alt: "Green Four Lines ISO tank in its steel frame" },
  enclosure: { src: "/images/products/acoustic-louvre-unit-cutout.webp", alt: "Four Lines acoustic generator enclosure" },
  rental: { src: "/images/products/jet-fuel-storage-tanks-cutout.webp", alt: "Row of horizontal steel fuel storage tanks" },
};
