import { CollectionConfig, slugField } from "payload";

export const Writers: CollectionConfig = {
  slug: "skribenter",
  labels: { singular: "Skribent", plural: "Skribenter" },
  admin: {
    useAsTitle: "writerName",
    description: "Her kan du legge til, endre og slette skribenter",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => user?.collection === "users",
    update: ({ req: { user } }) => user?.collection === "users",
    delete: ({ req: { user } }) => user?.collection === "users",
  },
  fields: [
    {
      name: "writerName",
      label: "Fullt navn",
      type: "text",
      required: true,
    },
    {
      name: "aboutWriter",
      label: "Om skribenten",
      type: "richText",
      required: false,
    },
    {
      name: "showsWritten",
      label: "Filmer/serier skrevet",
      type: "richText",
      required: false,
    },
    {
      name: "createdBy",
      label: "Lagt til av",
      type: "relationship",
      relationTo: "users",
      required: true,
    },
    slugField({ useAsSlug: "writerName" }),
  ],
};
