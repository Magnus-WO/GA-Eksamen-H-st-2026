import { Block, slugField } from "payload";

export const EventsBlock: Block = {
  slug: "filmkvelder-blokk",
  fields: [
    {
      name: "heading",
      label: "Overskrift",
      type: "text",
      required: true,
    },
    {
      name: "eventsInformation",
      label: "Mer informasjon",
      type: "richText",
      required: true,
    },
    {
      name: "events",
      label: "Arrangementer",
      type: "relationship",
      relationTo: "filmkvelder",
      hasMany: true,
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
    slugField({ useAsSlug: "heading" }),
  ],
};
