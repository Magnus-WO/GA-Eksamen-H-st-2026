import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
  },
  access: {
    read: ({ req: { user } }) => user?.collection === "users",

    create: ({ req: { user } }) => user?.collection === "users",
    update: ({ req: { user } }) => user?.collection === "users",
    delete: ({ req: { user } }) =>
      user?.collection === "users" ? { id: { equals: user.id } } : false,
  },
  auth: true,

  fields: [
    // Email added by default
    // Add more fields as needed
    {
      name: "username",
      label: "Fullt navn",
      type: "text",
      required: false,
    },
    {
      name: "profileImage",
      label: "Profilbilde",
      type: "upload",
      relationTo: "profilbilder",
      hasMany: false,
      required: false,
    },
    {
      name: "articles",
      label: "Artikler skrevet",
      type: "join",
      collection: "artikler",
      on: "createdBy",
      hasMany: true,
      required: false,
    },
    {
      name: "reviews",
      label: "Anmeldelser skrevet",
      type: "join",
      collection: "anmeldelser",
      on: "writtenBy",
      hasMany: true,
      required: false,
    },
    {
      name: "events",
      label: "Filmkvelder opprettet",
      type: "join",
      collection: "filmkvelder",
      on: "eventCreatedBy",
      hasMany: true,
      required: false,
    },
    {
      name: "directorsAdded",
      label: "Regissører lagt til",
      type: "join",
      collection: "regissorer",
      on: "createdBy",
      hasMany: true,
      required: false,
    },
    {
      name: "writersAdded",
      label: "Skribenter lagt til",
      type: "join",
      collection: "skribenter",
      on: "createdBy",
    },
  ],
};
