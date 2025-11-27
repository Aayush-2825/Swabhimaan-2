import { CollectionConfig } from "payload";

const  CSRForms: CollectionConfig = {
  slug: "csr-forms",
  labels: {
    singular: "CSR Form",
    plural: "CSR Forms",
  },
  admin: {
    group: "Forms",
    useAsTitle: "companyName",
    defaultColumns: ["companyName", "contactPerson", "email", "createdAt"],
  },
  access: {
    read: ({ req }) => !!req.user,
    create: ({ req }) => !req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    { name: "companyName", type: "text", required: true },
    { name: "contactPerson", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "projectIdea", type: "textarea", required: true },
  ],
};

export default CSRForms;