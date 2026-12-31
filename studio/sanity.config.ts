import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import FieldWithMessage from "./FieldWithMessage";
import { Logo } from "./icons";
import { DATASET, PROJECT_ID } from "./project";
import category from "./schemas/category";
import certificate from "./schemas/certificate";
import gallery from "./schemas/gallery";
import post from "./schemas/post";
import product from "./schemas/product";
import { structure } from "./structure";
import { wording } from "./wording";

export default defineConfig({
  title: "Four Lines Industries",
  icon: Logo,
  projectId: PROJECT_ID,
  dataset: DATASET,
  i18n: { bundles: wording },
  form: { components: { field: FieldWithMessage } },
  // Only what is needed to add and publish content.
  releases: { enabled: false },
  scheduledDrafts: { enabled: false },
  tasks: { enabled: false },
  document: {
    comments: { enabled: false },
    // There is one Gallery: it can be changed, not added or deleted.
    newDocumentOptions: (options) => options.filter((o) => o.templateId !== "gallery"),
    actions: (actions, { schemaType }) => (schemaType === "gallery" ? actions.filter((a) => a.action === "publish" || a.action === "discardChanges" || a.action === "restore") : actions),
  },
  plugins: [structureTool({ title: "Content", structure })],
  schema: {
    types: [product, category, post, gallery, certificate],
  },
});
