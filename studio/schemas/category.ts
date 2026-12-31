import { defineField, defineType } from "sanity";
import { DIVISIONS, divisionName } from "../divisions";
import { CategoryIcon } from "../icons";

export default defineType({
  name: "category",
  title: "Category",
  type: "document",
  icon: CategoryIcon,
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required().error("Give the category a name.") }),
    defineField({
      name: "division",
      title: "Division",
      type: "string",
      options: { list: DIVISIONS, layout: "radio" },
      validation: (rule) => rule.required().error("Choose the division it belongs to."),
    }),
    defineField({ name: "text", title: "Short description", type: "string" }),
    defineField({ name: "position", title: "Position", type: "number", description: "Smaller numbers come first.", validation: (rule) => rule.positive() }),
  ],
  orderings: [{ title: "Position", name: "position", by: [{ field: "position", direction: "asc" }] }],
  preview: {
    select: { title: "name", division: "division" },
    prepare: ({ title, division }) => ({ title, subtitle: divisionName(division) }),
  },
});
