import { longDate } from "@/lib/blog";

/** A certificate on the Certifications page. The certificates themselves come from content.ts. */
export interface Certificate {
  id: string;
  name: string;
  /** What the document covers, for the picture's description. */
  about: string;
  /** Year-month-day. */
  validUntil: string | null;
  note: string | null;
  /** The PDF. */
  file: string;
  /** Its first page, 1000 x 1414. */
  picture: string | null;
}

/** The line under the name. */
export const certificateNote = (c: Certificate) => c.note || (c.validUntil ? `Valid until ${longDate(c.validUntil)}` : "");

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
