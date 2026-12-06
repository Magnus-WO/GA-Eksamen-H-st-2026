import { CollectionConfig } from "payload";

export const ProfileImages: CollectionConfig = {
  slug: "profilbilder",
  labels: { singular: "Profilbilde", plural: "Profilbilder" },
  access: {
    read: () => true,
    create: ({ req: { user } }) => user?.collection === "users",
    update: ({ req: { user } }) => user?.collection === "users",
    delete: ({ req: { user } }) => user?.collection === "users",
  },
  upload: true,
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
    },
  ],
};
