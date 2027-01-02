import { defineArrayMember, defineField, defineType, type ImageValue, type Reference } from "sanity";
import { divisionName } from "../divisions";
import { altField, isJpg, largeEnough } from "./picture";
import CategorySelect from "../CategorySelect";
import PictureUpload from "../PictureUpload";
import ProductSteps from "../ProductSteps";
import { ProductIcon } from "../icons";

/** The details shown on a product's page. The website reads them by these names. */
const DETAILS: [name: string, title: string, example: string][] = [
  ["type", "Type", "Semi-trailer or truck-mounted"],
  ["application", "Application", "Fuel, water, liquid chemicals"],
  ["build", "Build", "Single or multi-compartment"],
  ["materials", "Materials", "Carbon steel, stainless 304 or 316L, aluminium"],
  ["capacity", "Capacity", "2,500 L to 250,000 L"],
  ["tankTypes", "Tank types", "T1 to T23"],
  ["standards", "Standards", "UL 142, DNV 2.7-1"],
  ["finish", "Finish", "Sandblasted and painted in your colour"],
  ["delivery", "Delivery", "Delivered across the GCC"],
];

interface ProductValue {
  _id: string;
  name?: string;
  summary?: string;
  category?: Reference;
}

export default defineType({
  name: "product",
  title: "Product",
  type: "document",
  icon: ProductIcon,
  // The steps of the form, in order. ProductSteps shows them with a Next button.
  groups: [
    { name: "basics", title: "Name and category", default: true },
    { name: "picture", title: "Picture and description" },
    { name: "details", title: "Details" },
    { name: "extra", title: "Extra" },
  ],
  components: { input: ProductSteps },
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "basics",
      validation: (rule) => [
        rule.required().error("Give the product a name."),
        rule.max(60).warning("Shorter fits better on the cards: keep it under 60 letters."),
        rule
          .custom(async (name, { document, getClient }) => {
            const { _id, category } = document as unknown as ProductValue;
            if (!name || !category?._ref) return true;
            const id = _id.replace(/^drafts\./, "");
            const twin = await getClient({ apiVersion: "2026-12-01" }).fetch<number>(
              'count(*[_type == "product" && !(_id in [$id, "drafts." + $id]) && category._ref == $category && lower(name) == lower($name)])',
              { id, category: category._ref, name }
            );
            return twin ? "This sub-category already has a product with this name." : true;
          })
          .warning(),
      ],
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "basics",
      components: { input: CategorySelect },
      validation: (rule) => rule.required().error("Choose a category and a sub-category, so the product appears on the website."),
    }),
    defineField({
      name: "photos",
      title: "Pictures",
      type: "array",
      group: "picture",
      description: "The first picture is shown everywhere, so use one with the background removed (PNG or WebP), about 1600 pixels wide. The others appear in the gallery on the product's page. Drag to change the order; click a picture to say what it shows.",
      options: { layout: "grid" },
      components: { input: PictureUpload },
      of: [defineArrayMember({ type: "image", options: { accept: "image/png, image/webp, image/jpeg" }, fields: [altField], validation: (rule) => rule.custom((picture) => largeEnough(picture as ImageValue, 700)).warning() })],
      validation: (rule) => [
        rule
          .custom((photos, { document }) => (!photos?.length && (document as unknown as ProductValue)?.summary?.trim() ? "Without a picture the page says “Photo coming soon”." : true))
          .warning(),
        rule.custom((photos) => (isJpg(photos?.[0] as ImageValue) ? "The first picture is a JPG, which always has a background. Use a PNG or WebP with the background removed." : true)).warning(),
      ],
    }),
    defineField({
      name: "summary",
      title: "Description",
      type: "text",
      rows: 3,
      group: "picture",
      description: "One or two sentences. A product with a description gets its own page; without one, visitors can ask for a quote.",
      validation: (rule) => rule.max(200).warning("Shorter reads better: keep it under 200 letters."),
    }),
    defineField({
      name: "specs",
      title: "Details",
      type: "object",
      group: "details",
      description: "Fill in what applies. Empty ones are left out on the website.",
      options: { collapsible: false },
      fields: DETAILS.map(([name, title, example]) =>
        defineField({ name, title, type: "string", placeholder: example, validation: (rule) => rule.max(90).warning("Keep it under 90 letters, so it fits its card."), ...(name === "materials" && { description: "Put a comma between materials." }) })
      ),
    }),
    defineField({
      name: "versions",
      title: "Additional details",
      type: "array",
      group: "details",
      description: "Anything else worth adding, one in each line, such as “Single compartment” or “Short term”.",
      of: [defineArrayMember({ type: "string", validation: (rule) => rule.max(40).warning("Keep each one short.") })],
      validation: (rule) => rule.unique().error("This is in the list twice."),
    }),
    defineField({
      name: "otherNames",
      title: "Other names",
      type: "array",
      group: "extra",
      description: "Other words customers use for this product. The search on the website finds it by them.",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.unique().error("This name is in the list twice."),
    }),
    defineField({
      name: "slug",
      title: "Page address",
      type: "slug",
      group: "extra",
      description: "Made from the name by itself. Don't change it later, or old links to the page stop working.",
      options: { source: "name", maxLength: 80 },
      validation: (rule) =>
        rule.custom((slug, { document }) => ((document as unknown as ProductValue | undefined)?.summary?.trim() && !slug?.current ? "The page needs an address: press Generate." : true)),
    }),
    defineField({ name: "position", title: "Position", type: "number", group: "extra", description: "Smaller numbers come first in the division. Empty comes last.", validation: (rule) => rule.positive() }),
  ],
  orderings: [
    { title: "Position", name: "position", by: [{ field: "position", direction: "asc" }] },
    { title: "Name", name: "name", by: [{ field: "name", direction: "asc" }] },
  ],
  preview: {
    select: { title: "name", media: "photos.0", summary: "summary", category: "category.name", division: "category.division" },
    prepare: ({ title, media, summary, category, division }) => ({
      title,
      media,
      subtitle: [summary ? "Own page" : media ? "Picture only" : "Name only", category, divisionName(division)].filter(Boolean).join(" · "),
    }),
  },
});
