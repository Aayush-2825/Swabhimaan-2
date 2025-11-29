import { CollectionConfig } from "payload";

const SocietyStories: CollectionConfig = {
  slug: "society-stories",
  admin: { useAsTitle: "title" },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete: ({ req }) => (req.user as any)?.role === "admin",
  },
  fields: [
    { name: "title", type: "text", required: true, index: true },
    { name: "slug", type: "text", required: true, unique: true, index: true },
    { name: "summary", type: "textarea" },
    {
      name: "featureImage",
      type: "upload",
      relationTo: "media",
      index: true,
    },
    { name: "content", type: "richText", required: true },
    {
      name: "author",
      type: "relationship",
      relationTo: "users",
      defaultValue: ({ req }) => req.user?.id,
    },
    {
      name: "publishedAt",
      type: "date",
      defaultValue: new Date().toISOString(),
    },
  ],
};

export default SocietyStories;
