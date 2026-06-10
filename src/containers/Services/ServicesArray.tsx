// src/ServicesArray.js
export const services = [
  {
    linkUrl: '/services/cementitious-waterproofing',
    imageFileName: 'cementitious.jpeg',
    cardTitle: 'Cementitious Waterproofing',
    cardContent: 'This method involves the use of cement-based coatings or additives to create a waterproof barrier. It is often used for concrete structures and can be applied to both the positive and negative sides of walls.'
  },
  {
    linkUrl: '/services/liquid-waterproofing-membrane',
    imageFileName: 'liquid waterproofing membrane.jpg',
    cardTitle: 'Liquid Waterproofing Membrane',
    cardContent: 'Liquid-applied waterproofing membranes are flexible coatings that can be applied directly onto surfaces such as roofs, walls, and foundations. They are often used for their ease of application and ability to conform to irregular shapes.'
  },
  {
    linkUrl: '/services/bituminous-waterproofing-membrane',
    imageFileName: 'bituminousmembrane.jpeg',
    cardTitle: 'Bituminous Waterproofing Coat',
    cardContent: 'Bituminous coatings, such as asphalt or coal tar, are used for waterproofing flat roofs and foundations. These materials are applied in liquid form and then solidify to create a durable waterproof layer.'
  },
  {
    linkUrl: '/services/polyurethane-waterproofing',
    imageFileName: 'polyurethane.jpg',
    cardTitle: 'Polyurethane Waterproofing',
    cardContent: 'Polyurethane coatings are flexible and provide excellent waterproofing for a variety of surfaces, including roofs, balconies, and concrete structures. They are known for their durability and resistance to UV radiation.'
  },
  {
    linkUrl: '/services/roof-waterproofing',
    imageFileName: 'roofwaterproofing.png',
    cardTitle: 'Roof Waterproofing Systems',
    cardContent: 'Roof waterproofing systems are protective measures applied to roofs to prevent water infiltration and damage. These systems typically involve the application of waterproof membranes, coatings, or sealants to create a barrier against rain, snow, and moisture.'
  },
  {
    linkUrl: '/services/injection-waterproofing',
    imageFileName: 'grouting.jpeg',
    cardTitle: 'Injection Waterproofing',
    cardContent: 'Injection Waterproofing involves injecting specialized materials, like polyurethane or epoxy, into cracks and voids in structures to seal them and prevent water infiltration.'
  },
  {
    linkUrl: '/services/crystalline-waterproofing',
    imageFileName: 'crystalline-waterproofing.jpg',
    cardTitle: 'Crystalline',
    cardContent: 'Crystalline are synthetic liners made from materials like PVC, HDPE, or EPDM. They are used in applications such as lining ponds, landfills, and artificial lakes to prevent water seepage.'
  },
  {
    linkUrl: '/services/sheet-membranes',
    imageFileName: 'sheet_membrane.jpeg',
    cardTitle: 'Sheet Membranes',
    cardContent: 'Sheet membranes, typically made of materials like bitumen, PVC, or rubber, are applied to surfaces by rolling out sheets and sealing the seams. They are commonly used for roofing and below-grade waterproofing.'
  },
  {
    linkUrl: '/services/expansion-joints',
    imageFileName: 'expansion joint.jpg',
    cardTitle: 'Expansion Joints',
    cardContent: 'An expansion joint is a structural component that is designed to absorb movement, vibrations and thermal expansion or contraction in building structures, roads, bridges, piping systems.These joints allow safe and controlled movement caused by temperature changes, seismic activity, or structural settling, thereby preventing cracks and other structural damage.'
  },
];

// Sort services alphabetically by cardTitle
export const sortedServices = services.sort((a, b) =>
  a.cardTitle.localeCompare(b.cardTitle)
);
