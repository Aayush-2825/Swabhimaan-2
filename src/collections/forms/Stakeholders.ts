import { CollectionConfig } from "payload";

const Stakeholders: CollectionConfig = {
  slug: "stakeholders",
  labels: {
    singular: "Stakeholder",
    plural: "Stakeholders",
  },
  admin: {
    group: "Forms",
    useAsTitle: "name",
    defaultColumns: ["name", "organization", "email", "createdAt"],
  },
  access: {
    read: ({ req }) => !!req.user,
    create: ({ req }) => !req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "organization", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "message", type: "textarea", required: true },
  ],
};

export default Stakeholders;