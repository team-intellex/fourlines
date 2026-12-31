import { defineArrayMember, defineField, defineType } from "sanity";
import { DIVISIONS, divisionName } from "../divisions";
import { altField, largeEnough } from "./picture";
import { BlogIcon } from "../icons";

export default defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  icon: BlogIcon,
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => [rule.required().error("Give the post a title."), rule.max(70).warning("Google cuts titles after about 60 letters.")] }),
    defineField({
      name: "slug",
      title: "Page address",
      type: "slug",
      description: "Press Generate. Don't change it later, or old links to the post stop working.",
      options: { source: "title", maxLength: 80 },
      validation: (rule) => rule.required().error("Press Generate, so the post gets its page."),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      options: { dateFormat: "D MMMM YYYY" },
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required().error("Choose the date shown on the post."),
    }),
    defineField({
      name: "category",
      title: "Topic",
      type: "string",
      options: { list: [...DIVISIONS, { title: "Company news", value: "company" }], layout: "radio" },
      validation: (rule) => rule.required().error("Choose a topic."),
    }),
    defineField({
      name: "image",
      title: "Picture",
      type: "image",
      description: "Wide, at least 1600 pixels.",
      options: { accept: "image/png, image/webp, image/jpeg" },
      fields: [altField],
      validation: (rule) => [rule.required().assetRequired().error("Add a picture. The post stays off the website without one."), rule.custom((picture) => largeEnough(picture, 1000)).warning()],
    }),
    defineField({
      name: "summary",
      title: "Short summary",
      type: "text",
      rows: 3,
      description: "One or two sentences, shown on the blog page and by Google.",
      validation: (rule) => [rule.required().error("Add one or two sentences."), rule.max(160).warning("Google cuts it after about 160 letters.")],
    }),
    defineField({
      name: "body",
      title: "Article",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Text", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Small heading", value: "h3" },
          ],
          lists: [
            { title: "Points", value: "bullet" },
            { title: "Numbers", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                title: "Link",
                type: "object",
                fields: [defineField({ name: "href", title: "Address", type: "url", validation: (rule) => rule.uri({ allowRelative: true, scheme: ["https", "http", "mailto", "tel"] }) })],
              },
            ],
          },
        }),
        defineArrayMember({ type: "image", title: "Picture", options: { accept: "image/png, image/webp, image/jpeg" }, fields: [altField] }),
      ],
      validation: (rule) => rule.required().min(1).error("Write the article."),
    }),
  ],
  orderings: [{ title: "Newest first", name: "date", by: [{ field: "date", direction: "desc" }] }],
  preview: {
    select: { title: "title", media: "image", date: "date", category: "category" },
    prepare: ({ title, media, date, category }) => ({ title, media, subtitle: [date, category === "company" ? "Company news" : divisionName(category)].filter(Boolean).join(" · ") }),
  },
});
