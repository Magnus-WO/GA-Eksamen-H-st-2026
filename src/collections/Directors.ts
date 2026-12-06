import { CollectionConfig, slugField } from "payload";

export const Directors: CollectionConfig = {
  slug: "regissorer",
  labels: { singular: "Regissør", plural: "Regissører" },
  admin: {
    useAsTitle: "directorName",
    description: "Her kan du legge til, endre og slette regissører.",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => user?.collection === "users",
    update: ({ req: { user } }) => user?.collection === "users",
    delete: ({ req: { user } }) => user?.collection === "users",
  },
  fields: [
    {
      name: "directorName",
      label: "Fullt navn",
      type: "text",
      required: true,
    },
    {
      name: "aboutDirector",
      label: "Om regissøren",
      type: "richText",
      required: false,
    },
    {
      name: "directedMovies",
      label: "Filmer/serier regissert",
      type: "richText",
      required: false,
    },
    {
      name: "createdBy",
      label: "Lagt til av",
      type: "relationship",
      relationTo: "users",
      required: true,
      hasMany: true,
    },
    slugField({ useAsSlug: "directorName" }),
  ],
};
