import { CollectionConfig, slugField } from "payload";

export const Articles: CollectionConfig = {
  slug: "artikler",
  labels: { singular: "Artikkel", plural: "Artikler" },
  admin: {
    useAsTitle: "title",
    description: "Her kan du legge til, endre og slette artikler",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => user?.collection === "users",
    update: ({ req: { user } }) => user?.collection === "users",
    delete: ({ req: { user } }) => user?.collection === "users",
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "Overskrift",
      required: true,
    },
    {
      name: "subtitle",
      type: "text",
      label: "Undertittel",
      required: false,
    },
    {
      name: "mainImage",
      label: "Hovedbilde",
      type: "relationship",
      relationTo: "media",
      required: true,
    },
    {
      name: "content",
      label: "Innhold",
      type: "richText",
      required: true,
    },
    {
      name: "createdBy",
      label: "Skrevet av",
      type: "relationship",
      relationTo: "users",
      required: true,
    },
    {
      name: "variation",
      type: "select",
      options: [
        {
          label: "Grønn",
          value: "--green",
        },
        {
          label: "Grå",
          value: "--grey",
        },
        {
          label: "Oransje",
          value: "--orange",
        },
        {
          label: "Svart",
          value: "--black",
        },
      ],
    },
    slugField(),
  ],
};
