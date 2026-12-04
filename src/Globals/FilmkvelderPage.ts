import { C2ABlock } from "@/Blocks/C2ABlock";
import { GlobalConfig, slugField } from "payload";

export const FilmkvelderGlobalPage: GlobalConfig = {
  slug: "filmkvelder-side",

  fields: [
    {
      name: "title",
      label: "Sidetittel",
      type: "text",
      required: true,
    },
    {
      name: "subtitle",
      label: "Undertittel",
      type: "text",
      required: false,
    },

    {
      name: "pageBlocks",
      label: "layout",
      type: "blocks",
      blocks: [C2ABlock],
      required: false,
    },

    slugField({ useAsSlug: "title" }),
  ],
};
