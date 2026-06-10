export default {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 } },
    { name: 'thumbnail', title: 'Thumbnail', type: 'image', options: { hotspot: true } },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'advantages', title: 'Advantages', type: 'array', of: [{ type: 'string' }] },
    { name: 'applications', title: 'Applications', type: 'array', of: [{ type: 'string' }] },
    { name: 'types', title: 'Types', type: 'array', of: [{ type: 'string' }] },
    { name: 'installation', title: 'Installation Process', type: 'array', of: [{ type: 'string' }] },
  
    // Existing block content
    { name: 'whyChooseUs', title: 'Why Choose Us', type: 'array', of: [{ type: 'block' }] },

    // ✅ NEW custom list field
      {
      name: 'customBullets',
      title: 'Custom Bullets for whyChooseUsPoints',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Enter custom bullet icons or characters to use in lists',
    },
    {
      name: 'whyChooseUsPoints',
      title: 'Key Reasons to Choose Us (List)',
      type: 'array',
      of: [{ type: 'string' }]
    },
    {
  name: 'additionalInfo',
  title: 'Additional Info',
  type: 'array',
  of: [{ type: 'block' }],
  description: 'Optional extra rich text below the contact link',
},

  ]
}
