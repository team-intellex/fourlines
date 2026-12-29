import type { DivisionId } from "@/lib/divisions";

/** One product name in the client's list. `page` is the slug of the product page that covers it. */
export interface RangeItem {
  name: string;
  page?: string;
}

export interface Category {
  name: string;
  text: string;
  items: RangeItem[];
}

/**
 * The client's own product list: Division > Category > Product, in the names
 * and order of their product file. Names without a page are listed under their
 * category; add `page` once a product page exists.
 */
export const RANGE: Record<DivisionId, Category[]> = {
  mobility: [
    {
      name: "Semi Trailer",
      text: "Tankers, flatbeds, lowbeds, tippers and special trailers for tractor units.",
      items: [
        { name: "Flatbed" },
        { name: "Lowbed" },
        { name: "Cement Bulk Carrier", page: "cement-bulk-carriers" },
        { name: "Extendable Flatbed" },
        { name: "Curtain Side Trailer" },
        { name: "Frac Tank Trailer" },
        { name: "Tipping Semi Trailer" },
        { name: "Front Loading Low Bed" },
        { name: "Step Deck Trailer" },
        { name: "Skeleton Trailer" },
        { name: "A-Frame Trailer", page: "a-frame-trailers" },
        { name: "Block Carrier" },
        { name: "Car Carrier" },
        { name: "Water Tanker", page: "fuel-water-tankers" },
        { name: "Fuel Tanker", page: "fuel-water-tankers" },
        { name: "Bitumen Tanker" },
        { name: "Sewage Tanker" },
        { name: "Vacuum Tanker" },
        { name: "Chemical Tanker" },
      ],
    },
    {
      name: "Drawbar Trailer",
      text: "Towed trailers and tankers for rigid trucks.",
      items: [
        { name: "Water Tanker" },
        { name: "Fuel Tanker" },
        { name: "Bitumen Tanker" },
        { name: "Gas Tanker" },
        { name: "Sewage Tanker" },
        { name: "Flatbed" },
      ],
    },
    {
      name: "Vehicle Mounted Body",
      text: "Tipper, cargo and tanker bodies built onto your chassis.",
      items: [
        { name: "Pickup Body" },
        { name: "Cargo Body" },
        { name: "Flat Bed Body" },
        { name: "Tipper Body", page: "tipper-truck-bodies" },
        { name: "Curtain Side Body" },
        { name: "Reefer Body" },
        { name: "Utility Body" },
        { name: "Water Tanker Body" },
        { name: "Fuel Tanker Body" },
        { name: "Chemical Tanker Body" },
        { name: "Bitumen Tanker Body" },
        { name: "Vacuum Tanker Body" },
      ],
    },
    {
      name: "Mobile Units",
      text: "Workshops, offices, bowsers and camper vans on wheels.",
      items: [
        { name: "Mobile Workshop" },
        { name: "Mobile Office" },
        { name: "Mobile Fuel Bowser" },
        { name: "Mobile Lubrication Unit" },
        { name: "Camper Van" },
        { name: "Mobile Generator Skid" },
      ],
    },
    {
      name: "Armored & Specialty Vehicles",
      text: "Protected, emergency, airport and special purpose vehicles.",
      items: [
        { name: "Armored Personnel Carrier" },
        { name: "Riot Control Vehicle" },
        { name: "Secure Cash Carrier" },
        { name: "Surveillance / Command Vehicle" },
        { name: "Ambulance" },
        { name: "Fire Fighting Vehicle" },
        { name: "Airport Vehicle" },
        { name: "Catering Van" },
        { name: "Cargo Van" },
        { name: "Mortar Launcher Vehicle" },
        { name: "Hostage Rescue Vehicle" },
        { name: "Mobile Command Unit" },
      ],
    },
  ],
  storage: [
    {
      name: "Storage Tanks",
      text: "Above-ground, underground, vertical and rectangular tanks.",
      items: [
        { name: "Above Ground Cylindrical Horizontal Tank", page: "storage-tanks" },
        { name: "Under Ground Cylindrical Horizontal Tank", page: "storage-tanks" },
        { name: "Vertical Cylindrical Tank" },
        { name: "Rectangular Tank", page: "containerised-fuel-storage" },
        { name: "Elevated Tank" },
      ],
    },
    {
      name: "Process Tanks",
      text: "Mixing, heating, cooling and oilfield process tanks.",
      items: [
        { name: "Mixing & Agitation Tank", page: "mixing-acid-tanks" },
        { name: "Jacketed Heating Tank" },
        { name: "Cooling Tank" },
        { name: "CIP Tank" },
        { name: "Mud Recirculation Tank", page: "mixing-acid-tanks" },
        { name: "Chemical Neutralization Tank" },
      ],
    },
    {
      name: "ISO Tanks",
      text: "UN portable tanks in ISO frames, T1 to T75.",
      items: [
        { name: "ISO Tank Type T1 to T23", page: "iso-tanks" },
        { name: "ISO Tank Type T50" },
        { name: "ISO Tank Type T75" },
      ],
    },
    {
      name: "Pressure Vessels",
      text: "Air receivers, surge vessels and expansion tanks.",
      items: [
        { name: "Air Receiver" },
        { name: "Surge Vessel" },
        { name: "Expansion Tank" },
        { name: "Ammonia Receiver" },
      ],
    },
    {
      name: "Silos & Hoppers",
      text: "Silos for cement and dry bulk.",
      items: [
        { name: "Silo" },
      ],
    },
  ],
  enclosure: [
    {
      name: "Enclosures & Shelters",
      text: "E-houses, power shelters, control rooms and cabins.",
      items: [
        { name: "E-House", page: "e-houses-power-shelters" },
        { name: "Power Shelter", page: "e-houses-power-shelters" },
        { name: "Instrument Cabin", page: "site-offices-porta-cabins" },
        { name: "Control Room", page: "e-houses-power-shelters" },
        { name: "Porta Cabin", page: "site-offices-porta-cabins" },
        { name: "Site Office", page: "site-offices-porta-cabins" },
      ],
    },
    {
      name: "Electrical & Control Systems",
      text: "Control and instrumentation panels.",
      items: [
        { name: "Control Panel" },
        { name: "Instrumentation Panel" },
      ],
    },
    {
      name: "Integrated Skid Systems",
      text: "Pump, filtration, dosing, compressor and generator skids.",
      items: [
        { name: "Pump Skid" },
        { name: "Filtration Skid" },
        { name: "Dosing / Metering Skid" },
        { name: "Compressor Skid" },
        { name: "Generator Skid" },
      ],
    },
    {
      name: "Modular Skids & Remote Stations",
      text: "Modular skids and remote filling stations.",
      items: [
        { name: "Pump Skid" },
        { name: "Filtration Skid" },
        { name: "Dosing / Metering Skid" },
        { name: "Compressor Skid" },
        { name: "Generator Skid" },
        { name: "Chemical Injection Skid" },
      ],
    },
    {
      name: "Structural & Fabricated Systems",
      text: "Frames, platforms, walkways, canopies and cable trays.",
      items: [
        { name: "Steel Frame & Platform" },
        { name: "Walkway & Staircase" },
        { name: "Canopy & Support Frame" },
        { name: "Cable Tray & Conduit" },
      ],
    },
  ],
  rental: [
    {
      name: "Storage Tanks (Rental Fleet)",
      text: "Fuel and water tanks on hire.",
      items: [
        { name: "Fuel Tank (Rental)" },
        { name: "Water Tank (Rental)" },
      ],
    },
    {
      name: "ISO Tanks (Rental Fleet)",
      text: "ISO tanks on lease.",
      items: [
        { name: "ISO Tank Type T50", page: "iso-frac-tank-leasing" },
      ],
    },
    {
      name: "Field & Site Services",
      text: "Testing, installation, mobilization and site work.",
      items: [
        { name: "Pressure Testing & Certification" },
        { name: "Installation & Commissioning" },
        { name: "Equipment Mobilization" },
        { name: "Site Modification" },
      ],
    },
    {
      name: "General Equipment",
      text: "Equipment for hire.",
      items: [
        { name: "Rotary Arm" },
      ],
    },
    {
      name: "Service Contracts",
      text: "Maintenance contracts, overhauls and operators.",
      items: [
        { name: "Annual Maintenance Contract" },
        { name: "Turnkey Overhaul Package" },
        { name: "Operator Supply & Training" },
      ],
    },
  ],
};
