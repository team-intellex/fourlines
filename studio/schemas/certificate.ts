import { defineField, defineType } from "sanity";
import { CertificateIcon } from "../icons";

export default defineType({
  name: "certificate",
  title: "Certificate",
  type: "document",
  icon: CertificateIcon,
  fields: [
    defineField({ name: "name", title: "Name", type: "string", placeholder: "ISO 9001:2015", validation: (rule) => rule.required().error("Give the certificate a name.") }),
    defineField({ name: "about", title: "What it covers", type: "string", placeholder: "Quality management" }),
    defineField({ name: "file", title: "PDF", type: "file", options: { accept: "application/pdf" }, validation: (rule) => rule.required().assetRequired().error("Upload the PDF. The certificate stays off the website without it.") }),
    defineField({
      name: "picture",
      title: "Picture of the first page",
      type: "image",
      description: "A screenshot of the first page, upright. Without it a plain document sign is shown.",
      options: { accept: "image/png, image/webp, image/jpeg" },
    }),
    defineField({
      name: "validUntil",
      title: "Valid until",
      type: "date",
      options: { dateFormat: "D MMMM YYYY" },
      validation: (rule) => rule.custom((date) => (date && date < new Date().toISOString().slice(0, 10) ? "This certificate has expired. The website shows this date to visitors." : true)).warning(),
    }),
    defineField({ name: "note", title: "Other note", type: "string", description: "Shown in place of the date, such as “UL listing, printed in 2018”." }),
    defineField({ name: "position", title: "Position", type: "number", description: "Smaller numbers come first.", validation: (rule) => rule.positive() }),
  ],
  orderings: [{ title: "Position", name: "position", by: [{ field: "position", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "about", media: "picture" } },
});
