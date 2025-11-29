import { CollectionConfig } from "payload";

const Media: CollectionConfig = {
  slug: "media",
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*", "application/pdf"],
    imageSizes: [
      {
        name: "thumbnail",
        width: 400,
        height: 300,
        position: "centre",
      },
      {
        name: "card",
        width: 768,
        height: undefined,
        position: "centre",
      },
      {
        name: "fullscreen",
        width: 1920,
        height: undefined,
        position: "centre",
      },
    ],
    formatOptions:{
      format:'webp'
    },

  },

  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete: ({ req }) => (req.user as any)?.role === "admin",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    update: ({ req }) => (req.user as any)?.role === "admin",
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true, // Crucial for accessibility and SEO
      label: "Alternative Text",
    },
    {
      name: "caption",
      type: "textarea",
      label: "Caption",
    },
  ],
};

export default Media;
