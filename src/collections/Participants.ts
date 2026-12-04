import { CollectionConfig, slugField } from "payload";

export const Participants: CollectionConfig = {
  slug: "filmkveld-gjester",
  labels: { singular: "Deltaker", plural: "Deltakere" },
  admin: { useAsTitle: "email" },
  fields: [
    {
      name: "fullName",
      type: "text",
      label: "Fullt navn",
      required: true,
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
    },
    {
      name: "movieNight",
      label: "Filmkvelder",
      type: "relationship",
      relationTo: "filmkvelder",
      hasMany: true,
    },
    slugField({ useAsSlug: "fullName" }),
  ],
};
