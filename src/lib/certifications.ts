/**
 * The certificates on the Certifications page, in the order they are shown. To
 * add or replace one, save its PDF and a picture of its first page (1000 x 1414)
 * under /public/certificates with the same name and change its line here.
 *
 * These six come from the client's old website. The ISO, OHSAS and DNV ones have
 * run out and the UL pages are from 2018, so `note` always says the date.
 */
export interface Certificate {
  name: string;
  /** File name in /public/certificates, without .pdf or .webp. */
  file: string;
  /** What the document covers, for the picture's description. */
  about: string;
  note: string;
}

export const CERTIFICATES: Certificate[] = [
  { name: "DNV 2.7-1", file: "four-lines-dnv-2-7-1", about: "Type approval for a 20 ft offshore tank container", note: "Valid until 23 November 2021" },
  { name: "ISO 9001:2015", file: "four-lines-iso-9001-2015", about: "Quality management", note: "Valid until 24 September 2020" },
  { name: "ISO 14001:2015", file: "four-lines-iso-14001-2015", about: "Environmental management", note: "Valid until 24 September 2020" },
  { name: "OHSAS 18001:2007", file: "four-lines-ohsas-18001-2007", about: "Occupational health and safety", note: "Valid until 24 September 2020" },
  { name: "UL 58", file: "four-lines-ul-58", about: "Underground tanks for flammable liquids", note: "UL listing, printed in 2018" },
  { name: "UL 142", file: "four-lines-ul-142", about: "Aboveground tanks for flammable liquids", note: "UL listing, printed in 2018" },
];

/** UL asks for this line beside pages copied from its directory. */
export const UL_NOTICE = "UL pages reprinted from the Online Certifications Directory with permission from UL. © 2018 UL LLC";

/** The seven standards in the client's product file, used on the About page. */
export const CERTIFICATIONS: { title: string; items: { code: string; text: string }[] }[] = [
  {
    title: "Product standards",
    items: [
      { code: "UL 142", text: "Above-ground flammable liquid tanks" },
      { code: "UL 58", text: "Steel underground tanks for flammable and combustible liquids" },
      { code: "DNV 2.7-1", text: "Offshore containers" },
      { code: "DNV-ST-E273", text: "2.7-3 portable offshore units" },
    ],
  },
  {
    title: "Management systems",
    items: [
      { code: "ISO 9001:2015", text: "Quality management system" },
      { code: "ISO 14001:2015", text: "Environmental management" },
      { code: "ISO 45001:2018", text: "Occupational health and safety" },
    ],
  },
];

/** From the Policies page of the client's own website, shortened. */
export const POLICIES = [
  {
    title: "Quality",
    points: [
      "Understand what customers need, and meet or exceed it.",
      "Keep improving our processes, services and procedures.",
      "Invest in the skills of our people.",
      "Follow the regulations, standards and codes that apply.",
    ],
  },
  {
    title: "Health and safety",
    points: [
      "Comply with health and safety laws and regulations.",
      "Reduce risk through good practice, controls and training.",
      "Act promptly on anything that could endanger employees or clients.",
      "Monitor our work to prevent injury and damage.",
    ],
  },
  {
    title: "Environment",
    points: ["Prevent pollution by reusing, recycling and cutting waste.", "Choose practices that keep pollution and risk as low as possible."],
  },
];
