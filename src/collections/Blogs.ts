import { CollectionConfig } from "payload";

const Blogs: CollectionConfig = {
  slug: "blogs",
  admin: { useAsTitle: "title" },

  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete: ({ req }) => (req.user as any)?.role === "admin",
  },

  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      index: true,
    },

    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },

    {
      name: "summary",
      type: "textarea",
    },

    {
      name: "featureImage",
      type: "upload",
      relationTo: "media",
      index: true,
    },

    {
      name: "content",
      type: "richText",
      required: true,
    },

    {
      name: "author",
      type: "relationship",
      relationTo: "users",
      defaultValue: ({ req }) => req.user?.id,
      index: true,
    },

    {
      name: "authorName",
      type: "text",
      admin: { hidden: true },
      index: true,
    },

    {
      name: "publishedAt",
      type: "date",
      defaultValue: new Date().toISOString(),
      index: true,
    },

    {
      name: "tags",
      type: "text",
      hasMany: true,
      index: true,
    },
  ],

  hooks: {
    beforeChange: [
      async ({ req, data }) => {
        if (data?.author) {
          const author = await req.payload.findByID({
            collection: "users",
            id: data.author,
          });

          if (author) {
            data.authorName = author.name;
          }
        }
        return data;
      },
    ],
  },
};

export default Blogs;
