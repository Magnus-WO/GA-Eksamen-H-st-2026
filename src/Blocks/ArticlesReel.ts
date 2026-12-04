import { Block, slugField } from "payload";

export const ArticlesReelBlock: Block = {
  slug: "artikler-reel",
  fields: [
    {
      name: "heading",
      label: "Overskrift",
      type: "text",
      required: true,
    },
    {
      name: "articles",
      label: "Artikler",
      type: "relationship",
      relationTo: "artikler",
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
