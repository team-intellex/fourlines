import { CERTIFICATIONS } from "@/lib/certifications";
import type { DivisionId } from "@/lib/divisions";

/**
 * Everything the About page says. The story, industries, countries, factory
 * location and certifications come from the company profile deck and the
 * site's first About text. The lines under each value are DEMO TEXT until
 * Four Lines supplies its own. The team and factory size come from the client's
 * product file, the year from their earlier website.
 */
export const ABOUT = {
  /** Two lines. */
  title: ["Built for", "heavy work."],
  intro: "Four Lines Industries engineers and builds storage, transport and enclosure equipment in the UAE.",
  /** Wrap the bold part in *asterisks*. */
  statement: ["From the first drawing", "to the day it works on site,", "*one team stays on the job.*"],
  story: [
    "We don’t just build storage and transport solutions. Every tank, trailer and modular skid we make is a testament to our skill, dedication and teamwork.",
    "Design, fabrication, rental and field service sit under one roof, so the people who draw your equipment work beside the people who build it and keep it running.",
  ],
  photos: [
    { src: "/images/about/a-frame-trailer-road.webp", alt: "White Four Lines A-frame trailer behind a JAC tractor unit at the roadside", caption: "An A-frame trailer with its tractor unit" },
    { src: "/images/mobility/lowbeds.jpg", alt: "Row of new trailer chassis outside the Four Lines factory", caption: "Our yard in Al Ghail Industrial Zone, UAE" },
  ],
  facts: [
    { value: "2006", label: "Established in the UAE" },
    { value: "80+", label: "Engineers and craftsmen" },
    { value: "2.5", label: "Acre factory, plus 2.5 acres new" },
  ],
  values: [
    { name: "Quality", text: "Checked at every stage, from raw steel to final paint." },
    { name: "Performance", text: "Sized for the load, the climate and the road it will work on." },
    { name: "Innovation", text: "Custom engineering when a standard unit won’t do the job." },
    { name: "Teamwork", text: "One team from the first drawing to support on site." },
  ],
  industries: ["Oil & Gas", "Infrastructure", "Logistics", "Utilities", "Transportation", "Construction", "Marine", "Industrial"],
  regions: ["UAE", "Saudi Arabia", "Oman", "Africa", "Asia"],
  certifications: CERTIFICATIONS.flatMap((g) => g.items),
};

/** The machine that stands for each division in the About page's list. */
export const ABOUT_MACHINES: Record<DivisionId, { src: string; alt: string }> = {
  mobility: { src: "/images/range/armored-vehicle.webp", alt: "Orange six-wheel specialty truck with a crane" },
  storage: { src: "/images/products/blue-mud-tanks-cutout.webp", alt: "Pair of blue mud recirculation tanks" },
  enclosure: { src: "/images/about/generator-housing-cutout.webp", alt: "Grey generator housing with louvres and an access door" },
  rental: { src: "/images/range/low-bed-hire.webp", alt: "White Four Lines low bed trailer for hire" },
};
