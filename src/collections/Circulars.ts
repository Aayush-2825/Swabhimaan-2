import { CollectionConfig } from "payload";

const Circulars: CollectionConfig = {
  slug: "circulars",
  admin: { useAsTitle: "title" },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete: ({ req }) => (req.user as any)?.role === "admin",
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "summary", type: "textarea" },
    {
      name: "featureImage",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "pdf",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    { name: "content", type: "richText" },
    {
      name: "author",
      type: "relationship",
      relationTo: "users",
      defaultValue: ({ req }) => req.user?.id,
    },
    { name: "publishedAt", type: "date", defaultValue: new Date().toISOString() },
  ],
};

export default Circulars;