import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['Ongoing Projects', 'Completed Projects'],
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'subCategory',
      title: 'Subcategory',
      type: 'string',
      hidden: ({ parent }) => parent?.category !== 'Completed Projects',
      options: {
        list: [
          'Hotel',
          'Hydropower',
          'Parks',
          'Institutional Buildings',
          'Residential',
        ],
      },
    }),
    defineField({
      name: 'image',
      title: 'Project Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      // optional by default, no validation needed
    }),
    defineField({
      name: 'client',
      title: 'Client',
      type: 'string',
      // optional by default, no validation needed
    }),
   defineField({
  name: 'commencement',
  title: 'Commencement Date',
  type: 'date',
  options: {
    dateFormat: 'YYYY-MM-DD',
  },
}),

defineField({
  name: 'finalizationDate',
  title: 'Finalization Date',
  type: 'date',
  options: {
    dateFormat: 'YYYY-MM-DD',
  },
}),

    defineField({
      name: 'scopeOfWork',
      title: 'Scope of Work',
      type: 'text',
      // optional by default, no validation needed
    }),
  ],
});
