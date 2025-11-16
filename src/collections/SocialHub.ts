import { CollectionConfig } from "payload";

export const SocialHub: CollectionConfig = {
  slug: "social-hub",
  admin: { useAsTitle: "title" },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => (req.user as any)?.role === "admin",
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "description", type: "textarea" },
    {
      name: "images",
      type: "upload",
      relationTo: "media",
      hasMany: true,
    },
    { name: "externalLink", type: "text" },
  ],
};
