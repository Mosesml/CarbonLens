import fs from 'fs';

// Create simple SVG icons
const createIcon = (size) => `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="#43A047" rx="4"/>
  <text x="50%" y="50%" text-anchor="middle" dy="0.35em" font-family="Arial" font-size="${size * 0.6}" fill="white">🌱</text>
</svg>`;

// Create icons
const sizes = [16, 48, 128];
sizes.forEach(size => {
  const svg = createIcon(size);
  fs.writeFileSync(`assets/icon${size}.svg`, svg);
  console.log(`Created icon${size}.svg`);
});

console.log('Icons created! You can convert SVG to PNG using online tools or image editors.');
