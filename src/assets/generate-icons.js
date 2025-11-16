// Simple script to generate placeholder PNG icons
// This creates minimal valid PNG files at different sizes

const fs = require("fs");
const path = require("path");

// Minimal valid 1x1 PNG (transparent)
// PNG signature + IHDR + IEND
const minimalPNG = Buffer.from([
  0x89,
  0x50,
  0x4e,
  0x47,
  0x0d,
  0x0a,
  0x1a,
  0x0a, // PNG signature
  0x00,
  0x00,
  0x00,
  0x0d, // IHDR chunk length
  0x49,
  0x48,
  0x44,
  0x52, // IHDR
  0x00,
  0x00,
  0x00,
  0x01, // width: 1
  0x00,
  0x00,
  0x00,
  0x01, // height: 1
  0x08,
  0x06,
  0x00,
  0x00,
  0x00, // bit depth: 8, color type: 6 (RGBA)
  0x1f,
  0x15,
  0xc4,
  0x89, // CRC
  0x00,
  0x00,
  0x00,
  0x0a, // IDAT chunk length
  0x49,
  0x44,
  0x41,
  0x54, // IDAT
  0x78,
  0x9c,
  0x63,
  0x00,
  0x01,
  0x00,
  0x00,
  0x05,
  0x00,
  0x01, // compressed data
  0x0d,
  0x0a,
  0x2d,
  0xb4, // CRC
  0x00,
  0x00,
  0x00,
  0x00, // IEND chunk length
  0x49,
  0x45,
  0x4e,
  0x44, // IEND
  0xae,
  0x42,
  0x60,
  0x82, // CRC
]);

const sizes = [16, 32, 48, 128];
const dir = __dirname;

sizes.forEach((size) => {
  // For now, just copy the same minimal PNG
  // In production, you should use a proper image library like sharp or jimp
  // For development, this will create valid PNG files that Chrome will accept
  const filename = path.join(dir, `icon-${size}.png`);
  fs.writeFileSync(filename, minimalPNG);
  console.log(`Created ${filename}`);
});

console.log("\n✅ Placeholder icons created!");
console.log(
  "⚠️  Remember to replace these with actual icons before publishing."
);
