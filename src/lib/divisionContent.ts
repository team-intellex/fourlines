import { Gauge, Globe, ShieldCheck, Flame, Award, Wrench, Snowflake, Zap, Clock, Truck, Handshake, type LucideIcon } from "lucide-react";
import type { DivisionId } from "@/lib/divisions";

/**
 * Copy, photos and accent colours for the sections under the hero, per
 * division. All four divisions share the Mobility layout (intro + "wide range
 * of solutions" grid); only this content changes.
 *
 * Product photos come from the company profile deck ("Four Lines (1).pdf"):
 * Mobility pages 8–10, Storage & Process 12–13, Enclosure & Systems 15,
 * Rental & Service 17. For Storage, Enclosure and Rental the full original
 * photos were extracted from the PDF (the deck shows them cropped), cut out
 * with the macOS Vision foreground mask, cleaned of stray background, and
 * softly faded where a product runs off the photo. The transparent PNGs sit
 * in /images/<division>/cutouts/ and the original photos in /images/<division>/.
 */

export interface Solution {
  name: string;
  /** File name (without .png) in /images/<division>/cutouts/. */
  image: string;
  /** A demo product, standing in until the real one is supplied: the photo it borrows. */
  demo?: string;
}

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
    /** Headline lines; the word in `highlight` is set bold in the accent colour. */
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
    items: Solution[];
  };
}

const sheen = "radial-gradient(120% 90% at 30% 20%, rgba(255,255,255,0.14), rgba(255,255,255,0) 60%)";

