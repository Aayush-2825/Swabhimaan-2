import { CollectionConfig } from "payload";

const Volunteers: CollectionConfig = {
  slug: "volunteers",
  labels: {
    singular: "Volunteer",
    plural: "Volunteers",
  },
  admin: {
    group: "Forms",
    useAsTitle: "name",
    defaultColumns: ["name", "email", "availability", "createdAt"],
  },
  access: {
    read: ({ req }) => !!req.user,
    create: ({ req }) => !req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "skills", type: "textarea", required: true },
    {
      name: "availability",
      type: "select",
      required: true,
      options: [
        { label: "Weekends", value: "weekends" },
        { label: "Evenings", value: "evenings" },
        { label: "Full Time", value: "fulltime" },
        { label: "Remote Only", value: "remote" },
      ],
    },
  ],
};

export default Volunteers;