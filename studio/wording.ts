import { defineLocaleResourceBundle } from "sanity";

/** Plain words in place of Sanity's technical ones, wherever a form says what is missing. */
export const wording = [
  defineLocaleResourceBundle({
    locale: "en-US",
    namespace: "validation",
    resources: {
      "panel.title": "Please check",
      "slug.not-unique": "Another page already has this address. Change a word in it.",
    },
  }),
  defineLocaleResourceBundle({
    locale: "en-US",
    namespace: "structure",
    resources: {
      "action.publish.validation-in-progress.label": "Checking…",
      "action.publish.validation-issues-toast.title": "Not ready to publish",
      "action.publish.validation-issues-toast.description": "Please fill in the fields marked in red first.",
      "action.publish.validation-issues.tooltip": "Fill in the fields marked in red, then you can publish.",
    },
  }),
  defineLocaleResourceBundle({
    locale: "en-US",
    namespace: "studio",
    resources: { "inputs.array.no-items-label": "Nothing added yet" },
  }),
];
