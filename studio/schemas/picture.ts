import { defineField, type ImageValue } from "sanity";

/** Said by screen readers and used by image search. */
export const altField = defineField({
  name: "alt",
  title: "What the picture shows",
  type: "string",
  description: "A few words for Google and for people who can't see it, such as “White Four Lines fuel tanker”.",
  validation: (rule) => rule.custom((alt, { parent }) => (!(parent as ImageValue | undefined)?.asset || alt?.trim() ? true : "Say in a few words what the picture shows.")).warning(),
});

/** The width and file type are part of every uploaded picture's id: image-<name>-1600x900-webp. */
const read = (picture?: ImageValue) => picture?.asset?._ref?.match(/-(\d+)x(\d+)-(\w+)$/);

/** Warns about pictures that would look blurry. */
export const largeEnough = (picture: ImageValue | undefined, width: number) => {
  const found = read(picture);
  return !found || Number(found[1]) >= width ? true : `This picture is only ${found[1]} pixels wide and may look blurry. Use one of at least ${width}.`;
};

/** A JPG always has a background. */
export const isJpg = (picture?: ImageValue) => read(picture)?.[3] === "jpg";
