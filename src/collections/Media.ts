import { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*", "application/pdf"],
  },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    delete: ({ req }) => (req.user as any)?.role === "admin",
  },
  fields: [],
};
