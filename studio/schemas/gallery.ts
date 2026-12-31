import { defineArrayMember, defineField, defineType, type FieldProps, type ImageValue } from "sanity";
import { DIVISIONS, divisionName } from "../divisions";
import { GalleryIcon } from "../icons";
import PictureUpload from "../PictureUpload";
import { largeEnough } from "./picture";

/** The website knows this group by "company". */
const FACTORY = { title: "Factory & sites", value: "company" };

/** One screen with every picture of the Gallery page, in the order shown there. */
export default defineType({
  name: "gallery",
  title: "Gallery",
  type: "document",
  icon: GalleryIcon,
  __experimental_formPreviewTitle: false,
  fields: [
    defineField({
      name: "pictures",
      title: "Pictures",
      type: "array",
      options: { layout: "grid", collapseItemsAfter: false },
      // PictureUpload shows the heading and the help itself.
      components: { input: PictureUpload, field: (props: FieldProps) => props.children },
      of: [
        defineArrayMember({
          type: "image",
          title: "Picture",
          options: { accept: "image/png, image/webp, image/jpeg" },
          fields: [
            defineField({
              name: "caption",
              title: "Name of the picture",
              type: "string",
              placeholder: "Tipper fleet ready for delivery",
              description: "Shown with the picture, and read by Google.",
              validation: (rule) => [rule.required().warning("Give the picture a short name."), rule.max(70).warning("Shorter reads better: keep it under 70 letters.")],
            }),
            defineField({
              name: "group",
              title: "Shown under",
              type: "string",
              options: { list: [...DIVISIONS, FACTORY] },
              validation: (rule) => rule.required().warning("Choose where it belongs. Until then it is only shown under “All”."),
            }),
          ],
          preview: {
            select: { caption: "caption", group: "group", media: "asset" },
            prepare: ({ caption, group, media }) => ({ title: caption || "No name yet", subtitle: group === FACTORY.value ? FACTORY.title : divisionName(group), media }),
          },
          validation: (rule) => rule.custom((picture) => largeEnough(picture as ImageValue, 500)).warning(),
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Gallery" }) },
});
