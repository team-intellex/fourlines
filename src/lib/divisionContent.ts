import { Gauge, Globe, ShieldCheck, Flame, Award, Wrench, Snowflake, Zap, Clock, Truck, Handshake, type LucideIcon } from "lucide-react";
import { DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";

/**
 * Copy, photos and accent colours for the sections under the hero, per
 * division. All four divisions share one layout; only this content changes.
 * The products themselves are in products.ts, the full range in range.ts.
 */

export interface DivisionTheme {
  /** Eyebrow, highlighted headline word and highlight pills (must read on white). */
  text: string;
  /** Text colour on the pills. */
  onText: string;
  /** Face of the highlighted product card. */
  cardFace: string;
  /** Label colour on the highlighted card. */
  cardText: string;
}

export interface DivisionContent {
  theme: DivisionTheme;
  intro: {
    eyebrow: string;
    /** Headline lines; the word in `highlight` is set in the accent colour. */
    headline: string[];
    highlight: string;
    lede: string;
    image: string;
    imageAlt: string;
    /** Intrinsic width / height of the intro image. */
    imageRatio: string;
    highlights: { icon: LucideIcon; label: string }[];
    body: string;
  };
  solutions: {
    eyebrow: string;
  };
}

const sheen = "radial-gradient(120% 90% at 30% 20%, rgba(255,255,255,0.14), rgba(255,255,255,0) 60%)";

export const DIVISION_CONTENT: Record<DivisionId, DivisionContent> = {
  mobility: {
    theme: {
      text: DIVISION_BY_ID.mobility.ink,
      onText: "#ffffff",
      cardFace: `${sheen}, linear-gradient(150deg, #3f1fae 0%, #250c78 55%, #1a0759 100%)`,
      cardText: "#ffffff",
    },
    intro: {
      eyebrow: "Mobility Division",
      headline: ["Your Cargo.", "Our Mobility.", "A Stronger", "Tomorrow."],
      highlight: "Mobility.",
      lede: "Advanced transport equipment, modular systems and integrated solutions for a safer, more efficient and sustainable world.",
      image: "/images/products/tipper-trucks-clear-cutout.webp",
      imageAlt: "Fleet of Four Lines tipper trucks",
      imageRatio: "2239/1169",
      highlights: [
        { icon: ShieldCheck, label: "Safety Focused" },
        { icon: Gauge, label: "High Performance" },
        { icon: Globe, label: "Global Reach" },
      ],
      body: "The Four Lines Mobility Division builds reliable, innovative transport solutions for heavy and oversized cargo, from tank and tipper trailers to special-purpose vehicles, engineered for safe, efficient and sustainable operation in the toughest conditions.",
    },
    solutions: {
      eyebrow: "Mobility Solutions",
    },
  },

  storage: {
    theme: {
      // the brand lime is too light for text on white: a deep olive of it
      text: DIVISION_BY_ID.storage.ink,
      onText: "#ffffff",
      cardFace: `${sheen}, linear-gradient(150deg, #d8ef4e 0%, #c3dc2c 55%, #a9c21c 100%)`,
      cardText: "#1a2205",
    },
    intro: {
      eyebrow: "Storage & Process Division",
      headline: ["Your Fuel.", "Our Storage.", "Stored with", "Confidence."],
      highlight: "Storage.",
      lede: "Engineered storage and process solutions for a safer, more efficient tomorrow.",
      image: "/images/products/jet-fuel-storage-tanks-cutout.webp",
      imageAlt: "Row of horizontal steel jet fuel storage tanks",
      imageRatio: "1651/728",
      highlights: [
        { icon: Award, label: "UL & DNV Certified" },
        { icon: Flame, label: "Fuel & Chemical Ready" },
        { icon: Wrench, label: "Custom Built" },
      ],
      body: "From UL 142 fuel tanks and DNV offshore units to ISO tanks, pressure vessels and modular skids, the Storage & Process Division designs and builds storage that keeps fuel, water and chemicals safe, compliant and ready to dispense.",
    },
    solutions: {
      eyebrow: "Storage & Process Solutions",
    },
  },

  enclosure: {
    theme: {
      text: DIVISION_BY_ID.enclosure.ink,
      onText: "#ffffff",
      cardFace: `${sheen}, linear-gradient(150deg, #138a35 0%, #0b7328 55%, #075a1e 100%)`,
      cardText: "#ffffff",
    },
    intro: {
      eyebrow: "Enclosure & Systems Division",
      headline: ["Your Power.", "Our Shield.", "Built for", "Progress."],
      highlight: "Shield.",
      lede: "Protecting technology, power, and people through smart enclosure solutions.",
      image: "/images/products/generator-container-cutout.webp",
      imageAlt: "Containerised generator housing with louvres and access doors",
      imageRatio: "1619/845",
      highlights: [
        { icon: ShieldCheck, label: "Built to Protect" },
        { icon: Snowflake, label: "Extreme Climates" },
        { icon: Zap, label: "Power Ready" },
      ],
      body: "Generator housings, E-houses, control rooms, porta cabins and modular units: the Enclosure & Systems Division builds steel structures that shelter equipment and people, fitted out and ready to work on site.",
    },
    solutions: {
      eyebrow: "Enclosure & Systems Solutions",
    },
  },

  rental: {
    theme: {
      text: DIVISION_BY_ID.rental.ink,
      onText: "#ffffff",
      cardFace: `${sheen}, linear-gradient(150deg, #f37a43 0%, #ec642a 55%, #d24f17 100%)`,
      cardText: "#ffffff",
    },
    intro: {
      eyebrow: "Rental & Service Division",
      headline: ["Your Site.", "Our Service.", "Always,", "All Ways."],
      highlight: "Service.",
      lede: "Ready, reliable, and responsive solutions that perform whenever and wherever you need them.",
      image: "/images/products/frac-tank-trailer-cutout.webp",
      imageAlt: "Four Lines frac tank on a tractor unit",
      imageRatio: "1543/592",
      highlights: [
        { icon: Clock, label: "Rapid Deployment" },
        { icon: Truck, label: "Ready Fleet" },
        { icon: Handshake, label: "Flexible Terms" },
      ],
      body: "Tanks, trailers, generators, site cabins and mobile workshops on hire, backed by field maintenance and turnkey support, so your project has the equipment it needs, when and where it needs it.",
    },
    solutions: {
      eyebrow: "Rental & Service Solutions",
    },
  },
};
