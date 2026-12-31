/** Addresses of the client's old website, under the page that takes their place. Google and old links follow them. */
const OLD_PAGES: Record<string, string[]> = {
  "/about": [
    "/about-us",
    "/testimonials",
  ],
  "/divisions/enclosure": [
    "/1-5-cbm-skip-bins",
    "/7-cbm",
    "/bollard",
    "/steel-fabrication",
    "/steel-structures",
    "/waste-management-eqipments",
  ],
  "/divisions/mobility": [
    "/baggage-trailer",
    "/curtain-side-trailer",
    "/drawbar-type-ro-ro-container-loading-trailer",
    "/flat-bed-trailer",
    "/low-bed-trailer",
    "/oil-field-equipments",
    "/oil-field-equipments/custom-build-oil-field-trailer",
    "/oil-field-equipments/porto-cabin-trailer",
    "/portocabin-trailer",
    "/skeletal-trailer",
    "/specialized-trailers",
    "/trailer",
    "/trailer/curtain-side-trailer",
    "/trailer/drawbar-trailer",
    "/trailer/drawbar-type-ro-ro-container-loading-trailer",
    "/trailer/flat-bed-trailer",
    "/trailer/low-bed-trailer",
    "/trailer/skeletal-trailer",
    "/trailer/specialized-trailers",
    "/tralior-skids",
  ],
  "/divisions/storage": [
    "/air-receiver-tank",
    "/fuel-pipelines",
    "/mbbr-tank",
    "/pipelines",
    "/skid",
    "/skid-mounted-surge-tank",
    "/skids",
  ],
  "/products": [
    "/category",
  ],
  "/products/mobility/a-frame-trailers": [
    "/a-frame-trailer",
    "/trailer/a-frame-trailer",
  ],
  "/products/mobility/cement-bulk-carriers": [
    "/bulk-tanker-trailer",
  ],
  "/products/mobility/fuel-water-tankers": [
    "/bitumen-tanker-trailer",
    "/chemical-tanker-trailer",
    "/sewage-tanker-trailer",
    "/tanker-trailers",
    "/vacuum-tanker-trailer",
    "/water-tanker-trailer",
  ],
  "/products/mobility/tipper-truck-bodies": [
    "/cargo-body",
    "/cargo-body-with-removable-type-side-doors-side-grills",
    "/panel-body",
    "/trailer/tipper-trailer",
    "/truck-bodies",
  ],
  "/products/rental/iso-frac-tank-leasing": [
    "/oil-field-equipments/frac-tank",
  ],
  "/products/storage/containerised-fuel-storage": [
    "/containerized-storage-tank",
  ],
  "/products/storage/iso-tanks": [
    "/17000-ltr-offshore-tank-container",
    "/iso-tank",
    "/iso-tank/17000-ltr-offshore-tank-container",
    "/iso-tank/21000-ltr-offshore-tank-container",
  ],
  "/products/storage/storage-tanks": [
    "/above-ground-tank",
    "/fuel-storage-tank",
    "/storage-tank",
    "/under-ground-tank",
    "/vertical-tank",
  ],
};

export const oldPages = Object.entries(OLD_PAGES).flatMap(([destination, sources]) => sources.map((source) => ({ source, destination, permanent: true })));
