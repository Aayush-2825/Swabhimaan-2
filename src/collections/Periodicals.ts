import { CollectionConfig } from "payload";

const Periodicals: CollectionConfig = {
  slug: "periodicals",
  admin: {
    useAsTitle: "title",
    group: "Publications",
    defaultColumns: ["title", "category", "publishedAt"],
  },
  access: {
    read: () => true, // public can read
    create: ({ req }) => !!req.user, // only logged-in users
    update: ({ req }) => !!req.user,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete: ({ req }) => (req.user as any)?.role === "admin", // only admin
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "description",
      type: "textarea",
      admin: {
        description: "Short description shown on the frontend",
        rows: 4,
      },
    },
    {
      name: "coverImage",
      label: "Cover Image",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: {
        description: "This image will appear on the card",
      },
    },
    {
      name: "pdf",
      label: "PDF File",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: {
        description: "The PDF that will be downloadable/viewable on the frontend",
      },
    },
    {
      name: "category",
      type: "select",
      options: ["Monthly", "Annual", "Special"],
      required: true,
    },
    {
      name: "publishedAt",
      type: "date",
      required: true,
      admin: {
        description: "Date when this periodical was released",
      },
    },
    {
      name: "tags",
      type: "array",
      label: "Tags (optional)",
      fields: [
        {
          name: "tag",
          type: "text",
          required: false,
        },
      ],
    },
  ],
};

export default Periodicals;