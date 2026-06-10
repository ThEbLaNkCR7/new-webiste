import { Rule } from 'sanity';

interface Parent {
  mediaType?: string;
  videoSource?: string;  // new field for source selection
}

export default {
  name: 'galleryItem',
  title: 'Gallery Item',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule: Rule) => Rule.required().max(100),
    },
    {
      name: 'mediaType',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Image', value: 'image' },
          { title: 'Video', value: 'video' },
        ],
      },
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: 'media',
      title: 'Media (Image)',
      type: 'image',
      options: {
        hotspot: true,
      },
      hidden: ({ parent }: { parent: Parent }) => parent?.mediaType !== 'image',
      validation: (Rule: Rule) =>
        Rule.custom((media, context) => {
          const p = context.parent as Parent;
          if (p?.mediaType === 'image' && !media) {
            return 'Image is required when Media Type is Image';
          }
          return true;
        }),
    },
    {
      name: 'videoSource',
      title: 'Video Source',
      type: 'string',
      options: {
        list: [
          { title: 'Upload Video', value: 'upload' },
          { title: 'Video URL', value: 'url' },
        ],
        layout: 'radio',
      },
      hidden: ({ parent }: { parent: Parent }) => parent?.mediaType !== 'video',
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: 'videoFile',
      title: 'Upload Video File',
      type: 'file',
      options: {
        accept: 'video/*',
      },
      hidden: ({ parent }: { parent: Parent }) => !(parent?.mediaType === 'video' && parent?.videoSource === 'upload'),
      validation: (Rule: Rule) =>
        Rule.custom((file, context) => {
          const p = context.parent as Parent;
          if (p?.mediaType === 'video' && p?.videoSource === 'upload' && !file) {
            return 'Video file is required when Video Source is Upload';
          }
          return true;
        }),
    },
    {
      name: 'videoUrl',
      title: 'Video URL',
      type: 'url',
      hidden: ({ parent }: { parent: Parent }) => !(parent?.mediaType === 'video' && parent?.videoSource === 'url'),
      validation: (Rule: Rule) =>
        Rule.uri({
          scheme: ['http', 'https', 'mailto', 'tel'],
        }).custom((url, context) => {
          const p = context.parent as Parent;
          if (p?.mediaType === 'video' && p?.videoSource === 'url' && !url) {
            return 'Video URL is required when Video Source is URL';
          }
          return true;
        }),
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Use this to sort items manually',
    },
    {
      name: 'uploadedAt',
      title: 'Uploaded At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule: Rule) => Rule.required(),
    },
  ],
};
