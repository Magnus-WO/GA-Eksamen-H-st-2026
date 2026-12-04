import { Block, slugField } from "payload";

export const ReviewsReelBlock: Block = {
  slug: "anmeldelser-reel",
  interfaceName: "ReviewsReelBlock",
  fields: [
    {
      name: "heading",
      label: "Overskrift",
      type: "text",
      required: true,
    },
    {
      name: "reviews",
      label: "Anmeldelser",
      type: "relationship",
      relationTo: "anmeldelser",
      hasMany: true,
      minRows: 1,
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
