import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const galleryFolder = path.join(__dirname, 'public', 'gallery');
const outputPath = path.join(galleryFolder, 'gallery.json');

const validExtensions = {
  image: ['.jpg', '.jpeg', '.png', '.webp', '.gif'],
  video: ['.mp4', '.webm', '.mov'],
};

const files = fs.readdirSync(galleryFolder);

// Get metadata for sorting
const mediaItems = files
  .map((file) => {
    const ext = path.extname(file).toLowerCase();
    const fullPath = path.join(galleryFolder, file);
    const stats = fs.statSync(fullPath);

    let type = null;
    if (validExtensions.image.includes(ext)) type = 'image';
    else if (validExtensions.video.includes(ext)) type = 'video';

    if (!type) return null;

    return {
      id: 0, // placeholder; will be added later
      type,
      src: `/gallery/${file}`,
      date: stats.ctimeMs, // use creation time
    };
  })
  .filter(Boolean)
  .sort((a, b) => b.date - a.date) // Newest first
  .map((item, index) => ({ ...item, id: index })); // assign id

// Remove `date` field before saving
const cleanItems = mediaItems.map(({ date, ...rest }) => rest);

fs.writeFileSync(outputPath, JSON.stringify(cleanItems, null, 2));
console.log(`✅ Sorted gallery.json generated with ${cleanItems.length} items.`);
