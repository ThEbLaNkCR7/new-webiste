import { Rule } from "sanity";

const category = {
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Category Title",
      type: "string",
      validation: (Rule: Rule) => Rule.required(),
    },
    // Optional: add slug or description fields if you want
  ],
};

export default category;
