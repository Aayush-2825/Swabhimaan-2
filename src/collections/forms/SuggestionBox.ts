import { CollectionConfig } from "payload";

export const SuggestionBox: CollectionConfig = {
  slug: "suggestion-box",
  labels: { singular: "Suggestion", plural: "Suggestions" },
  admin: {
    group: "Forms",
    useAsTitle: "name",
    defaultColumns: ["name", "email", "createdAt"],
  },
  access: {
    // allow public submissions but only admins can read
    create: ({ req }) => !req.user,
    read: ({ req }) => !!req.user,
    update: () => false,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "email",
      type: "email",
      required: true,
    },
    {
      name: "suggestion",
      type: "textarea",
      required: true,
    },
  ],
};
