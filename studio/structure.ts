import type { StructureResolver } from "sanity/structure";
import { DIVISIONS } from "./divisions";
import { BlogIcon, CategoryIcon, CertificateIcon, GalleryIcon, divisionIcon } from "./icons";

const ORDER = [
  { field: "position", direction: "asc" as const },
  { field: "name", direction: "asc" as const },
];

/** The menu. A division opens its products and a product its form, nothing in between. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      ...DIVISIONS.map(({ title, value }) =>
        S.listItem()
          .id(value)
          .title(title)
          .icon(divisionIcon(value))
          .child(
            S.documentTypeList("product")
              .title(`${title} products`)
              .apiVersion("2026-12-01")
              .filter('_type == "product" && (category->division == $division || !defined(category))')
              .params({ division: value })
              .defaultOrdering(ORDER)
          )
      ),
      S.divider(),
      S.documentTypeListItem("post").title("Blog").icon(BlogIcon),
      S.listItem().id("gallery").title("Gallery").icon(GalleryIcon).child(S.document().schemaType("gallery").documentId("gallery").title("Gallery")),
      S.documentTypeListItem("certificate").title("Certifications").icon(CertificateIcon),
      S.divider(),
      S.documentTypeListItem("category")
        .title("Product categories")
        .icon(CategoryIcon)
        .child(S.documentTypeList("category").title("Product categories").defaultOrdering([{ field: "division", direction: "asc" }, ...ORDER])),
    ]);
