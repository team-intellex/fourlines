/** The four divisions, in the site's order. The website knows them by `value`, so these stay as they are. */
export const DIVISIONS = [
  { title: "Mobility", value: "mobility" },
  { title: "Storage & Process", value: "storage" },
  { title: "Enclosure & Systems", value: "enclosure" },
  { title: "Rental & Service", value: "rental" },
];

export const divisionName = (value?: string) => DIVISIONS.find((d) => d.value === value)?.title ?? "";
