import { CollectionConfig, slugField } from "payload";

export const Events: CollectionConfig = {
  slug: "filmkvelder",
  labels: { singular: "Filmkveld", plural: "Filmkvelder" },
  admin: {
    useAsTitle: "title",
    description:
      "Her kan du legge til kommende arrangementer, endre og slette de.",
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
      label: "Hva skal filmkvelden hete?",
      type: "text",
      required: true,
    },
    {
      name: "eventInfo",
      label: "Informasjon om filmkvelden",
      type: "richText",
      required: true,
    },
    {
      name: "eventImage",
      label: "Forsidebilde",
      type: "relationship",
      relationTo: "media",
      required: false,
    },
    {
      name: "eventTime",
      label: "Klokkeslett (f.eks 19:30)",
      type: "text",
      required: true,
    },
    {
      name: "eventDate",
      label: "Dato",
      type: "date",
      required: true,
    },
    {
      name: "eventAddress",
      label: "Adresse",
      type: "text",
      required: true,
    },
    {
      name: "eventAge",
      label: "Aldersgrense",
      type: "number",
      required: true,
    },
    {
      name: "participents",
      label: "Påmeldte",
      type: "array",
      fields: [
        {
          name: "fullName",
          type: "text",
          label: "Fullt navn",
          required: true,
          unique: true,
        },
        {
          name: "age",
          type: "number",
          min: 0,
          label: "Alder",
          required: true,
        },
        {
          name: "email",
          type: "email",
          label: "Epost",
          required: true,
          unique: true,
        },
      ],
    },
    {
      name: "eventCreatedBy",
      label: "Arrangør",
      type: "relationship",
      relationTo: "users",
      required: true,
    },
    slugField({ useAsSlug: "title" }),
  ],
};
