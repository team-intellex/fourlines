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
  /** Where enquiries go. Once set, the form opens the visitor's email app with everything filled in. */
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
  quantity?: string;
  timing?: string;
}

export function contactPath(start: EnquiryStart = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(start)) if (value) query.set(key, value);
  const text = query.toString();
  return text ? `/contact?${text}` : "/contact";
}
