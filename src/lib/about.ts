import type { DivisionId } from "@/lib/divisions";
import { PRODUCTS } from "@/lib/products";

/**
 * Everything the About page says. The story, industries, countries, factory
 * location and certifications come from the company profile deck and the
 * site's first About text. The lines under each value are DEMO TEXT until
 * Four Lines supplies its own. Two facts count what this site shows.
 */
export const ABOUT = {
  /** Two lines; the second is bold. */
  title: ["Built for", "heavy work."],
  intro: "Four Lines Industries engineers and builds storage, transport and enclosure equipment in the UAE.",
  /** Wrap the bold part in *asterisks*. */
  statement: ["From the first drawing", "to the day it works on site,", "*one team stays on the job.*"],
  story: [
    "We don’t just build storage and transport solutions. Every tank, trailer and modular skid we make is a testament to our skill, dedication and teamwork.",
    "Design, fabrication, rental and field service sit under one roof, so the people who draw your equipment work beside the people who build it and keep it running.",
  ],
  photos: [
    { src: "/images/rental/frac-tank.jpg", alt: "Red Four Lines frac tank on the road through the mountains", caption: "A frac tank on its way to site" },
    { src: "/images/mobility/lowbeds.jpg", alt: "Row of new trailer chassis outside the Four Lines factory", caption: "Our yard in Al Ghail Industrial Zone, UAE" },
  ],
  facts: [
    { value: "4", label: "Divisions" },
    { value: String(PRODUCTS.filter((p) => !p.demo).length), label: "Products" },
    { value: "UAE", label: "Home base" },
  ],
  values: [
    { name: "Quality", text: "Checked at every stage, from raw steel to final paint." },
    { name: "Performance", text: "Sized for the load, the climate and the road it will work on." },
    { name: "Innovation", text: "Custom engineering when a standard unit won’t do the job." },
    { name: "Teamwork", text: "One team from the first drawing to support on site." },
  ],
  industries: ["Oil & Gas", "Petrochemical", "Military", "Food & Beverage", "Dairy", "Construction", "Transport & Logistics"],
  regions: ["UAE", "Saudi Arabia", "Oman", "Africa", "Asia"],
  certifications: [
    { code: "ISO 9001:2015", text: "Quality management" },
    { code: "ISO 14001:2015", text: "Environmental management" },
    { code: "ISO 45001:2018", text: "Occupational health and safety" },
    { code: "UL 142", text: "Aboveground tanks" },
    { code: "UL 58", text: "Underground tanks" },
    { code: "DNV 2.7-1", text: "Offshore containers" },
    { code: "DNV 2.7-3", text: "Portable offshore units" },
  ],
};

/** The machine that stands for each division in the About page's list. */
export const ABOUT_MACHINES: Record<DivisionId, { src: string; alt: string }> = {
  mobility: { src: "/images/equipment_original.png", alt: "Four Lines tipper semi-trailer" },
  storage: { src: "/images/storage1.png", alt: "Four Lines storage tank with fuel dispensing unit" },
  enclosure: { src: "/images/enclosure.png", alt: "Four Lines acoustic generator enclosure" },
  rental: { src: "/images/equipment_3_new.png", alt: "Four Lines ISO tank available for rental" },
};
