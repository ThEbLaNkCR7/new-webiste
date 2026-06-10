import { Rule } from "sanity";

const product = {
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Product Title",
      type: "string",
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: "thumbnail",
      title: "Thumbnail Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: "category",              // <-- Add this field
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],  // <-- Reference to your category schema
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
    },
{
  name: "advantagesNote",
  title: "Advantages Note",
  type: "array",
  of: [{ type: "block" }]
},
    {
      name: "advantages",
      title: "Advantages",
      type: "array",
      of: [{ type: "string" }],
    },
{
  name: "usesNote",
  title: "Uses Note",
  type: "array",
  of: [{ type: "block" }]
},
    {
      name: "uses",
      title: "Uses",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "propertyTable",
      title: "Specification Table",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "property",
              title: "Property",
              type: "string",
              validation: (Rule: Rule) => Rule.required(),
            },
            {
              name: "value",
              title: "Value",
              type: "string",
              validation: (Rule: Rule) => Rule.required(),
            },
          ],
          preview: {
            select: {
              title: "property",
              subtitle: "value",
            },
          },
        },
      ],
    },
    {
  name: "packing",
  title: "Packing",
  type: "array",
  of: [{ type: "block" }]
},
  ],
};

export default product;
