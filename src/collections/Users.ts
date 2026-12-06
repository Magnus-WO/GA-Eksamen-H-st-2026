import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
  },
  access: {
    read: ({ req: { user } }) => user?.collection === "users",

    create: ({ req: { user } }) => user?.collection === "users",
    update: ({ req: { user } }) => user?.collection === "users",
    delete: ({ req: { user } }) =>
      user?.collection === "users" ? { id: { equals: user.id } } : false,
  },
  auth: true,
  fields: [
    // Email added by default
    // Add more fields as needed
    {
      name: "username",
      label: "Fullt navn",
      type: "text",
      required: true,
    },
  ],
};
