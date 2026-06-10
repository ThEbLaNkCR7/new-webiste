// src/assets/images/services/getServiceImages.js

const images = import.meta.glob('./*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

const imageMap = Object.fromEntries(
  Object.entries(images).map(([path, mod]) => {
    const fileName = path.split('/').pop(); // extract 'service-a.png'
    return [fileName, mod];
  })
);

// Create a function to get image by file name
const getServiceImage = (fileName) =>
  imageMap[fileName] || imageMap['imgnotavailable.png'];

// ✅ Export as default
export default getServiceImage;