export const DIVISION_CONTENT: Record<DivisionId, DivisionContent> = {
  mobility: {
    theme: {
      text: "#1d4ed8",
      onText: "#ffffff",
      cardFace: `${sheen}, linear-gradient(150deg, #1a5fe6 0%, #0b46c2 55%, #0838a3 100%)`,
      cardText: "#ffffff",
    },
    intro: {
      eyebrow: "Mobility Division",
      headline: ["Your Cargo.", "Our Mobility.", "A Stronger", "Tomorrow."],
      highlight: "Mobility.",
      lede: "Advanced transport equipment, modular systems and integrated solutions for a safer, more efficient and sustainable world.",
      image: "/images/mobility_1.png",
      imageAlt: "Fleet of Four Lines tipper trucks",
      imageRatio: "1797/875",
      highlights: [
        { icon: ShieldCheck, label: "Safety Focused" },
        { icon: Gauge, label: "High Performance" },
        { icon: Globe, label: "Global Reach" },
      ],
      body: "The Four Lines Mobility Division builds reliable, innovative transport solutions for heavy and oversized cargo, from tank and tipper trailers to special-purpose vehicles, engineered for safe, efficient and sustainable operation in the toughest conditions.",
    },
    solutions: {
      eyebrow: "Mobility Solutions",
      items: [
        { name: "Helipad Trailer", image: "helipad-trailer" },
        { name: "Low Bed Trailer", image: "low-bed-trailer" },
        { name: "Cement Bulker", image: "cement-bulker" },
        { name: "Tippers", image: "tippers" },
        { name: "A-Frame Trailer", image: "a-frame-trailer" },
        { name: "Frac Tank", image: "frac-tank" },
        { name: "Armored Vehicles", image: "armored-vehicle" },
        { name: "Special Trailers", image: "special-trailer" },
        { name: "Acid Tankers", image: "acid-tanker" },
        { name: "Oilfield Trailers", image: "oilfield-trailer" },
        { name: "Tipper Semi-Trailer", image: "tipper-trailer" },
        { name: "Trailer with Porta Cabin", image: "porta-cabin-trailer" },
        { name: "Fuel Tanker Systems", image: "fuel-system" },
        { name: "Airport Trailers", image: "airport-trailer" },
        { name: "Caravans", image: "caravan" },
        { name: "Flatbed Trailer", image: "flatbed" },
      ],
    },
  },

  storage: {
    theme: {
      // the brand lime is too light for text on white: a deep olive of it
      text: "#5f6f0a",
      onText: "#1a2205",
      cardFace: `${sheen}, linear-gradient(150deg, #d8ef4e 0%, #c3dc2c 55%, #a9c21c 100%)`,
      cardText: "#1a2205",
    },
    intro: {
      eyebrow: "Storage & Process Division",
      headline: ["Your Fuel.", "Our Storage.", "Stored with", "Confidence."],
      highlight: "Storage.",
      lede: "Engineered storage and process solutions for a safer, more efficient tomorrow.",
      image: "/images/storage/cutouts/acid-mixers.png",
      imageAlt: "Four Lines glycol and acid storage and mixing tanks",
      imageRatio: "1166/512",
      highlights: [
        { icon: Award, label: "UL & DNV Certified" },
        { icon: Flame, label: "Fuel & Chemical Ready" },
        { icon: Wrench, label: "Custom Built" },
      ],
      body: "From UL 142 fuel tanks and DNV offshore units to ISO tanks, pressure vessels and modular skids, the Storage & Process Division designs and builds storage that keeps fuel, water and chemicals safe, compliant and ready to dispense.",
    },
    solutions: {
      eyebrow: "Storage & Process Solutions",
      items: [
        { name: "ISO Tanks", image: "iso-tank" },
        { name: "Storage Tanks", image: "storage-tank" },
        { name: "UL Tanks", image: "ul-tank" },
        { name: "DNV Type Tanks", image: "dnv-tank" },
        { name: "Mobile Fuel Storage", image: "mobile-fuel-storage" },
        { name: "Offshore Tanks", image: "offshore-tanks" },
        { name: "Acid Mixers", image: "acid-mixers" },
        { name: "Mud Tanks", image: "mud-tanks" },
        { name: "UL Certified Tanks", image: "ul-certified-tanks" },
        { name: "Special Tanks", image: "special-tank" },
        { name: "Skid Mounted Tanks", image: "skid-mounted-tank" },
        { name: "ISO Tank Trailers", image: "iso-tank-trailer" },
      ],
    },
  },

  enclosure: {
    theme: {
      text: "#0b7328",
      onText: "#ffffff",
      cardFace: `${sheen}, linear-gradient(150deg, #138a35 0%, #0b7328 55%, #075a1e 100%)`,
      cardText: "#ffffff",
    },
    intro: {
      eyebrow: "Enclosure & Systems Division",
      headline: ["Your Power.", "Our Shield.", "Built for", "Progress."],
      highlight: "Shield.",
      lede: "Protecting technology, power, and people through smart enclosure solutions.",
      image: "/images/enclosure/cutouts/enclosure.png",
      imageAlt: "Four Lines acoustic generator enclosure",
      imageRatio: "666/347",
      highlights: [
        { icon: ShieldCheck, label: "Built to Protect" },
        { icon: Snowflake, label: "Extreme Climates" },
        { icon: Zap, label: "Power Ready" },
      ],
      body: "Generator housings, E-houses, control rooms, porta cabins and modular units: the Enclosure & Systems Division builds steel structures that shelter equipment and people, fitted out and ready to work on site.",
    },
    solutions: {
      eyebrow: "Enclosure & Systems Solutions",
      items: [
        { name: "Enclosures", image: "enclosure" },
        { name: "Power Units", image: "power-unit" },
        { name: "Porta Cabins", image: "porta-cabin" },
        { name: "Modular Units", image: "modular-unit" },
        { name: "Structures", image: "structures" },
        { name: "Skip Bins", image: "skip-bins" },
        { name: "Power Shelters", image: "power-shelter", demo: "/images/enclosure.png" },
        { name: "Site Offices", image: "site-office", demo: "/images/mobility/cutouts/porta-cabin-trailer.png" },
      ],
    },
  },

  rental: {
    theme: {
      text: "#c64a14",
      onText: "#ffffff",
      cardFace: `${sheen}, linear-gradient(150deg, #f37a43 0%, #ec642a 55%, #d24f17 100%)`,
      cardText: "#ffffff",
    },
    intro: {
      eyebrow: "Rental & Service Division",
      headline: ["Your Site.", "Our Service.", "Always,", "All Ways."],
      highlight: "Service.",
      lede: "Ready, reliable, and responsive solutions that perform whenever and wherever you need them.",
      image: "/images/rental/cutouts/frac-tank.png",
      imageAlt: "Four Lines frac tank on a tractor unit",
      imageRatio: "776/307",
      highlights: [
        { icon: Clock, label: "Rapid Deployment" },
        { icon: Truck, label: "Ready Fleet" },
        { icon: Handshake, label: "Flexible Terms" },
      ],
      body: "Tanks, trailers, generators, site cabins and mobile workshops on hire, backed by field maintenance and turnkey support, so your project has the equipment it needs, when and where it needs it.",
    },
    solutions: {
      eyebrow: "Rental & Service Solutions",
      items: [
        { name: "Trailers", image: "trailer" },
        { name: "Tank Leasing", image: "tank-leasing" },
        { name: "ISO Tanks & Enclosures", image: "iso-tank-enclosure" },
        { name: "Tankers", image: "tanker" },
        { name: "Offshore Equipment", image: "offshore-equipment" },
        { name: "Frac Tanks", image: "frac-tank" },
        { name: "Mud Recirculation Tanks", image: "mud-recirculation-tank", demo: "/images/storage/cutouts/mud-tanks.png" },
        { name: "Portable Fuel Tanks", image: "portable-fuel-tank", demo: "/images/storage/cutouts/mobile-fuel-storage.png" },
      ],
    },
  },
};
